#!/usr/bin/env python3
"""跟随上游 4Nest/moviepilot-neo-go-plugins 更新 AutoSignIn，并重挂 OCR 增强 + 重建插件源。

流程：
1. fetch upstream/main；无新提交则退出。
2. git merge upstream/main（三方合并）。若仅有 manifest.yaml / ui/package.json 冲突（版本号行），
   自动取上游后再升版本；其他冲突则失败，提示人工处理。
3. 若上游改了 plugins/autosignin：校验 OCR 代码仍存在 → 版本号 bump 一位 → 构建 UI → mp-plugin-pack 打包 →
   gh release 上传 → 提交 registry.json。
4. 提交并 push main。
"""
import os, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PLUGIN = "plugins/autosignin"
UPSTREAM_URL = "https://github.com/4Nest/moviepilot-neo-go-plugins.git"
OCR_MARK = "OCR 增强版"
OCR_DESC = "（OCR 增强版：支持 ocr_enabled/ocr_host 与自定义规则 ocr_flow，可调用自建 moviepilot-ocr 识别图形验证码）"
ALLOWED_CONFLICTS = {PLUGIN + "/manifest.yaml", PLUGIN + "/ui/package.json"}


def run(args, check=True, capture=True):
    print("+", " ".join(args), flush=True)
    p = subprocess.run(args, cwd=str(ROOT), text=True, capture_output=capture)
    if p.stdout:
        print(p.stdout[-2000:])
    if p.stderr:
        print(p.stderr[-2000:])
    if check and p.returncode != 0:
        raise SystemExit(p.returncode)
    return p


def out(args):
    return subprocess.run(args, cwd=str(ROOT), text=True, capture_output=True).stdout.strip()


def bump_patch(ver: str) -> str:
    m = re.match(r"^v?(\d+)\.(\d+)\.(\d+)", ver.strip())
    if not m:
        raise SystemExit("无法解析版本号: " + ver)
    return f"{m.group(1)}.{m.group(2)}.{int(m.group(3)) + 1}"


def set_versions(version: str) -> None:
    mf = ROOT / PLUGIN / "manifest.yaml"
    t = mf.read_text(encoding="utf-8")
    t = re.sub(r"(?m)^version:\s*\S+\s*$", f"version: {version}", t, count=1)
    if OCR_MARK not in t:
        t = re.sub(r"(?m)^(description: .*)$", lambda mm: mm.group(1) + OCR_DESC, t, count=1)
    mf.write_text(t, encoding="utf-8")
    pkg = ROOT / PLUGIN / "ui" / "package.json"
    if pkg.exists():
        s = pkg.read_text(encoding="utf-8")
        s2 = re.sub(r'"version"\s*:\s*"[^"]+"', f'"version": "{version}"', s, count=1)
        if s2 != s:
            pkg.write_text(s2, encoding="utf-8")


