package main

import (
	"io"
	"net/http"
	"strings"

	"github.com/4Nest/moviepilot-neo-go/pkg/pluginsdk"
)

// ServeProxyHTTP 实现 HTTPProxyPlugin（community 沙箱 iframe 的 mp-plugin-bridge fetch 通道）：
// /api/v1/plugin/proxy/AutoSignIn/<path> → 宿主 UDS /_proxy/<path> → 转回既有 HandleAction。
// 只放行 UI 用到的 action 子集，其余返回 404；权限由 manifest http_proxy.routes 控制。
func (p *autoSignInPlugin) ServeProxyHTTP(w http.ResponseWriter, r *http.Request) {
	action := "/" + strings.Trim(strings.TrimSpace(r.URL.Path), "/")
	switch action {
	case "/overview", "/config", "/run", "/site/sign", "/site/run", "/history/clear":
	default:
		http.NotFound(w, r)
		return
	}
	body, err := io.ReadAll(io.LimitReader(r.Body, 8<<20))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	q := make(map[string]string, len(r.URL.Query()))
	for k, vals := range r.URL.Query() {
		if len(vals) > 0 {
			q[k] = vals[0]
		}
	}
	aresp := p.HandleAction(r.Context(), &pluginsdk.ActionRequest{
		Method: r.Method,
		Action: action,
		Query:  q,
		Body:   body,
	})
	if aresp == nil {
		http.NotFound(w, r)
		return
	}
	ct := aresp.ContentType
	if ct == "" {
		ct = "application/json; charset=utf-8"
	}
	code := aresp.StatusCode
	if code == 0 {
		code = http.StatusOK
	}
	w.Header().Set("Content-Type", ct)
	w.WriteHeader(code)
	_, _ = w.Write(aresp.Body)
}
