package main

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"time"

	"github.com/4Nest/moviepilot-neo-go/pkg/pluginsdk"
)

const ocrCaptchaImageUA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"

// applyOCRTemplate 将 {imagehash} / {imagestring} 占位符替换为 URL 编码后的值（用于路径与表单模板）。
func applyOCRTemplate(tpl, imagehash, imagestring string) string {
	s := strings.ReplaceAll(tpl, "{imagehash}", url.QueryEscape(imagehash))
	s = strings.ReplaceAll(s, "{imagestring}", url.QueryEscape(imagestring))
	return s
}

// jsonFieldText 读取 JSON 对象中指定字段的字符串/数字文本。
func jsonFieldText(body, field string) string {
	var m map[string]json.RawMessage
	if err := json.Unmarshal([]byte(strings.TrimSpace(body)), &m); err != nil {
		return ""
	}
	raw, ok := m[field]
	if !ok {
		return ""
	}
	var s string
	if json.Unmarshal(raw, &s) == nil {
		return strings.TrimSpace(s)
	}
	return strings.TrimSpace(string(raw))
}

func siteBaseURL(site pluginsdk.SiteSummary) string {
	d := strings.TrimSpace(site.Domain)
	if strings.HasPrefix(d, "http://") || strings.HasPrefix(d, "https://") {
		return strings.TrimRight(d, "/")
	}
	return "https://" + strings.Trim(d, "/")
}

func fetchOCRCaptchaImage(ctx context.Context, site pluginsdk.SiteSummary, imagePath string, timeoutSec int) ([]byte, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, siteBaseURL(site)+imagePath, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("User-Agent", ocrCaptchaImageUA)
	timeout := time.Duration(timeoutSec) * time.Second
	if timeout <= 0 {
		timeout = 20 * time.Second
	}
	resp, err := (&http.Client{Timeout: timeout}).Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("HTTP %d", resp.StatusCode)
	}
	img, err := io.ReadAll(io.LimitReader(resp.Body, 4<<20))
	if err != nil {
		return nil, err
	}
	if len(img) == 0 {
		return nil, fmt.Errorf("验证码图片为空")
	}
	return img, nil
}

func recognizeOCRCaptcha(ctx context.Context, ocrHost string, img []byte) (string, error) {
	host := strings.TrimRight(strings.TrimSpace(ocrHost), "/")
	if host == "" {
		return "", fmt.Errorf("未配置 ocr_host")
	}
	payload, _ := json.Marshal(map[string]string{
		"base64_img": "data:image/png;base64," + base64.StdEncoding.EncodeToString(img),
	})
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, host+"/captcha/base64", bytes.NewReader(payload))
	if err != nil {
		return "", err
	}
	req.Header.Set("Content-Type", "application/json")
	resp, err := (&http.Client{Timeout: 60 * time.Second}).Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()
	raw, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if resp.StatusCode != http.StatusOK {
		return "", fmt.Errorf("HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(raw)))
	}
	var out struct {
		Result string `json:"result"`
	}
	if err := json.Unmarshal(raw, &out); err != nil {
		return "", fmt.Errorf("OCR 响应解析失败: %s", strings.TrimSpace(string(raw)))
	}
	return strings.TrimSpace(out.Result), nil
}

