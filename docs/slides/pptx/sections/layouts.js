"use strict";
/**
 * 구간 6에서 정하고 구간 7·8도 함께 쓰는 화면 모양(2026-12-21).
 * 회색 목록 상자(notesBox), 코드 + 회색 목록 상자(codeWithNotes), 큰 글자 두 장(twoSides), 큰 글자 세 장(threeSides).
 */
const { T0, B, G } = require("./area");
const { makeFigures } = require("./figures");

function makeLayouts(d) {
  const { HEX, M, R, MONO } = d;
  const { label, line } = makeFigures(d);

  /** 화면 아래까지 채우는 회색 목록 상자. y는 상자 위쪽. */
  const notesBox = (s, y, notes, gap = 18) => {
    const h = B - y;
    d.box(s, { x: M.L, y, w: M.W, h, fill: HEX.surface, line: null, radius: R.lg });
    d.txt(s, notes.map((t, i) => ({ t: `•  ${t}`, size: 20, gap: i ? gap : 0 })), { x: M.L + 0.4, y, w: M.W - 0.8, h, valign: "middle", lh: 1.5, codeBg: HEX.canvas });
  };
  /**
   * 비교 장: 큰 글자 두 장(6-09 · 6-16 · 7-01). 2026-12-21 사용자 결정(시안 E).
   * sides: { tone, color, draw(cx, y), big, name(글자 조각 목록), what, until }
   * big을 글 두 개의 배열로 주면 두 줄로 쓴다(7-01, 2026-12-23 사용자 결정 시안 B). 이때는 top: T에서만 쓴다.
   * top: 상자 위쪽. 부제가 있는 장은 T를 준다(높이가 줄어 줄 사이를 좁힌다).
   */
  const twoSides = (s, sides, { top = T0 } = {}) => {
    const cw = (M.W - G) / 2;
    const twoLines = sides.some((side) => Array.isArray(side.big));
    const at = twoLines
      ? { y: 0.3, big: 1.35, bigH: 0.9, name: 2.44, rule: 3.1, what: 3.26, until: 3.78, nameSize: 22, whatSize: 22 }
      : top > T0
      ? { y: 0.35, big: 1.2, bigH: 0.9, name: 2.08, rule: 2.76, what: 2.92, until: 3.44, nameSize: 22, whatSize: 22 }
      : { y: 0.45, big: 1.4, bigH: 0.95, name: 2.35, rule: 3.12, what: 3.32, until: 3.86, nameSize: 20, whatSize: 24 };
    sides.forEach((side, i) => {
      const x = M.L + i * (cw + G), cx = x + cw / 2, y = top + at.y;
      d.box(s, { x, y: top, w: cw, h: B - top, fill: side.tone.bg, line: null, radius: R.lg });
      side.draw(cx, y, side.color);
      if (Array.isArray(side.big)) side.big.forEach((t, j) => label(s, t, x, y + at.big - 0.15 + j * 0.57, cw, 0.6, { size: 32, bold: true, color: side.tone.fg }));
      else label(s, side.big, x, y + at.big, cw, at.bigH, { size: 44, bold: true, color: side.tone.fg });
      label(s, side.name.map(({ text, code }) => ({ text, options: { fontSize: at.nameSize, bold: true, color: side.color, ...(code ? { fontFace: MONO } : {}) } })), x, y + at.name, cw, 0.5);
      line(s, cx - 2.2, y + at.rule, cx + 2.2, y + at.rule, side.color, 1.25);
      label(s, side.what, x, y + at.what, cw, 0.5, { size: at.whatSize, bold: true });
      label(s, side.until, x, y + at.until, cw, 0.46, { size: 20, color: HEX.slate });
    });
  };
  /**
   * 큰 글자 상자 세 장(7-04 · 8-04 · 8-12 · 8-13). 2026-12-21 사용자 결정.
   * items: { tone, color, big, name, lines(글 목록) }
   * gap = 상자 사이, dy = 글을 아래로 내리는 만큼, extra(item, x, cw, y, i) = 상자마다 더 그릴 것.
   */
  const threeSides = (s, items, { gap = G, dy = 0, extra } = {}) => {
    const cw = (M.W - gap * 2) / 3;
    items.forEach((item, i) => {
      const x = M.L + i * (cw + gap), cx = x + cw / 2, y = T0 + 0.45 + dy;
      d.box(s, { x, y: T0, w: cw, h: B - T0, fill: item.tone.bg, line: null, radius: R.lg });
      label(s, item.big, x, y, cw, 1, { size: 48, bold: true, color: item.tone.fg });
      label(s, item.name, x, y + 1.05, cw, 0.5, { size: 22, bold: true, color: item.color });
      line(s, cx - 1.4, y + 1.9, cx + 1.4, y + 1.9, item.color, 1.25);
      item.lines.forEach((text, j) => label(s, text, x, y + 2.2 + j * 0.52, cw, 0.52, { size: 22 }));
      if (extra) extra(item, x, cw, y, i);
    });
  };
  /**
   * 코드 몇 줄 + 줄마다 설명하는 회색 목록 상자(6-03 ~ 6-08 · 6-11 · 6-12 · 6-15 · 7-02 · 7-03 · 7-05 · 8-02 · 8-05 ~ 8-07 · 8-10 · 8-11, 부제 없음).
   * 2026-12-21 사용자 결정: 부제를 빼고 추가한 줄의 설명을 회색 상자에 넣음. nums에는 완성 파일의 줄 번호를 쓰고, 건너뛴 줄은 "⋮"로 적는다.
   * hc = 코드 창 높이, focus = 노란 줄(lines에서 몇 번째인지, 1부터), right = 창 머리 오른쪽 글. 부제가 있으면 top: T(8-02, 2026-12-22 사용자 요청).
   */
  const codeWithNotes = (s, nums, lines, notes, { file = "chatbot.py", right, hc = 2.5, size = 26, lh = 1.5, focus, gap = 18, top = T0 } = {}) => {
    d.code(s, { light: true, x: M.L, y: top, w: M.W, h: hc, file, size, lh, nums, lines, ...(right ? { right } : {}), ...(focus ? { focus } : {}), name: `코드 ${file}` });
    notesBox(s, top + hc + G, notes, gap);
  };
  return { notesBox, twoSides, threeSides, codeWithNotes };
}

module.exports = { makeLayouts };
