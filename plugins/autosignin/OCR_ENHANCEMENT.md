# AutoSignIn OCR 增强说明

本 fork 基于 4Nest/moviepilot-neo-go-plugins 的 AutoSignIn 1.2.3，新增图形验证码 OCR 流程：

- 全局配置：ocr_enabled（布尔）、ocr_host（moviepilot-ocr 地址，如 http://127.0.0.1:39899）
- 自定义规则新增 ocr_flow：code_path / code_body / code_field / image_path / submit_path / submit_body
- 流程：POST code_path 取 imagehash → 下载 image_path（支持 {imagehash}）→ POST {ocr_host}/captcha/base64 → 用 submit_body（支持 {imagehash} {imagestring}）提交到 submit_path → 复用原有响应分类

本目录由自动化脚本从上游 1.2.3 + OCR 补丁代码生成。