def main() -> int:
    run(["git", "config", "user.name", "github-actions[bot]"])
    run(["git", "config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com"])
    if subprocess.run(["git", "remote", "get-url", "upstream"], cwd=str(ROOT), capture_output=True).returncode != 0:
        run(["git", "remote", "add", "upstream", UPSTREAM_URL])
    run(["git", "fetch", "upstream", "main", "--tags"])

    if subprocess.run(["git", "merge-base", "--is-ancestor", "upstream/main", "HEAD"], cwd=str(ROOT)).returncode == 0:
        print("upstream/main 已包含在 HEAD 中，无更新。")
        return 0

    base = out(["git", "merge-base", "HEAD", "upstream/main"])
    upstream_changed = out(["git", "diff", "--name-only", base, "upstream/main", "--", PLUGIN])
    print("upstream changed (autosignin):", upstream_changed.replace("\n", ", ") or "(none)")

    p = subprocess.run(["git", "merge", "--no-edit", "upstream/main"], cwd=str(ROOT), text=True, capture_output=True)
    print((p.stdout or "")[-2000:]); print((p.stderr or "")[-2000:])
    if p.returncode != 0:
        conflicts = set(out(["git", "diff", "--name-only", "--diff-filter=U"]).splitlines())
        print("conflicts:", conflicts)
        unexpected = conflicts - ALLOWED_CONFLICTS
        if unexpected:
            print("::error::上游合并冲突，需人工处理:", ", ".join(sorted(unexpected)))
            return 1
        for f in conflicts:
            run(["git", "checkout", "--theirs", "--", f])
            run(["git", "add", "--", f])
        run(["git", "commit", "--no-edit"])

    if upstream_changed:
        # 校验 OCR 补丁还在（防止合并丢码）
        must = {
            PLUGIN + "/engine.go": "runCustomRuleOCR",
            PLUGIN + "/config.go": "OCRFlow",
            PLUGIN + "/ui/src/index.tsx": "ocr_flow_enabled",
            PLUGIN + "/ruleocr.go": "runCustomRuleOCR",
        }
        for rel, needle in must.items():
            if needle not in (ROOT / rel).read_text(encoding="utf-8", errors="ignore"):
                print("::error::合并后 OCR 补丁缺失:", rel, needle)
                return 1

        ver = out(["git", "show", "upstream/main:" + PLUGIN + "/manifest.yaml"])
        m = re.search(r"(?m)^version:\s*(\S+)", ver)
        if not m:
            raise SystemExit("读取上游版本失败")
        newver = bump_patch(m.group(1))
        print("新版本:", m.group(1), "->", newver)
        set_versions(newver)

        run(["npm", "ci"], check=True)
        subprocess.run(["npm", "run", "build"], cwd=str(ROOT / PLUGIN / "ui"), check=True)

        outdir = "/tmp/ocr-dist"
        subprocess.run(["rm", "-rf", outdir], check=True)
        tag = f"autosignin-{newver}-ocr"
        baseurl = f"https://github.com/{os.environ.get('GITHUB_REPOSITORY', 'EightBigWinds/moviepilot-neo-go-plugins')}/releases/download/{tag}"
        packer = os.environ.get("MP_PLUGIN_PACK", "/tmp/mp-plugin-pack")
        run([packer, "plugin", "pack", "--out", outdir,
             "--targets", "linux/amd64,linux/arm64,linux/arm/v7,darwin/arm64",
             "--base-url", baseurl, "--registry", str(ROOT / "registry.json"),
             "--registry-name", "EightBigWinds AutoSignIn OCR 插件源", "--publisher", "EightBigWinds",
             str(ROOT / PLUGIN)])

        files = sorted(str(x) for x in Path(outdir).glob("*.tar.gz"))
        v = subprocess.run(["gh", "release", "view", tag, "--repo", os.environ.get("GITHUB_REPOSITORY", "")], capture_output=True, text=True)
        if v.returncode == 0:
            run(["gh", "release", "upload", tag, *files, "--repo", os.environ.get("GITHUB_REPOSITORY", ""), "--clobber"])
        else:
            run(["gh", "release", "create", tag, *files, "--repo", os.environ.get("GITHUB_REPOSITORY", ""),
                 "--target", "main", "--latest=false", "--title", f"AutoSignIn {newver} OCR 增强版",
                 "--notes", "AutoSignIn OCR 增强版四架构产物（由 sync-upstream-ocr action 自动构建）"])
        tag_result = tag
    else:
        newver = ""
        tag_result = ""

    run(["git", "add", "-A"])
    if subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=str(ROOT)).returncode != 0:
        msg = "chore(sync): follow upstream AutoSignIn"
        if upstream_changed:
            msg += f" -> OCR {newver}"
        msg += " [skip-publish]"
        run(["git", "commit", "-m", msg])
    for i in range(3):
        pp = subprocess.run(["git", "push", "origin", "HEAD:main"], cwd=str(ROOT), text=True, capture_output=True)
        print((pp.stdout or "")[-1000:]); print((pp.stderr or "")[-1000:])
        if pp.returncode == 0:
            break
        run(["git", "pull", "--rebase", "origin", "main"], check=False)
    else:
        print("::error::git push 失败")
        return 1
    if tag_result:
        print("已发布:", tag_result)
    return 0


if __name__ == "__main__":
    sys.exit(main())
