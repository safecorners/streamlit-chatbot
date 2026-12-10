"""차시 pptx를 구간(섹션)별 pptx로 나눈다. 검증을 구간 단위로 하려고 쓴다.

    python3 split_sections.py ../deck/lesson2.pptx [출력 폴더]

출력 기본값은 ../deck/sections/<차시 파일 이름>/ 이고, 파일 이름은
"2-1 메시지 컨테이너와 에코봇 구현.pptx"처럼 구간 이름이다(배정 시간은 뺌).
전체 덱과 페이지 번호가 같도록 각 파일의 첫 슬라이드 번호(firstSlideNum)를 맞춘다.
원본 덱은 건드리지 않는다. 빌드 스크립트(lib.js save)가 저장 뒤에 이 스크립트를 부른다.
"""

import re
import shutil
import sys
from pathlib import Path

from pptx import Presentation

P14 = "http://schemas.microsoft.com/office/powerpoint/2010/main"
R_ID = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"


def sections(prs):
    """[(구간 이름, [slide id, ...]), ...] 를 덱 순서대로 돌려준다."""
    out = []
    for sec in prs.part._element.iter(f"{{{P14}}}section"):
        ids = [int(e.get("id")) for e in sec.iter(f"{{{P14}}}sldId")]
        out.append((sec.get("name"), ids))
    return out


def safe_name(name):
    name = re.sub(r"\s*\([^()]*\)\s*$", "", name)  # 끝의 "(10분)" 빼기
    return re.sub(r'[\\/:*?"<>|]', "", name).strip()


def split(deck, out_dir):
    deck = Path(deck)
    out_dir = Path(out_dir)
    if out_dir.exists():
        shutil.rmtree(out_dir)
    out_dir.mkdir(parents=True)

    secs = sections(Presentation(deck))
    if not secs:
        raise SystemExit(f"{deck}: 구간(섹션) 정보가 없습니다.")

    order = [sid for _, ids in secs for sid in ids]
    written = []
    for name, keep in secs:
        prs = Presentation(deck)
        lst = prs.slides._sldIdLst
        for el in list(lst):
            if int(el.get("id")) not in keep:
                prs.part.drop_rel(el.get(R_ID))
                lst.remove(el)
        # 남는 구간 하나만 섹션 목록에 둔다 (지운 슬라이드를 가리키면 PowerPoint가 복구를 묻는다).
        for sec in list(prs.part._element.iter(f"{{{P14}}}section")):
            if sec.get("name") != name:
                sec.getparent().remove(sec)
        first = order.index(keep[0]) + 1 if keep else 1
        prs.part._element.set("firstSlideNum", str(first))
        path = out_dir / f"{safe_name(name)}.pptx"
        prs.save(path)
        written.append((path, first, len(keep)))
    return written


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    deck = Path(sys.argv[1])
    out = sys.argv[2] if len(sys.argv) > 2 else deck.parent / "sections" / deck.stem
    for path, first, n in split(deck, out):
        print(f"구간 파일: {path.name}  ({first}~{first + n - 1}쪽, {n}장)")
