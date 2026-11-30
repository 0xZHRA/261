#!/usr/bin/env python3
"""
assemble.py - splice sections/v1..v13/page_vK.html and sections/major2_review.html into index.html.

Same splice rules as playground/scripts/assemble_portal.py (exact wrapper prefix, display: block only
for v1), plus the Major 2 Review splice into #major2View between re-runnable markers.

    python tools/assemble.py
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
M2_START, M2_END = "<!-- MAJOR2_REVIEW_START -->", "<!-- MAJOR2_REVIEW_END -->"


def main():
    html = INDEX.read_text(encoding="utf-8")
    matches = list(re.finditer(r'<section class="topic-page-unit topic-page" id="page-(v\d+)"[^>]*>', html))
    assert matches, "no topic sections found"
    out, cursor = [], 0
    for idx, m in enumerate(matches, 1):
        vid = m.group(1)
        end = html.find("</section>", m.start()) + len("</section>")
        sec = (ROOT / "sections" / vid / f"page_{vid}.html").read_text(encoding="utf-8").strip()
        prefix = f'<section class="topic-page-unit topic-page" id="page-{vid}" style="display: {"block" if idx == 1 else "none"};">'
        assert sec.startswith(prefix) and sec.endswith("</section>"), vid
        assert "<script" not in sec.lower(), f"{vid} must not contain <script>"
        out += [html[cursor:m.start()], sec]
        cursor = end
    out.append(html[cursor:])
    html = "".join(out)

    m2 = (ROOT / "sections" / "major2_review.html").read_text(encoding="utf-8").strip()
    block = f"{M2_START}\n{m2}\n{M2_END}"
    if M2_START in html:
        a = html.index(M2_START); b = html.index(M2_END) + len(M2_END)
        html = html[:a] + block + html[b:]
    else:
        assert "<!-- MAJOR2_REVIEW_INJECT -->" in html, "missing #major2View splice point"
        html = html.replace("<!-- MAJOR2_REVIEW_INJECT -->", block, 1)
    assert "MAJOR2_REVIEW_INJECT" not in html
    INDEX.write_text(html, encoding="utf-8")
    print(f"[OK] assembled {len(matches)} lesson sections + Major 2 Review into index.html ({len(html):,} chars)")


if __name__ == "__main__":
    main()
