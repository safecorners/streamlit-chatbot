"use strict";
/**
 * 정적 도해에 쓰는 그림 조각(2026-12-21, 5-01 · 5-03 · 5-04). 모두 PowerPoint 도형이라 덱에서 바로 고칠 수 있다.
 * 색 뜻: 파랑 = 내 노트북, 주황 = API 키, 보라 = API, 초록 = 구글 서버.
 */
const COLOR = { laptop: "1C83E1", key: "E07B00", api: "8250DF", server: "079464" };

function makeFigures(d) {
  const { HEX, MONO, R } = d;
  const solid = (color) => ({ fill: { color }, line: { type: "none" } });

  /** 상자 안 한 줄 글(기본 가운데 정렬). */
  function label(s, t, x, y, w, h, o = {}) {
    const align = o.align || "center";
    d.txt(s, [{ t, align }], { x, y, w, h, size: o.size || 20, bold: o.bold, color: o.color || HEX.ink, valign: "middle", align, lh: 1.25, wrap: false });
  }
  /** 파일 이름처럼 코드 글꼴로 쓰는 한 줄 글. */
  function mono(s, text, x, y, w, h, o = {}) {
    const align = o.align || "center";
    d.txt(s, [{ t: [{ text, options: { fontSize: o.size || 20, fontFace: MONO, bold: !!o.bold, color: o.color || HEX.ink } }], align }], { x, y, w, h, valign: "middle", align, lh: 1.25, wrap: false });
  }
  /** 가로·세로 선. head: true면 (x2, y2) 쪽에 화살촉. */
  function line(s, x1, y1, x2, y2, color, width, head) {
    const back = x2 < x1 || y2 < y1;
    s.addShape("line", {
      x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1),
      line: { color, width, ...(head ? { [back ? "beginArrowType" : "endArrowType"]: "triangle" } : {}) },
    });
  }
  const arrow = (s, x1, y1, x2, y2, color, width = 4) => line(s, x1, y1, x2, y2, color, width, true);
  /** 흰 상자. */
  const white = (s, x, y, w, h, color) => d.box(s, { x, y, w, h, fill: HEX.canvas, line: color || HEX.borderStrong, lineW: 1.5, radius: R.lg });
  /** 열쇠. w는 전체 길이. */
  function key(s, x, y, w, color = COLOR.key) {
    const ring = w * 0.42, th = w * 0.1, cy = y + ring / 2;
    s.addShape("donut", { x, y, w: ring, h: ring, ...solid(color) });
    s.addShape("rect", { x: x + ring * 0.93, y: cy - th / 2, w: w - ring * 0.93, h: th, ...solid(color) });
    s.addShape("rect", { x: x + w - th, y: cy, w: th, h: w * 0.2, ...solid(color) });
    s.addShape("rect", { x: x + w - th * 2.7, y: cy, w: th, h: w * 0.16, ...solid(color) });
  }
  /** 오른쪽 위가 접힌 종이. */
  function paper(s, x, y, w, h, color) {
    const fold = Math.min(w, h) / 6;
    s.addShape("snip1Rect", { x, y, w, h, fill: { color: HEX.canvas }, line: { color, width: 2 } });
    s.addShape("rtTriangle", { x: x + w - fold, y, w: fold, h: fold, ...solid(color) });
  }
  /** 세 층으로 쌓인 서버. */
  function server(s, x, y, w, color = COLOR.server) {
    const h = w * 0.24;
    for (let i = 0; i < 3; i++) {
      const ly = y + i * (h + w * 0.05);
      d.box(s, { x, y: ly, w, h, fill: color, line: null, radius: R.sm });
      [0, 1].forEach((k) => s.addShape("ellipse", { x: x + w * (0.1 + k * 0.14), y: ly + h / 2 - w * 0.04, w: w * 0.08, h: w * 0.08, ...solid(HEX.canvas) }));
    }
  }
  /** 노트북. */
  function laptop(s, x, y, w, color = COLOR.laptop) {
    const h = w * 0.58;
    d.box(s, { x: x + w * 0.1, y, w: w * 0.8, h: h * 0.84, fill: HEX.canvas, line: color, lineW: 4, radius: R.sm });
    d.box(s, { x, y: y + h * 0.88, w, h: h * 0.12, fill: color, line: null, radius: R.sm });
  }
  /** 오가는 화살표 두 개가 든 창구. */
  function counter(s, x, y, w, color = COLOR.api) {
    const h = w * 0.6;
    d.box(s, { x, y, w, h, fill: HEX.canvas, line: color, lineW: 4, radius: R.sm });
    arrow(s, x + w * 0.18, y + h / 3, x + w * 0.82, y + h / 3, color, 3);
    arrow(s, x + w * 0.82, y + (h * 2) / 3, x + w * 0.18, y + (h * 2) / 3, color, 3);
  }
  return { COLOR, label, mono, line, arrow, white, key, paper, server, laptop, counter };
}

module.exports = { makeFigures };
