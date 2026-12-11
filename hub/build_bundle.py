#!/usr/bin/env python3
"""
Bundle Group 12 Interactive Hub (hub/index.html + styles.css + 4 JS modules)
into standalone zero-CDN HTML files:
  - submission/Group12_Interactive_Hub.html
  - index.html (repo root)
"""
from __future__ import annotations

import re
import shutil
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
HUB_DIR = Path(__file__).resolve().parent
TEMPLATE_HTML = HUB_DIR / "index.html"
CSS_FILE = HUB_DIR / "styles.css"
JS_ORDER = [
    "app-core.js",
    "playgrounds-linear.js",
    "playgrounds-advanced.js",
    "arena-boss.js",
]

OUT_SUBMISSION = ROOT_DIR / "submission" / "Group12_Interactive_Hub.html"
OUT_ROOT = ROOT_DIR / "index.html"


def sanitize_inline_js(js_text: str) -> str:
    """Prevent premature </script> closing inside inline script blocks."""
    return js_text.replace("</script>", "<\\/script>").replace("</SCRIPT>", "<\\/SCRIPT>")


def main() -> int:
    if not TEMPLATE_HTML.is_file():
        print(f"ERROR: Missing {TEMPLATE_HTML}", file=sys.stderr)
        return 1
    if not CSS_FILE.is_file():
        print(f"ERROR: Missing {CSS_FILE}", file=sys.stderr)
        return 1

    for js_name in JS_ORDER:
        js_path = HUB_DIR / js_name
        if not js_path.is_file():
            print(f"ERROR: Missing {js_path}", file=sys.stderr)
            return 1

    html = TEMPLATE_HTML.read_text(encoding="utf-8")
    css = CSS_FILE.read_text(encoding="utf-8")

    css_tag = '<link rel="stylesheet" href="styles.css" />'
    if css_tag not in html:
        css_tag = '<link rel="stylesheet" href="styles.css">'
    if css_tag not in html:
        print("ERROR: Could not find styles.css link tag in hub/index.html", file=sys.stderr)
        return 1

    html = html.replace(css_tag, f"<style>\n{css}\n</style>", 1)

    for js_name in JS_ORDER:
        script_tag = f'<script src="{js_name}"></script>'
        if script_tag not in html:
            print(f"ERROR: Could not find {script_tag} in hub/index.html", file=sys.stderr)
            return 1
        js_content = sanitize_inline_js((HUB_DIR / js_name).read_text(encoding="utf-8"))
        html = html.replace(
            script_tag,
            f"<!-- === {js_name} === -->\n<script>\n{js_content}\n</script>",
            1,
        )

    # Verify zero external CDN/script/stylesheet URLs remain
    ext_refs = re.findall(
        r'(?:src|href)\s*=\s*["\']https?://[^"\']+["\']',
        html,
        flags=re.IGNORECASE,
    )
    if ext_refs:
        print(f"ERROR: Found external URLs in bundle: {ext_refs}", file=sys.stderr)
        return 1

    OUT_SUBMISSION.parent.mkdir(parents=True, exist_ok=True)
    OUT_SUBMISSION.write_text(html, encoding="utf-8")
    shutil.copyfile(OUT_SUBMISSION, OUT_ROOT)

    size_kb = OUT_SUBMISSION.stat().st_size / 1024.0
    print(f"Bundled successfully -> {OUT_SUBMISSION} ({size_kb:.1f} KB)")
    print(f"Copied successfully  -> {OUT_ROOT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
