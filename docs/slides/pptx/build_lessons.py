"""덱 pptx에서 차시별 pptx와 차시별 발표자 노트 HTML을 만든다. build.js가 저장 뒤에 부른다.

    python3 build_lessons.py ../deck/streamlit-chatbot.pptx [출력 폴더]

출력 기본값은 덱이 있는 폴더(../deck)이고, 같은 이름의 파일은 덮어쓴다.
- 차시별 pptx: 해당 구간만 남긴 덱. 쪽 번호는 전체 덱과 같다. 부록은 pptx로 묶지 않는다.
- 발표자 노트 HTML: 슬라이드 그림 옆에 노트를 적은 파일. 파워포인트 노트가 안 보이는 뷰어에서 본다.
  그림은 LibreOffice(soffice)와 pdftoppm으로 그린다. 둘 중 하나라도 없으면 그림 없이 노트만 넣는다.
노트 내용은 notes.js에서 고친다. 여기서 만든 파일은 직접 고치지 않는다.
"""

import base64
import html
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from pptx import Presentation
from pptx.enum.shapes import PP_PLACEHOLDER

from split_sections import P14, R_ID, sections

# (이름, 구간 이름의 첫 글자들, pptx도 만들지)
LESSONS = [
    ("1차시 파이썬 Streamlit 웹 앱 기초", ("0 ", "1 ", "2 ", "3 "), True),
    ("2차시 Gemini API 연동 챗봇 제작", ("4 ", "5 ", "6 "), True),
    ("3차시 페르소나와 도구를 활용한 AI 에이전트", ("7 ", "8 "), True),
    ("부록", ("부록 ",), False),
]

CSS = """
body{font:17px/1.65 Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:#222;background:#fff;max-width:1180px;margin:0 auto;padding:28px 20px 60px}
h1{font-size:26px;margin:0 0 6px}h2{font-size:22px;margin:44px 0 0;padding-bottom:8px;border-bottom:2px solid #222}
nav a{display:inline-block;margin:0 16px 4px 0;color:#1f5fa8}
section{display:grid;grid-template-columns:1fr 1fr;gap:26px;align-items:start;padding:22px 0;border-bottom:1px solid #ddd;break-inside:avoid}
img{width:100%;border:1px solid #ddd}h3{font-size:18px;margin:0 0 10px}h3 small{font-weight:400;color:#666;font-size:14px;margin-left:6px}
dl{margin:0}dt{font-weight:700;color:#a3262a;font-size:14px}dd{margin:0 0 12px}dd p{margin:0 0 4px}
@media(max-width:760px){section{grid-template-columns:1fr;gap:12px}}
"""


def bundle(deck, names, path):
    """names에 든 구간만 남긴 pptx를 쓴다."""
    prs = Presentation(deck)
    secs = sections(prs)
    keep = [sid for name, ids in secs if name in names for sid in ids]
    first = [sid for _, ids in secs for sid in ids].index(keep[0]) + 1
    lst = prs.slides._sldIdLst
    for el in list(lst):
        if int(el.get("id")) not in keep:
            prs.part.drop_rel(el.get(R_ID))
            lst.remove(el)
    for sec in list(prs.part._element.iter(f"{{{P14}}}section")):
        if sec.get("name") not in names:
            sec.getparent().remove(sec)
    prs.part._element.set("firstSlideNum", str(first))
    prs.save(path)


def render(deck, tmp):
    """슬라이드를 jpg로 그려 [경로, ...]를 돌려준다. 그릴 수 없으면 빈 목록."""
    if not (shutil.which("soffice") and shutil.which("pdftoppm")):
        return []
    quiet = {"stdout": subprocess.DEVNULL, "stderr": subprocess.DEVNULL, "check": True}
    subprocess.run(["soffice", f"-env:UserInstallation={(tmp / 'profile').as_uri()}", "--headless", "--convert-to", "pdf", "--outdir", tmp, deck], **quiet)
    subprocess.run(["pdftoppm", "-jpeg", "-jpegopt", "quality=80", "-scale-to-x", "1100", "-scale-to-y", "-1", tmp / f"{deck.stem}.pdf", tmp / "slide"], **quiet)
    return sorted(tmp.glob("slide-*.jpg"))


def note_html(text):
    """'[이름표]' 줄과 그 아래 내용을 dt·dd로 바꾼다."""
    out = []
    for block in text.replace("\v", "\n").split("\n\n"):
        label, *lines = block.split("\n")
        body = "".join(f"<p>{html.escape(line)}</p>" for line in lines)
        out.append(f"<dt>{html.escape(label.strip('[]'))}</dt><dd>{body}</dd>")
    return f"<dl>{''.join(out)}</dl>"


def write_html(name, secs, slides, images, path):
    nav, body = [], []
    for i, (sec, ids) in enumerate(secs):
        title = html.escape(re.sub(r"\s*\([^()]*\)\s*$", "", sec))
        nav.append(f'<a href="#s{i}">{title}</a>')
        body.append(f'<h2 id="s{i}">{title}</h2>')
        for sid in ids:
            page, slide = slides[sid]
            head = html.escape(" ".join(t for p in slide.placeholders if p.placeholder_format.type == PP_PLACEHOLDER.TITLE for t in p.text_frame.text.split()))
            img = ""
            if images:
                data = base64.b64encode(images[page - 1].read_bytes()).decode()
                img = f'<img alt="{page}쪽 슬라이드" src="data:image/jpeg;base64,{data}">'
            note = slide.notes_slide.notes_text_frame.text
            body.append(f"<section><div>{img}</div><div><h3>{head}<small>{page}쪽</small></h3>{note_html(note)}</div></section>")
    path.write_text(
        '<!doctype html>\n<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        f"<title>{html.escape(name)} 발표자 노트</title><style>{CSS}</style></head><body>"
        f"<h1>{html.escape(name)} 발표자 노트</h1><nav>{''.join(nav)}</nav>\n" + "\n".join(body) + "\n</body></html>\n",
        encoding="utf-8",
    )


def main(deck, out_dir):
    prs = Presentation(deck)
    secs = sections(prs)
    slides = {s.slide_id: (i, s) for i, s in enumerate(prs.slides, 1)}
    with tempfile.TemporaryDirectory() as tmp:
        images = render(deck, Path(tmp))
        if len(images) != len(slides):
            print(f"노트 HTML에 슬라이드 그림을 넣지 못함(그림 {len(images)}개, 슬라이드 {len(slides)}장). soffice와 pdftoppm을 확인하세요.")
            images = []
        for name, heads, with_pptx in LESSONS:
            mine = [(n, ids) for n, ids in secs if n.startswith(heads)]
            if with_pptx:
                bundle(deck, {n for n, _ in mine}, out_dir / f"{name}.pptx")
            write_html(name, mine, slides, images, out_dir / f"{name} 발표자 노트.html")
            print(f"차시 파일: {name}  ({sum(len(ids) for _, ids in mine)}장, {'pptx + 노트 HTML' if with_pptx else '노트 HTML'})")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    deck = Path(sys.argv[1]).resolve()
    main(deck, Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else deck.parent)
