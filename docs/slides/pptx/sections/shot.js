"use strict";
/** 사이트·화면 캡처 장의 공용 짜임(2026-12-19): 캡처를 본문 가득 + 아래 회색 캡션. 구간 1·2가 함께 쓴다. */
const path = require("path");
const fs = require("fs");
const { relAlt, HEX } = require("../lib");
const { T, B, H } = require("./area");

const CAPTURES = path.join(__dirname, "..", "assets", "captures");

function makeSiteShot(d) {
  const { K, M, R } = d;
  /** PNG 머리에서 가로·세로 픽셀을 읽는다. */
  function pngSize(f) {
    const buf = fs.readFileSync(f);
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }

  /**
   * 화면 캡처를 본문 가득 넣고, 아래에 회색 캡션을 단다. 1-01 ~ 1-09, 2-01이 같은 짜임(2026-12-19).
   * 그림은 비율을 지켜 상자 안에 가운데로 맞춘다. 파일이 없으면 자리 표시(desc)를 둔다.
   * marks: 누를 곳에 두르는 빨간 테두리. 그림 너비·높이에 대한 비율 [x, y, w, h]의 배열(1-04).
   */
  function siteShot(s, file, caption, ph, marks = []) {
    const capH = 0.33;
    const shotH = H - capH - 0.11;
    const f = path.join(CAPTURES, file);
    if (!fs.existsSync(f)) {
      d.placeholder(s, { kind: "capture", x: M.L, y: T, w: M.W, h: shotH, title: `윈도우 화면 캡처: ${file}`, desc: ph, note: "윈도우 리허설 때 찍어 assets/captures/에 넣고 다시 빌드" });
    } else {
      const pad = 0.04;
      const bw = M.W - pad * 2;
      const bh = shotH - pad * 2;
      const { w: iw, h: ih } = pngSize(f);
      const k = Math.min(bw / iw, bh / ih);
      const w = iw * k;
      const h = ih * k;
      const x = M.L + (M.W - w) / 2;
      d.box(s, { x: x - pad, y: T, w: w + pad * 2, h: h + pad * 2, radius: R.sm });
      s.addImage({ path: f, altText: relAlt(f), x, y: T + pad, w, h });
      marks.forEach(([mx, my, mw, mh]) =>
        s.addShape("roundRect", { x: x + mx * w, y: T + pad + my * h, w: mw * w, h: mh * h, rectRadius: 0.06, fill: { color: HEX.canvas, transparency: 100 }, line: { color: HEX.crimson, width: 3 } })
      );
    }
    d.txt(s, [{ t: [{ text: caption, options: { fontSize: 13, color: K.stone } }] }], { x: M.L, y: B - capH, w: M.W, h: capH, align: "center", valign: "middle" });
  }
  return siteShot;
}

module.exports = { makeSiteShot };