// runCustomRuleOCR 执行带图形验证码 OCR 的自定义规则流程：
// 1) 按 CodePath/CodeBody 请求 imagehash；2) 下载 ImagePath（含 {imagehash}）验证码图片；
// 3) 调 moviepilot-ocr 识别；4) 按 SubmitPath/SubmitBody 模板提交并复用原有结果分类。
func (e *SignEngine) runCustomRuleOCR(ctx context.Context, site pluginsdk.SiteSummary, cfg AutoSignInConfig, baseRes SiteSignResult, rule *CustomSiteRule) SiteSignResult {
	flow := rule.OCRFlow
	res := baseRes
	res.Action = ActionSignIn
	res.Strategy = "ocr:" + rule.Path

	fail := func(format string, args ...any) SiteSignResult {
		r := res
		r.Status = StatusFailed
		r.Message = fmt.Sprintf(format, args...)
		return r
	}
	if flow == nil || strings.TrimSpace(flow.ImagePath) == "" {
		return fail("OCR 规则缺少 ocr_flow.image_path")
	}
	codePath := strings.TrimSpace(flow.CodePath)
	if codePath == "" {
		return fail("OCR 规则缺少 ocr_flow.code_path")
	}
	codeField := strings.TrimSpace(flow.CodeField)
	if codeField == "" {
		codeField = "code"
	}
	submitPath := strings.TrimSpace(flow.SubmitPath)
	if submitPath == "" {
		submitPath = rule.Path
	}
	submitBody := flow.SubmitBody
	if strings.TrimSpace(submitBody) == "" {
		submitBody = rule.Body
	}

	rounds := 2
	if cfg.RetryCount > 0 && cfg.RetryCount+1 > rounds {
		rounds = cfg.RetryCount + 1
	}
	var last SiteSignResult
	for round := 0; round < rounds; round++ {
		codeResp, err := e.fetcher.SiteFetch(ctx, pluginsdk.SiteFetchRequest{
			SiteID:         site.ID,
			Method:         http.MethodPost,
			URL:            codePath,
			Headers:        map[string]string{"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8", "X-Requested-With": "XMLHttpRequest"},
			Body:           flow.CodeBody,
			TimeoutSeconds: cfg.TimeoutSec,
		})
		if err != nil {
			return fail("获取图形验证码请求失败: %v", err)
		}
		if codeResp == nil {
			return fail("获取图形验证码无响应")
		}
		res.HTTPStatus = codeResp.StatusCode
		imagehash := jsonFieldText(codeResp.Body, codeField)
		if imagehash == "" {
			last = fail("获取图形验证码失败: %s", strings.TrimSpace(codeResp.Body))
			continue
		}

		img, err := fetchOCRCaptchaImage(ctx, site, applyOCRTemplate(flow.ImagePath, imagehash, ""), cfg.TimeoutSec)
		if err != nil {
			return fail("下载验证码图片失败: %v", err)
		}
		imagestring, err := recognizeOCRCaptcha(ctx, cfg.OCRHost, img)
		if err != nil {
			return fail("图形验证码 OCR 识别失败: %v", err)
		}
		if imagestring == "" {
			last = fail("图形验证码 OCR 识别结果为空")
			continue
		}

		submitResp, err := e.fetcher.SiteFetch(ctx, pluginsdk.SiteFetchRequest{
			SiteID:         site.ID,
			Method:         rule.Method,
			URL:            applyOCRTemplate(submitPath, imagehash, imagestring),
			Headers:        map[string]string{"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8", "X-Requested-With": "XMLHttpRequest"},
			Body:           applyOCRTemplate(submitBody, imagehash, imagestring),
			TimeoutSeconds: cfg.TimeoutSec,
		})
		if err != nil {
			return fail("提交签到请求失败: %v", err)
		}
		if submitResp == nil {
			return fail("提交签到无响应")
		}
		classified := classifySignResponse(baseRes, "ocr:"+submitPath, submitResp, rule)
		if classified.Status == StatusSigned {
			if points, ok := ocrMessagePoints(submitResp.Body); ok {
				classified.BonusText = fmt.Sprintf("+%d 魔力", points)
				if days := (points-10)/2 + 1; days > 0 {
					classified.StreakDays = days
				}
				classified.Message = fmt.Sprintf("签到成功 · 连续 %d 天 · +%d 魔力", classified.StreakDays, points)
			}
			return classified
		}
		if classified.Status == StatusAlready {
			return classified
		}
		last = classified
		if strings.Contains(strings.ToLower(classified.Message), "invalid_imagehash") {
			continue
		}
		return classified
	}
	return last
}

// ocrMessagePoints 解析 {"success":true,"message":<数字>} 中的数字 message（HDSky 成功响应的连续/魔力值）。
func ocrMessagePoints(body string) (int, bool) {
	var m map[string]json.RawMessage
	if err := json.Unmarshal([]byte(strings.TrimSpace(body)), &m); err != nil {
		return 0, false
	}
	raw, ok := m["message"]
	if !ok {
		return 0, false
	}
	var n int
	if json.Unmarshal(raw, &n) == nil {
		return n, true
	}
	var s string
	if json.Unmarshal(raw, &s) == nil {
		if v, err := strconv.Atoi(strings.TrimSpace(s)); err == nil {
			return v, true
		}
	}
	return 0, false
}
