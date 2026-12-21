"use strict";
/**
 * 밝은 브라우저 창 + 그린 Streamlit 앱 화면(2026-12-20 구간 3 B안). 편집기 창(d.code light)과 나란히 둔다.
 * items는 위에서부터 그린다: { title } { text } { button } { count } { balloons }.
 * o.center: 요소를 창 한가운데에 모으고 가운데 선을 맞춘다. 풍선은 작게 그려 위아래 빈 곳에 둔다(2026-12-21 3-02 · 3-03 · 3-05).
 */
const { SANS } = require("../lib");

function makeBrowser(d) {
  const { HEX, R, px } = d;
  const BAR = px(40);
  const t1 = (s, runs, o) => d.txt(s, [{ t: runs, ...(o.align ? { align: o.align } : {}) }], { valign: "middle", wrap: false, lh: 1.0, ...o });
  const sans = (text, size, color, bold) => ({ text, options: { fontSize: size, fontFace: SANS, color, bold: !!bold } });

  function browser(s, x, y, w, h, items, o = {}) {
    const inb = 0.012;
    d.box(s, { x, y, w, h, fill: HEX.canvas, line: HEX.borderStrong, radius: R.xl });
    d.box(s, { x: x + inb, y: y + inb, w: w - inb * 2, h: BAR + R.xl - inb, fill: HEX.appChrome, line: null, radius: R.xl - inb });
    d.box(s, { x: x + inb, y: y + BAR, w: w - inb * 2, h: R.xl + 0.02, fill: HEX.canvas, line: null, radius: 0 });
    ["FF5F57", "FEBC2E", "28C840"].forEach((c, i) => {
      s.addShape(d.shapes.oval, { x: x + px(22) + i * px(17), y: y + (BAR - px(10)) / 2, w: px(10), h: px(10), fill: { color: c }, line: { type: "none" } });
    });
    const ax = x + px(90), aw = Math.min(3.0, w - px(110)), ah = px(26);
    d.box(s, { x: ax, y: y + (BAR - ah) / 2, w: aw, h: ah, fill: HEX.canvas, line: null, radius: ah / 2 });
    t1(s, [sans(o.url || "localhost:8501", 12, HEX.slate)], { x: ax + 0.15, y: y + (BAR - ah) / 2, w: aw - 0.3, h: ah });
    const k = o.scale || 1;
    const cx = x + 0.5 * k;
    let cy = y + BAR + 0.4 * k;
    if (o.center) {
      // [높이, 다음 요소까지]. 아래에서 그릴 때 쓰는 값과 같다.
      const size = (it) => (it.title ? [0.66, 0.9] : it.text ? [0.4, 0.62] : it.button ? [0.5, 0.85] : [0.45, 0.6]);
      const g = items.filter((it) => !it.balloons).map(size);
      const gh = g.reduce((a, [ih, step], i) => a + (i === g.length - 1 ? ih : step), 0) * k;
      cy = y + BAR + (h - BAR - gh) / 2;
    }
    const pos = (ih) => (o.center ? { x, y: cy, w, h: ih, align: "center" } : { x: cx, y: cy, w: w - 1, h: ih });
    items.forEach((it) => {
      if (it.title) { t1(s, [sans(it.title, 32 * k, HEX.ink, true)], pos(0.66 * k)); cy += 0.9 * k; }
      if (it.text) { t1(s, [sans(it.text, 16 * k, HEX.ink)], pos(0.4 * k)); cy += 0.62 * k; }
      if (it.button) {
        const bw = Math.max(1.3, it.button.length * 0.2 + 0.6) * k, bh = 0.5 * k;
        const bx = o.center ? x + (w - bw) / 2 : cx;
        d.box(s, { x: bx, y: cy, w: bw, h: bh, fill: HEX.canvas, line: HEX.borderStrong, radius: R.md });
        t1(s, [sans(it.button, 15 * k, HEX.ink)], { x: bx, y: cy, w: bw, h: bh, align: "center" });
        cy += bh + 0.35 * k;
      }
      if (it.count !== undefined) {
        t1(s, [sans(`카운트: ${it.count}`, 18 * k, HEX.ink)], pos(0.45 * k));
        cy += 0.6 * k;
      }
      if (it.balloons) {
        const cols = ["FF4B4B", "FFBD45", "3DD56D", "1C83E1", "B27EFF"];
        const spots = o.center ? [[0.1, 0.06], [0.79, 0.03], [0.13, 0.8], [0.46, 0.83], [0.78, 0.79]] : [[0.64, 0.5], [0.76, 0.3], [0.88, 0.56], [0.7, 0.74], [0.9, 0.2]];
        const bk = o.center ? 0.75 : k;
        spots.forEach(([fx, fy], i) => {
          const bx = x + w * fx, by = y + BAR + (h - BAR) * fy, r = 0.2 * bk;
          s.addShape(d.shapes.oval, { x: bx, y: by, w: r * 2, h: r * 2.5, fill: { color: cols[i] }, line: { type: "none" } });
          s.addShape(d.shapes.rect, { x: bx + r - 0.005, y: by + r * 2.5, w: 0.01, h: 0.4 * bk, fill: { color: "AAAAAA" }, line: { type: "none" } });
        });
      }
    });
  }
  return { browser };
}

module.exports = { makeBrowser };
