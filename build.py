#!/usr/bin/env python3
"""Собирает один самодостаточный index.html из папки src/. Запуск: python3 build.py"""
import re, pathlib
root = pathlib.Path(__file__).parent
html = (root / "src" / "index.src.html").read_text(encoding="utf8")
def inline(m):
    code = (root / "src" / m.group(1)).read_text(encoding="utf8")
    assert "</script" not in code
    return "<script>\n" + code + "\n</script>"
html = re.sub(r'<script src="([^"]+)"></script>', inline, html)
(root / "index.html").write_text(html, encoding="utf8")
print("index.html собран:", len(html.encode("utf8")), "байт")
