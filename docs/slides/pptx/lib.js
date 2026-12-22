"use strict";
/**
 * 강의 슬라이드(pptx) 공통 도구.
 * 색·글자 크기·좌표는 docs/slides/DESIGN.md 를 따른다 (기준 1280×720px → 13.333×7.5in, px÷96=in, px×0.75=pt).
 * build.js 와 sections/*.js 가 같이 쓴다.
 */
const path = require("path");
const fs = require("fs");
const { execFileSync } = require("child_process");
const PptxGenJS = require("pptxgenjs");
const JSZip = require("jszip");

const ASSETS = path.join(__dirname, "assets");
const REPO = path.join(__dirname, "..", "..", "..");
/**
 * 그림 설명(대체 텍스트)에 넣을 경로. pptxgenjs는 altText가 없으면 절대경로를 그대로 넣으므로
 * 저장소 기준 상대경로를 넘긴다 (2026-12-11, 로컬 사용자 경로가 pptx에 남지 않게).
 */
const relAlt = (p) => path.relative(REPO, p).split(path.sep).join("/");
const asset = (file) => ({ path: path.join(ASSETS, file), altText: relAlt(path.join(ASSETS, file)) });
const SANS = "Pretendard";
const MONO = "JetBrains Mono";

// ── DESIGN.md 색 토큰 ─────────────────────────────────────────
const HEX = {
  brandRed: "FF4B4B", crimson: "C53948", kickerRed: "9E303B", kickerRose: "F2919A",
  cloudBlue: "1C83E1", deployGreen: "079464",
  canvas: "FFFFFF", surface: "F8F8F7", surfaceSoft: "F5F4F2", appChrome: "F0F2F6",
  hairline: "E8E5E2", borderStrong: "DCD8D4",
  darkCanvas: "0E1117", codeBg: "262730", codeBar: "171614", darkRing: "3A3834",
  ink: "171614", headingInk: "2F2D2B", slate: "686255", steel: "808495", stone: "A9A5A0",
  onDark: "FFFFFF", onDarkMuted: "A3A8B8",
  synKw: "60B4FF", synStr: "A6DCFF", synLit: "7DEFA1", synFocus: "FFFF59", synCli: "5CE488",
};
/**
 * 섹션 오프너 6색 (DESIGN.md Section Opener 6-Color Palette). 구간 번호 순서대로 돈다.
 * 2026-12-06 사용자 요청으로 골드(DEA816)는 맨 뒤로 뺐다: 바이올렛 → 시안 → 오렌지 → 그린 → 코랄 → 골드.
 */
const SEC_COLORS = ["B27EFF", "24D4FF", "FF8700", "3DD56D", "FF6C6C", "DEA816"];
const TINT = {
  red: { bg: "FFF1F2", fg: "9E303B" },
  blue: { bg: "EDF5FF", fg: "244FB4" },
  green: { bg: "F1FBF6", fg: "0C5A44" },
  violet: { bg: "F8F2FF", fg: "6F33B8" },
  orange: { bg: "FFF6ED", fg: "9B4519" },
  yellow: { bg: "FFFAE5", fg: "956B0F" },
};
const THEME = {
  name: "Streamlit 강의 슬라이드",
  headFontFace: SANS,
  bodyFontFace: SANS,
  colors: {
    dk1: HEX.ink, lt1: HEX.canvas, dk2: HEX.slate, lt2: HEX.surface,
    accent1: HEX.brandRed, accent2: HEX.crimson, accent3: HEX.cloudBlue, accent4: HEX.deployGreen,
    accent5: "B27EFF", accent6: "FF8700", hlink: HEX.cloudBlue, folHlink: "6F33B8",
  },
};

// ── 좌표 ─────────────────────────────────────────────────────
const px = (n) => n / 96;
const SW = 13.333;
const SH = 7.5;
const M = {
  L: px(64), R: SW - px(64), W: SW - px(128),
  bodyT: px(196), bodyB: px(664), bodyH: px(468),
};
const R = { xs: px(4), sm: px(6), md: px(8), lg: px(12), xl: px(16), xxl: px(24) };
/** 글상자 안쪽 여백(pt). pptxgenjs 3.12의 배열 순서는 [왼, 오, 아래, 위]다. */
const inset = (t, r, b, l) => [l, r, b, t];

// ── 글자 폭 어림 (Pretendard·JetBrains Mono 실측 advance 기준) ──────────
function charEm(ch, mono, bold) {
  const c = ch.codePointAt(0);
  const wide = (c >= 0xac00 && c <= 0xd7a3) || (c >= 0x3130 && c <= 0x318f) || (c >= 0x2460 && c <= 0x24ff) || (c >= 0x3000 && c <= 0x303f) || c >= 0xff00;
  if (wide) return 0.87;
  if (c === 0x2192 || c === 0x2190 || c === 0x2014 || c === 0x2194) return 0.93;
  if (mono) return 0.6;
  if (ch === " ") return bold ? 0.23 : 0.25;
  if (/[A-Z]/.test(ch)) return bold ? 0.72 : 0.65;
  if (/[a-z]/.test(ch)) return bold ? 0.57 : 0.54;
  if (/[0-9]/.test(ch)) return bold ? 0.66 : 0.6;
  if (/[()[\]]/.test(ch)) return bold ? 0.39 : 0.34;
  if (/[.,:;'!|·‘’]/.test(ch)) return bold ? 0.29 : 0.26;
  return bold ? 0.6 : 0.56;
}
function runsOf(runs) {
  return runs.map((r) => ({ text: r.text, pt: r.options.fontSize, mono: r.options.fontFace === MONO, bold: !!r.options.bold, sp: r.options.charSpacing || 0 }));
}
/** 한 줄로 놓았을 때의 폭(in). */
function estWidth(runs) {
  let w = 0;
  for (const r of runsOf(runs)) for (const ch of r.text) w += (charEm(ch, r.mono, r.bold) * r.pt + r.sp) / 72;
  return w;
}
/** 단어 단위(띄어쓰기)로 줄을 바꿀 때의 줄 수. PowerPoint의 한글 줄바꿈과 같은 방식이다. */
function estLines(runs, boxW) {
  let lines = 1, cur = 0, word = 0, space = 0;
  const flush = () => {
    if (word === 0) return;
    if (cur > 0 && cur + space + word > boxW) { lines += 1; cur = word; } else { cur += (cur > 0 ? space : 0) + word; }
    word = 0;
  };
  for (const r of runsOf(runs)) {
    for (const ch of r.text) {
      const w = (charEm(ch, r.mono, r.bold) * r.pt + r.sp) / 72;
      if (ch === " ") { flush(); space = w; } else { word += w; }
    }
  }
  flush();
  return lines;
}

// ── 파이썬 코드 색 ───────────────────────────────────────────
const PY_KW = new Set(["import", "as", "if", "not", "in", "for", "with", "def", "return", "else", "elif", "from", "while", "and", "or", "True", "False", "None", "try", "except", "pass", "is", "lambda", "class", "break", "continue", "raise"]);
// 밝은 코드 창 색(2026-12-20 사용자 요청: 2-05 코드 창에 밝은 터미널 모양 적용). 흰 바탕에서 읽히는 색으로 바꾼다.
const LIGHT_SYN = { text: "171614", comment: "808495", str: "1C83E1", lit: "079464", kw: "8250DF" };
function pyTokens(line, light) {
  const C = light ? LIGHT_SYN : { text: HEX.onDark, comment: HEX.onDarkMuted, str: HEX.synStr, lit: HEX.synLit, kw: HEX.synKw };
  const out = [];
  const push = (text, color) => {
    const last = out[out.length - 1];
    if (last && last.color === color) last.text += text; else out.push({ text, color });
  };
  const re = /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z_0-9]*)|(\s+)|([\s\S])/g;
  let m;
  while ((m = re.exec(line)) !== null) {
    if (m[1]) push(m[1], C.comment);
    else if (m[2]) push(m[2], C.str);
    else if (m[3]) push(m[3], C.lit);
    else if (m[4]) push(m[4], PY_KW.has(m[4]) ? C.kw : C.text);
    else push(m[0], C.text);
  }
  return out.length ? out : [{ text: " ", color: C.text }];
}

// ── 도구 묶음 ────────────────────────────────────────────────
/** noteText(번호): 그 장의 발표자 노트를 돌려주는 함수(notes.js). 시안 덱처럼 안 주면 노트를 넣지 않는다. */
function createDeck({ title, subject, noteText }) {
  const pres = new PptxGenJS();
  pres.layout = "LAYOUT_WIDE"; // 13.333 × 7.5 in
  pres.title = title;
  pres.subject = subject || "";
  pres.author = "safecorners";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };

  const S = pres.SchemeColor;
  // 테마 칸이 있는 색은 테마 색으로, 나머지는 DESIGN.md 의 값 그대로 쓴다.
  const K = { ...HEX, ink: S.text1, slate: S.text2, canvas: S.background1, surface: S.background2, brandRed: S.accent1, crimson: S.accent2 };
  const SH_ROUND = pres.shapes.ROUNDED_RECTANGLE;
  const SH_RECT = pres.shapes.RECTANGLE;
  const SH_OVAL = pres.shapes.OVAL;

  const warnings = [];
  let current = "";
  const warn = (msg) => warnings.push(`[${current}] ${msg}`);

  // ── 레이아웃 3종: 표지 · 본문 · 다크 패널 ──
  const crownW = (h) => (h * 301) / 165;
  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: K.canvas },
    objects: [
      { text: { text: "", options: { shape: SH_OVAL, x: M.L, y: px(58), w: px(8), h: px(8), fill: { color: K.brandRed } } } },
      { placeholder: { options: { name: "kicker", type: "body", x: M.L + px(17), y: px(52), w: 9.0, h: px(20), fontSize: 11.5, bold: true, color: HEX.kickerRed, charSpacing: 1.15, margin: 0, valign: "middle" }, text: "챕터 라벨" } },
      { placeholder: { options: { name: "title", type: "title", x: M.L, y: px(80), w: M.W, h: px(50), fontSize: 32, bold: true, color: K.ink, charSpacing: -0.8, margin: 0, align: "left", valign: "middle" }, text: "슬라이드 제목" } },
      { placeholder: { options: { name: "subtitle", type: "body", x: M.L, y: px(136), w: 11.2, h: px(32), fontSize: 16.5, color: K.slate, margin: 0, valign: "middle" }, text: "부제목" } },
      { image: { ...asset("crown-color.png"), x: M.L, y: px(678), w: crownW(px(20)), h: px(20) } },
    ],
    slideNumber: { x: M.R - 1.0, y: px(676), w: 1.0, h: px(24), fontSize: 10.5, color: HEX.stone, align: "right", margin: 0 },
  });
  const PANEL = { x: px(32), y: px(32), w: SW - px(64), h: SH - px(64), padX: px(56), padY: px(52) };
  // 표지 (2026-12-17 다시 디자인): 오프너와 같은 색 면 패널. 색은 표지 화면 속 챗봇이 고른 팔레트 색과 같다.
  const COVER = { color: "FF7F50", appX: 6.78, appW: 5.7, appRatio: 780 / 800 };
  COVER.appH = COVER.appW * COVER.appRatio;
  pres.defineSlideMaster({
    title: "COVER",
    background: { color: K.canvas },
    objects: [
      { text: { text: "", options: { shape: SH_ROUND, rectRadius: R.xxl, x: PANEL.x, y: PANEL.y, w: PANEL.w, h: PANEL.h, fill: { color: COVER.color }, line: { type: "none" } } } },
      { image: { ...asset("crown-mono.png"), x: PANEL.x + PANEL.padX, y: PANEL.y + PANEL.padY, w: crownW(0.42), h: 0.42 } },
      { placeholder: { options: { name: "title", type: "title", x: PANEL.x + PANEL.padX, y: 2.1, w: 5.6, h: 3.8, fontSize: 76, bold: true, color: HEX.ink, charSpacing: -2.4, margin: 0, align: "left", valign: "top" }, text: "표지 제목" } },
      { placeholder: { options: { name: "subtitle", type: "body", x: PANEL.x + PANEL.padX, y: PANEL.y + PANEL.h - PANEL.padY - 0.42, w: 5.6, h: 0.42, fontSize: 16.5, color: HEX.ink, margin: 0, valign: "bottom" }, text: "부제" } },
    ],
  });
  pres.defineSlideMaster({
    title: "DARK",
    background: { color: K.canvas },
    objects: [
      { text: { text: "", options: { shape: SH_ROUND, rectRadius: R.xxl, x: PANEL.x, y: PANEL.y, w: PANEL.w, h: PANEL.h, fill: { color: HEX.darkCanvas }, line: { color: HEX.darkRing, width: 0.75 } } } },
      { text: { text: "", options: { shape: SH_OVAL, x: PANEL.x + PANEL.padX, y: PANEL.y + PANEL.padY + px(6), w: px(8), h: px(8), fill: { color: K.brandRed } } } },
      { placeholder: { options: { name: "kicker", type: "body", x: PANEL.x + PANEL.padX + px(17), y: PANEL.y + PANEL.padY, w: 9.0, h: px(20), fontSize: 11.5, bold: true, color: HEX.kickerRose, charSpacing: 1.15, margin: 0, valign: "middle" }, text: "챕터 라벨" } },
      { placeholder: { options: { name: "title", type: "title", x: PANEL.x + PANEL.padX, y: PANEL.y + PANEL.padY + px(40), w: PANEL.w - PANEL.padX * 2, h: 1.25, fontSize: 30, bold: true, color: HEX.onDark, charSpacing: -0.6, margin: 0, align: "left", valign: "top" }, text: "핵심 선언문" } },
      { image: { ...asset("crown-reverse.png"), x: PANEL.x + PANEL.padX, y: PANEL.y + PANEL.h - PANEL.padY - px(22), w: crownW(px(22)), h: px(22) } },
    ],
    slideNumber: { x: PANEL.x + PANEL.w - PANEL.padX - 1.0, y: PANEL.y + PANEL.h - PANEL.padY - px(22), w: 1.0, h: px(24), fontSize: 10.5, color: HEX.onDarkMuted, align: "right", margin: 0 },
  });

  // ── 섹션 오프너: 6색 솔리드 패널 (DESIGN.md section-panel-accent). 색마다 레이아웃 하나 ──
  SEC_COLORS.forEach((color, i) => {
    pres.defineSlideMaster({
      title: `OPENER${i + 1}`,
      background: { color: K.canvas },
      objects: [
        { text: { text: "", options: { shape: SH_ROUND, rectRadius: R.xxl, x: PANEL.x, y: PANEL.y, w: PANEL.w, h: PANEL.h, fill: { color }, line: { type: "none" } } } },
        { placeholder: { options: { name: "title", type: "title", x: PANEL.x + PANEL.padX, y: 3.15, w: PANEL.w - PANEL.padX * 2, h: 1.75, fontSize: 38, bold: true, color: HEX.ink, charSpacing: -0.9, margin: 0, align: "left", valign: "bottom", lineSpacing: 46 }, text: "구간 이름" } },
        { placeholder: { options: { name: "subtitle", type: "body", x: PANEL.x + PANEL.padX, y: 5.05, w: PANEL.w - PANEL.padX * 2, h: 0.5, fontSize: 19, color: HEX.ink, transparency: 16, margin: 0, valign: "top" }, text: "부제" } },
        { image: { ...asset("crown-mono.png"), x: PANEL.x + PANEL.padX, y: PANEL.y + PANEL.h - PANEL.padY - px(22), w: crownW(px(22)), h: px(22) } },
      ],
      slideNumber: { x: PANEL.x + PANEL.w - PANEL.padX - 1.0, y: PANEL.y + PANEL.h - PANEL.padY - px(22), w: 1.0, h: px(24), fontSize: 10.5, color: HEX.ink, align: "right", margin: 0 },
    });
  });

  // ── 글 ──
  /** 문장 안 표시: **굵게**, `코드`, ==강조==. 코드 안에 백틱을 쓰려면 ¬ 로 적는다. */
  function inline(str, base, ctx = {}) {
    const out = [];
    const re = /(\*\*.+?\*\*|`[^`]+`|==.+?==)/g;
    let last = 0, m;
    const plain = (t, extra = {}) => { if (t) out.push({ text: t, options: { fontSize: base.fontSize, color: base.color, bold: !!base.bold, ...extra } }); };
    const code = (t, extra = {}) => out.push({
      text: t.replace(/¬/g, "`"),
      options: { fontSize: Math.round(base.fontSize * 0.92 * 2) / 2, fontFace: MONO, color: ctx.codeColor || HEX.headingInk, bold: false, ...(ctx.codeBg ? { highlight: ctx.codeBg } : {}), ...extra },
    });
    while ((m = re.exec(str)) !== null) {
      plain(str.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith("**")) {
        const inner = tok.slice(2, -2);
        if (inner.startsWith("`") && inner.endsWith("`")) code(inner.slice(1, -1), { bold: true });
        else out.push(...inline(inner, { ...base, bold: true, color: ctx.boldColor || base.color }, ctx));
      } else if (tok.startsWith("==")) {
        out.push(...inline(tok.slice(2, -2), { ...base, bold: true, color: ctx.emColor || K.crimson }, ctx));
      } else code(tok.slice(1, -1));
      last = m.index + tok.length;
    }
    plain(str.slice(last));
    return out.length ? out : [{ text: " ", options: { fontSize: base.fontSize, color: base.color } }];
  }

  /**
   * 글상자. paras: 문자열 또는 [{ t, size, color, bold, lh, gap, align }] 배열.
   * 줄 간격은 고정 값(pt)으로 넣는다. 코드 폰트가 섞인 줄도 높이가 같아진다.
   */
  function txt(slide, paras, o) {
    const list = (Array.isArray(paras) ? paras : [paras]).map((p) => (typeof p === "string" ? { t: p } : p));
    const baseSize = o.size || 15;
    const baseColor = o.color || HEX.headingInk;
    const ctx = { codeBg: o.codeBg === undefined ? HEX.surfaceSoft : o.codeBg, codeColor: o.codeColor, boldColor: o.boldColor === undefined ? K.ink : o.boldColor, emColor: o.emColor };
    const all = [];
    let need = 0;
    list.forEach((p, i) => {
      const size = p.size || (Array.isArray(p.t) ? Math.max(...p.t.map((r) => r.options.fontSize || baseSize)) : baseSize);
      const lhPt = (p.lh || o.lh || 1.5) * size;
      const gap = i > 0 ? (p.gap ?? o.gap ?? 0) : 0;
      const runs = Array.isArray(p.t) ? p.t : inline(p.t, { fontSize: size, color: p.color || baseColor, bold: p.bold ?? o.bold ?? false }, ctx);
      // pptxgenjs 는 조각마다 정렬 값이 다르면 문단을 나눈다. 한 문단의 조각은 모두 같은 정렬을 갖게 한다.
      const align = p.align || o.align || "left";
      runs.forEach((r) => { r.options = { ...r.options, align }; });
      runs[0].options.lineSpacing = lhPt;
      if (gap) runs[0].options.paraSpaceBefore = gap;
      if (i < list.length - 1) runs[runs.length - 1].options = { ...runs[runs.length - 1].options, breakLine: true };
      const lines = o.wrap === false ? 1 : estLines(runs, o.w - 0.02);
      if (o.wrap === false && estWidth(runs) > o.w + 0.02) warn(`한 줄 폭 넘침: "${runs.map((r) => r.text).join("").slice(0, 28)}…" ${estWidth(runs).toFixed(2)} > ${o.w.toFixed(2)}in`);
      need += (lines * lhPt + gap) / 72;
      all.push(...runs);
    });
    if (need > o.h + 0.03) warn(`글 높이 넘침: "${all.map((r) => r.text).join("").slice(0, 28)}…" 필요 ${need.toFixed(2)} > ${o.h.toFixed(2)}in`);
    slide.addText(all, {
      x: o.x, y: o.y, w: o.w, h: o.h, margin: 0, valign: o.valign || "top", isTextBox: true, lang: "ko-KR",
      ...(o.wrap === false ? { wrap: false } : {}), ...(o.name ? { objectName: o.name } : {}),
    });
    return need;
  }

  // ── 상자·배지 ──
  function box(slide, o) {
    slide.addShape(o.radius === 0 ? SH_RECT : SH_ROUND, {
      x: o.x, y: o.y, w: o.w, h: o.h,
      fill: { color: o.fill || K.canvas, ...(o.transparency ? { transparency: o.transparency } : {}) },
      line: o.line === null ? { type: "none" } : { color: o.line || HEX.hairline, width: o.lineW || 0.75, ...(o.dash ? { dashType: o.dash } : {}) },
      ...(o.radius === 0 ? {} : { rectRadius: Math.min(o.radius || R.xl, o.h / 2, o.w / 2) }),
      ...(o.name ? { objectName: o.name } : {}),
    });
  }
  /** 알약 배지. 폭을 돌려준다. right 를 주면 오른쪽 끝에 맞춘다. */
  function badge(slide, label, o) {
    const size = o.size || 11.5;
    const h = o.h || px(28);
    const tone = TINT[o.tone || "red"];
    const run = [{ text: label, options: { fontSize: size, bold: true, color: o.color || tone.fg } }];
    const w = o.w || estWidth(run) + px(26);
    const x = o.right !== undefined ? o.right - w : o.x;
    slide.addText(run, {
      shape: SH_ROUND, rectRadius: h / 2, x, y: o.y, w, h,
      fill: { color: o.fill || tone.bg }, line: o.line ? { color: o.line, width: 0.75 } : { type: "none" },
      margin: 0, align: "center", valign: "middle", lang: "ko-KR",
    });
    return w;
  }

  // ── 머리말 ──
  function header(slide, o) {
    slide.addText(o.kicker, { placeholder: "kicker" });
    slide.addText(typeof o.title === "string" ? inlineTitle(o.title) : o.title, { placeholder: "title" });
    if (o.subtitle) slide.addText(inline(o.subtitle, { fontSize: 16.5, color: K.slate }, { codeBg: HEX.surfaceSoft }).map(stripSize), { placeholder: "subtitle" });
    if (o.checkpoint) badge(slide, `✓ 체크포인트 ${o.checkpoint}`, { right: M.R, y: px(47), h: px(30), size: 12, tone: "green" });
    const titleW = estWidth(inline(typeof o.title === "string" ? o.title : o.title.map((r) => r.text).join(""), { fontSize: 32, bold: true, color: K.ink }).map((r) => ({ ...r, options: { ...r.options, charSpacing: -0.8 } })));
    if (titleW > M.W) warn(`제목이 한 줄을 넘음: ${titleW.toFixed(2)}in`);
  }
  // 자리 표시자에 넣는 글은 크기·색을 레이아웃에서 물려받는다. 코드 조각만 폰트를 지정한다.
  const stripSize = (r) => {
    const { fontSize, color, bold, ...rest } = r.options;
    return { text: r.text, options: rest.fontFace === MONO ? rest : {} };
  };
  function inlineTitle(str) {
    return inline(str, { fontSize: 32, color: K.ink, bold: true }, { codeBg: null }).map((r) => {
      const { fontSize, color, bold, ...rest } = r.options;
      return { text: r.text, options: rest.fontFace === MONO ? { fontFace: MONO } : {} };
    });
  }

  // ── 콜아웃 ──
  /** 색 면 + 배지 + 글. stack: true 면 배지를 위에, 글을 아래에 둔다. */
  function callout(slide, o) {
    const tone = TINT[o.tone || "yellow"];
    const pad = o.pad || 0.2;
    box(slide, { x: o.x, y: o.y, w: o.w, h: o.h, fill: tone.bg, line: null, radius: R.lg });
    const pillH = px(28);
    const opt = { size: o.size || 15, color: HEX.headingInk, codeBg: HEX.canvas, gap: o.gap ?? 4, lh: o.lh };
    if (o.stack) {
      badge(slide, o.label, { x: o.x + pad, y: o.y + pad, tone: o.tone || "yellow", fill: HEX.canvas });
      txt(slide, o.body, { ...opt, x: o.x + pad, y: o.y + pad + pillH + 0.12, w: o.w - pad * 2, h: o.h - pad * 2 - pillH - 0.12 + 0.06 });
    } else {
      const bw = o.label ? badge(slide, o.label, { x: o.x + pad, y: o.y + (o.h - pillH) / 2, tone: o.tone || "yellow", fill: HEX.canvas }) : 0;
      const tx = o.x + pad + (bw ? bw + 0.16 : 0);
      txt(slide, o.body, { ...opt, x: tx, y: o.y + 0.06, w: o.x + o.w - pad - tx, h: o.h - 0.12, valign: "middle" });
    }
  }
  /** DESIGN.md callout-strip: 연한 빨강 면 + 왼쪽 크림슨 띠 + 굵은 한 줄. */
  function keyStrip(slide, o) {
    box(slide, { x: o.x, y: o.y, w: R.lg * 2 + px(4), h: o.h, fill: K.crimson, line: null, radius: R.lg });
    box(slide, { x: o.x + px(4), y: o.y, w: o.w - px(4), h: o.h, fill: TINT.red.bg, line: null, radius: R.lg });
    const pad = px(20);
    const pillH = px(28);
    const bw = o.label ? badge(slide, o.label, { x: o.x + pad, y: o.y + (o.h - pillH) / 2, tone: "red", fill: HEX.canvas }) : 0;
    const tx = o.x + pad + (bw ? bw + px(14) : 0);
    txt(slide, o.body, { x: tx, y: o.y + 0.04, w: o.x + o.w - pad - tx, h: o.h - 0.08, size: o.size || 15, bold: true, color: K.ink, boldColor: K.crimson, codeBg: HEX.canvas, valign: "middle", lh: o.lh || 1.4 });
  }

  // ── 배지 + 글 카드 ──
  /** 테두리 상자 위쪽에 배지, 그 아래 글. body 는 txt 와 같은 모양. */
  function card(slide, o) {
    box(slide, { x: o.x, y: o.y, w: o.w, h: o.h, fill: o.fill, line: o.line, radius: o.radius });
    const pad = o.pad ?? 0.25;
    let ty = o.y + pad;
    if (o.label) {
      badge(slide, o.label, { x: o.x + pad, y: ty, tone: o.tone || "blue", ...(o.badgeFill ? { fill: o.badgeFill } : {}) });
      ty += px(28) + (o.labelGap ?? 0.14);
    }
    txt(slide, o.body, {
      x: o.x + pad, y: ty, w: o.w - pad * 2, h: o.y + o.h - pad - ty + 0.04,
      size: o.size || 15, lh: o.lh || 1.45, gap: o.gap ?? 4, valign: o.valign || "top",
      codeBg: o.codeBg, color: o.color, boldColor: o.boldColor, emColor: o.emColor, codeColor: o.codeColor, align: o.align,
    });
  }

  // ── 번호 단계 카드 ──
  function step(slide, o) {
    const tone = TINT[o.tone || "blue"];
    box(slide, { x: o.x, y: o.y, w: o.w, h: o.h, fill: o.fill || K.canvas });
    const bs = px(40);
    const pad = px(20);
    slide.addText([{ text: String(o.no), options: { fontSize: 15, bold: true, color: tone.fg } }], {
      shape: SH_ROUND, rectRadius: R.lg, x: o.x + pad, y: o.y + (o.h - bs) / 2, w: bs, h: bs,
      fill: { color: tone.bg }, line: { type: "none" }, margin: 0, align: "center", valign: "middle",
    });
    const tx = o.x + pad + bs + px(16);
    // main 을 배열로 주면 줄을 그 자리에서 나눈다 (코드 조각이나 메뉴 이름 한가운데서 줄이 바뀌지 않게).
    const paras = (Array.isArray(o.main) ? o.main : [o.main]).map((t) => ({ t, size: o.size || 15 }));
    (Array.isArray(o.sub) ? o.sub : o.sub ? [o.sub] : []).forEach((t, i) => paras.push({ t, size: 13.5, color: K.slate, gap: i === 0 ? 3 : 0 }));
    txt(slide, paras, { x: tx, y: o.y + 0.05, w: o.x + o.w - pad - tx, h: o.h - 0.1, valign: "middle", lh: 1.45 });
  }

  // ── 코드 카드 (DESIGN.md code-editor-card) ──
  function code(slide, o) {
    if (o.light) return lightCode(slide, o);
    const size = o.size || 13.5;
    const lh = o.lh || 1.5; // 줄 간격 배수. 긴 전체 코드를 한 장에 넣을 때만 줄인다.
    const lhPt = size * lh;
    const barH = px(40);
    const padX = px(18);
    const padT = px(14);
    const numW = o.numbers === false ? 0 : 0.3;
    const gapN = o.numbers === false ? 0 : 0.17;
    // 본문 면(전체) → 탭 바(위쪽만) → 탭 바 아래 둥근 모서리를 덮는 띠. 테두리가 있으면 그 안쪽에 그린다.
    const inb = o.border ? 0.012 : 0;
    box(slide, { x: o.x, y: o.y, w: o.w, h: o.h, fill: HEX.codeBg, line: o.border ? HEX.darkRing : null, radius: R.xl });
    box(slide, { x: o.x + inb, y: o.y + inb, w: o.w - inb * 2, h: barH + R.xl - inb, fill: HEX.codeBar, line: null, radius: R.xl - inb });
    box(slide, { x: o.x + inb, y: o.y + barH, w: o.w - inb * 2, h: R.xl + 0.02, fill: HEX.codeBg, line: null, radius: 0 });
    // 창 단추 + 파일 탭
    ["FF5F57", "FEBC2E", "28C840"].forEach((c, i) => {
      slide.addShape(SH_OVAL, { x: o.x + padX + i * px(17), y: o.y + (barH - px(10)) / 2, w: px(10), h: px(10), fill: { color: HEX.darkRing }, line: { type: "none" } });
    });
    txt(slide, [{ t: [{ text: o.file || "app.py", options: { fontSize: 11.5, fontFace: MONO, color: HEX.onDarkMuted } }] }], { x: o.x + padX + px(64), y: o.y, w: o.w - padX * 2 - px(64), h: barH, valign: "middle", wrap: false });
    if (o.right) txt(slide, [{ t: [{ text: o.right, options: { fontSize: 11.5, color: HEX.onDarkMuted } }], align: "right" }], { x: o.x + o.w / 2, y: o.y, w: o.w / 2 - padX, h: barH, valign: "middle", align: "right" });
    const top = o.y + barH + padT;
    const lineIn = lhPt / 72;
    // 강조 줄
    (o.focus || []).forEach((n) => {
      const y = top + (n - 1) * lineIn;
      slide.addShape(SH_RECT, { x: o.x, y, w: o.w, h: lineIn, fill: { color: HEX.synFocus, transparency: 88 }, line: { type: "none" } });
      slide.addShape(SH_RECT, { x: o.x, y, w: px(3), h: lineIn, fill: { color: HEX.synFocus }, line: { type: "none" } });
    });
    const need = o.lines.length * lineIn + padT + barH + px(12);
    if (need > o.h + 0.02) warn(`코드 카드 높이 부족: 필요 ${need.toFixed(2)} > ${o.h.toFixed(2)}in`);
    if (numW) {
      // start: 첫 줄 번호(파일 중간을 보여 줄 때). nums: 줄마다 붙일 번호를 직접 준다("⋮"·"" 가능).
      const label = (i) => (o.nums ? String(o.nums[i] ?? "") : String((o.start || 1) + i)) || " ";
      const nums = o.lines.map((_, i) => ({ t: [{ text: label(i), options: { fontSize: size, fontFace: MONO, color: HEX.steel } }], align: "right" }));
      txt(slide, nums, { x: o.x + padX, y: top, w: numW, h: o.lines.length * lineIn, lh, wrap: false });
    }
    const cx = o.x + padX + numW + gapN;
    // 독스트링("""…""") 안쪽 줄은 문자열 색으로 칠한다. 주석 뒤의 """ 는 세지 않는다.
    let inDoc = false;
    const colored = o.lines.map((ln) => {
      if (o.plain) return [{ text: ln || " ", color: HEX.onDark }];
      const q = ln.indexOf('"""');
      const h = ln.indexOf("#");
      const opens = q >= 0 && (h < 0 || q < h) && (ln.split('"""').length - 1) % 2 === 1;
      if (inDoc || opens) {
        const wasIn = inDoc;
        if (opens) inDoc = !inDoc;
        if (wasIn || opens) return [{ text: ln || " ", color: HEX.synStr }];
      }
      return pyTokens(ln);
    });
    const paras = colored.map((toks) => ({ t: toks.map((t) => ({ text: t.text, options: { fontSize: size, fontFace: MONO, color: t.color } })) }));
    txt(slide, paras, { x: cx, y: top, w: o.x + o.w - padX - cx, h: o.lines.length * lineIn, lh, wrap: false, name: o.name });
  }

  // ── 터미널 카드 (DESIGN.md terminal-card) ──
  function terminal(slide, o) {
    if (o.light) return lightTerminal(slide, o);
    const size = o.size || 15;
    box(slide, { x: o.x, y: o.y, w: o.w, h: o.h, fill: HEX.darkCanvas, line: HEX.darkRing, radius: R.xl });
    const padX = px(22);
    const labelH = 0.3;
    const top = o.y + px(12);
    if (o.label) txt(slide, [{ t: [{ text: o.label, options: { fontSize: 11.5, bold: true, color: HEX.onDarkMuted } }] }], { x: o.x + padX, y: top, w: o.w * 0.6, h: labelH, valign: "middle" });
    if (o.makes) {
      txt(slide, [{ t: [{ text: `${o.makesLabel || "생기는 것"}  `, options: { fontSize: 11.5, color: HEX.onDarkMuted } }, { text: o.makes, options: { fontSize: 11.5, bold: true, color: HEX.synLit } }], align: "right" }], { x: o.x + o.w * 0.45, y: top, w: o.w * 0.55 - padX, h: labelH, valign: "middle", align: "right" });
    }
    const cy = o.label || o.makes ? top + labelH : o.y;
    const ch = o.y + o.h - cy - (o.label || o.makes ? px(10) : 0);
    // prompt: 명령 앞에 회색으로 붙는 프롬프트(예: "> "). out: 명령 아래 회색 출력 줄(2026-12-19, 2-03·2-04에서 실제 터미널처럼 보이게).
    const pre = o.prompt ? [{ text: o.prompt, options: { fontSize: size, fontFace: MONO, color: HEX.onDarkMuted } }] : [];
    const paras = o.cmds.map((c) => ({ t: [...pre, { text: c, options: { fontSize: size, fontFace: MONO, color: HEX.synCli } }] }));
    (o.out || []).forEach((line, i) => paras.push({ t: [{ text: line, options: { fontSize: o.outSize || size * 0.8, fontFace: MONO, color: HEX.onDarkMuted } }], gap: i === 0 ? 4 : 0 }));
    txt(slide, paras, { x: o.x + padX, y: cy, w: o.w - padX * 2, h: ch, valign: "middle", lh: 1.5, wrap: false, name: o.name });
  }
  /**
   * 밝은 터미널(2026-12-19 사용자 결정, 시안 E): 덱 바탕과 같은 흰 창 + 옅은 머리 띠(색 점 세 개와 창 이름, 기본 '터미널'. 2026-12-19 사용자 요청으로 PowerShell로 특정하지 않음).
   * 프롬프트는 옅은 회색, 명령은 잉크색(#171614) 굵게, 출력은 회색. (2026-12-19 사용자 결정: 빨강은 터미널에서 오류로 읽혀 잉크색으로. 시안 12가지 중 2번) label·makes는 쓰지 않는다.
   */
  /** 밝은 창 틀: 흰 창 + 옅은 머리 띠(색 점 세 개와 창 이름). 밝은 터미널과 밝은 코드 창이 같이 쓴다. */
  function lightChrome(slide, o, title) {
    const barH = px(40);
    const padX = px(22);
    const inb = 0.012;
    box(slide, { x: o.x, y: o.y, w: o.w, h: o.h, fill: HEX.canvas, line: HEX.borderStrong, radius: R.xl });
    box(slide, { x: o.x + inb, y: o.y + inb, w: o.w - inb * 2, h: barH + R.xl - inb, fill: HEX.appChrome, line: null, radius: R.xl - inb });
    box(slide, { x: o.x + inb, y: o.y + barH, w: o.w - inb * 2, h: R.xl + 0.02, fill: HEX.canvas, line: null, radius: 0 });
    ["FF5F57", "FEBC2E", "28C840"].forEach((c, i) => {
      slide.addShape(SH_OVAL, { x: o.x + padX + i * px(17), y: o.y + (barH - px(10)) / 2, w: px(10), h: px(10), fill: { color: c }, line: { type: "none" } });
    });
    if (o.tab) {
      const tabR = lightTab(slide, o, title, barH);
      return { barH, padX, tabR };
    }
    // 창 이름: 2026-12-19 사용자 요청으로 Pretendard. 줄 간격을 1.0으로 해야 글자가 색 점과 같은 높이에 온다(1.5면 남는 행간이 글자 위에 붙어 아래로 처짐).
    txt(slide, [{ t: [{ text: title, options: { fontSize: 11.5, fontFace: SANS, color: HEX.slate } }] }], { x: o.x + padX + px(64), y: o.y, w: o.w - padX * 2 - px(64), h: barH, valign: "middle", wrap: false, lh: 1.0 });
    return { barH, padX };
  }
  /**
   * 머리 띠 안 활성 탭(2026-12-20 사용자 결정, 2-05 탭 시안 C): 흰 탭이 본문과 이어지고, 위쪽에 색 선, 왼쪽에 아이콘.
   * o.tab: "py"(파란 py 아이콘, 파일 이름 + ✕, o.saved === false면 ●) 또는 "term"(검은 >_ 아이콘, 창 이름 굵게).
   */
  function lightTab(slide, o, title, barH) {
    // o.tab: "py" | "env"(설정 파일, 회색 env 아이콘) | "json"(노란 {} 아이콘, 2026-12-20 4-02 결과 상자) | "term". 2026-12-20 구간 4~8 코드 화면을 밝게 바꾸며 env를 더하고 탭 너비를 이름 길이에 맞춤.
    const term = o.tab === "term", env = o.tab === "env", json = o.tab === "json";
    const color = term ? HEX.ink : env ? HEX.slate : json ? "C98A00" : "3776AB";
    const icon = term ? ">_" : env ? "env" : json ? "{}" : "py";
    const tx = o.x + px(80), ty = o.y + px(7), th = barH - px(7);
    const iw = term ? 0.34 : env ? 0.36 : 0.3, ih = 0.24, iy = ty + (th - ih) / 2 + px(1);
    const nameW = term ? 0.9 : estWidth([{ text: `${title}  ✕`, options: { fontSize: 13, fontFace: MONO } }]) + 0.08;
    const tw = Math.min(o.w - px(80) - 0.1, Math.max(term ? 1.6 : 2.0, 0.14 + iw + 0.12 + nameW + 0.12));
    box(slide, { x: tx, y: ty, w: tw, h: th + 0.02, fill: HEX.canvas, line: null, radius: 0 });
    slide.addShape(SH_RECT, { x: tx, y: ty, w: tw, h: px(3), fill: { color }, line: { type: "none" } });
    box(slide, { x: tx + 0.14, y: iy, w: iw, h: ih, fill: color, line: null, radius: R.xs });
    txt(slide, [{ t: [{ text: icon, options: { fontSize: 9.5, fontFace: MONO, color: HEX.canvas, bold: true } }], align: "center" }], { x: tx + 0.14, y: iy, w: iw, h: ih, valign: "middle", align: "center", wrap: false, lh: 1.0 });
    const name = !term
      ? [{ text: title, options: { fontSize: 13, fontFace: MONO, color: HEX.ink } }, o.saved === false ? { text: "  ●", options: { fontSize: 14, color: HEX.ink, bold: true } } : { text: "  ✕", options: { fontSize: 12, fontFace: MONO, color: HEX.steel } }]
      : [{ text: title, options: { fontSize: 13, fontFace: SANS, color: HEX.ink, bold: true } }];
    const nx = tx + 0.14 + iw + 0.12;
    txt(slide, [{ t: name }], { x: nx, y: ty + px(2), w: tx + tw - nx - 0.05, h: th, valign: "middle", wrap: false, lh: 1.0 });
    return tx + tw;
  }
  /** 밝은 코드 창(2026-12-20 사용자 요청, 2-05에만 시험 적용): 밝은 터미널과 같은 틀, 코드는 위에서 한 줄쯤 띄우고 시작. 줄 번호·강조 줄은 쓰지 않는다. */
  function lightCode(slide, o) {
    const size = o.size || 15;
    const lh = o.lh || 1.5;
    // 탭 기본값(2026-12-20 구간 4~8): .env 꼴이면 env, 나머지는 py. tab: false면 탭 없이 이름만.
    const file = o.file || "app.py";
    if (o.tab === undefined) o = { ...o, tab: /^\.env/.test(file) ? "env" : "py" };
    if (o.tab === false) o = { ...o, tab: undefined };
    const { barH, tabR } = lightChrome(slide, o, file);
    const padX = px(18); // 글자 여백은 어두운 상자와 같게(창 단추 여백 px(22)보다 좁게)
    if (o.right) txt(slide, [{ t: [{ text: o.right, options: { fontSize: 11.5, fontFace: SANS, color: HEX.slate } }], align: "right" }], { x: Math.max(tabR || o.x + o.w / 2, o.x + o.w / 2), y: o.y, w: o.x + o.w - padX - Math.max(tabR || o.x + o.w / 2, o.x + o.w / 2), h: barH, valign: "middle", align: "right", wrap: false, lh: 1.0 });
    const lineIn = (size * lh) / 72;
    const cy = o.y + barH + Math.min((size * 1.5 / 72) * 0.6, px(16));
    const need = cy - o.y + o.lines.length * lineIn + px(10);
    if (need > o.h + 0.02) warn(`코드 카드 높이 부족: 필요 ${need.toFixed(2)} > ${o.h.toFixed(2)}in`);
    // 강조 줄(2026-12-20 구간 3 B안): 글자 밑에 연한 노란 띠 + 왼쪽 진한 막대. 그림으로 맞춘 위치라 0.03in 내림.
    // 줄 간격이 1.5보다 넓으면 글자가 줄 아래쪽으로 처지므로 띠도 그만큼 내린다(2026-12-21 4-04).
    const drop = 0.03 + ((Math.max(lh - 1.5, 0) * size) / 72) * 0.42;
    (o.focus || []).forEach((n) => {
      const y = cy + (n - 1) * lineIn + drop;
      slide.addShape(SH_RECT, { x: o.x + 0.012, y, w: o.w - 0.024, h: lineIn, fill: { color: "F5C400", transparency: 82 }, line: { type: "none" } });
      slide.addShape(SH_RECT, { x: o.x + 0.012, y, w: px(3), h: lineIn, fill: { color: "E0A800" }, line: { type: "none" } });
    });
    // 줄 번호(2026-12-20 사용자: 어두운 코드 상자에 있던 줄 번호가 밝은 편집기에서 없어짐). numbers: false면 그리지 않는다. start·nums는 어두운 상자와 같다.
    const label = (i) => (o.nums ? String(o.nums[i] ?? "") : String((o.start || 1) + i)) || " ";
    const numW = o.numbers === false ? 0 : Math.max(...o.lines.map((_, i) => estWidth([{ text: label(i), options: { fontSize: size, fontFace: MONO } }]))) + 0.06;
    const gapN = numW ? size / 72 * 0.9 : 0;
    if (numW) {
      const nums = o.lines.map((_, i) => ({ t: [{ text: label(i), options: { fontSize: size, fontFace: MONO, color: HEX.steel } }], align: "right" }));
      txt(slide, nums, { x: o.x + padX, y: cy, w: numW, h: o.lines.length * lineIn, valign: "top", lh, wrap: false });
    }
    // 색: plain이면 잉크색 한 가지, 독스트링("""…""") 안쪽 줄은 문자열 색(어두운 상자와 같은 규칙).
    let inDoc = false;
    const colored = o.lines.map((ln) => {
      if (o.plain) return [{ text: ln || " ", color: LIGHT_SYN.text }];
      const q = ln.indexOf('"""');
      const h = ln.indexOf("#");
      const opens = q >= 0 && (h < 0 || q < h) && (ln.split('"""').length - 1) % 2 === 1;
      if (inDoc || opens) {
        const wasIn = inDoc;
        if (opens) inDoc = !inDoc;
        if (wasIn || opens) return [{ text: ln || " ", color: LIGHT_SYN.str }];
      }
      return pyTokens(ln, true);
    });
    const paras = colored.map((toks) => ({ t: toks.map((t) => ({ text: t.text, options: { fontSize: size, fontFace: MONO, color: t.color } })) }));
    const tx = o.x + padX + numW + gapN;
    txt(slide, paras, { x: tx, y: cy, w: o.x + o.w - padX - tx, h: o.lines.length * lineIn, valign: "top", lh, wrap: false, name: o.name });
  }
  function lightTerminal(slide, o) {
    const size = o.size || 15;
    const { barH, padX } = lightChrome(slide, o, o.title || "터미널");
    const pre = o.prompt ? [{ text: o.prompt, options: { fontSize: size, fontFace: MONO, color: HEX.stone } }] : [];
    const paras = o.cmds.map((c) => ({ t: [...pre, { text: c, options: { fontSize: size, fontFace: MONO, bold: true, color: o.cmdColor || HEX.ink } }] }));
    (o.out || []).forEach((line, i) => paras.push({ t: [{ text: line, options: { fontSize: o.outSize || size * 0.8, fontFace: MONO, color: HEX.slate } }], gap: i === 0 ? 4 : 0 }));
    // fromTop: 가운데가 아니라 위에서 한 줄쯤(명령 글자 크기 기준) 띄우고 시작한다(실제 터미널처럼). 2026-12-19 사용자 요청으로 2-03·2-04에서 씀.
    const lineIn = (size * 1.5) / 72;
    const cy = o.y + barH + (o.fromTop ? lineIn * 0.6 : 0);
    txt(slide, paras, { x: o.x + padX, y: cy, w: o.w - padX * 2, h: o.y + o.h - cy - px(10), valign: o.fromTop ? "top" : "middle", lh: 1.5, wrap: false, name: o.name });
  }

  // ── 도해 자리 표시 ──
  const KINDS = {
    motion: { label: "모션 도해", tone: "violet" },
    video: { label: "녹화 영상", tone: "blue" },
    static: { label: "정적 도해", tone: "green" },
    capture: { label: "화면 캡처", tone: "orange" },
    image: { label: "이미지", tone: "red" },
  };
  /** 점선 상자 하나에 종류·ID·제목·(모션 이름)·설명을 적는다. 도해가 준비되면 이 상자를 지우고 그 자리에 넣는다. */
  function placeholder(slide, o) {
    const kind = KINDS[o.kind];
    const tone = TINT[kind.tone];
    const small = o.h < 1.35;
    const runs = [];
    const para = (t, opts, gap) => {
      const rs = inline(t, opts, { codeBg: null, codeColor: opts.color, boldColor: opts.color });
      rs.forEach((r) => { r.options = { ...r.options, align: "center" }; });
      rs[0].options = { ...rs[0].options, lineSpacing: opts.fontSize * 1.4, ...(gap ? { paraSpaceBefore: gap } : {}) };
      rs[rs.length - 1].options = { ...rs[rs.length - 1].options, breakLine: true };
      runs.push(...rs);
      return rs;
    };
    const padX = 0.3;
    let need = 0;
    const add = (t, opts, gap = 0) => { const rs = para(t, opts, gap); need += (estLines(rs, o.w - padX * 2) * opts.fontSize * 1.4 + gap) / 72; };
    add(`자리 표시 · ${kind.label}${o.id ? ` ${o.id}` : ""}`, { fontSize: 11.5, bold: true, color: tone.fg });
    add(o.title, { fontSize: small ? 15 : 18, bold: true, color: HEX.headingInk }, small ? 2 : 6);
    if (o.name) add(o.name, { fontSize: 12, color: tone.fg }, 2);
    (Array.isArray(o.desc) ? o.desc : o.desc ? [o.desc] : []).forEach((t, i) => add(t, { fontSize: 13.5, color: K.slate }, i > 0 ? 0 : small ? 1 : 6));
    if (o.note) add(o.note, { fontSize: 11.5, color: HEX.steel }, 6);
    delete runs[runs.length - 1].options.breakLine;
    if (need > o.h - 0.2) warn(`자리 표시 글이 상자보다 큼: ${o.id || o.title} 필요 ${need.toFixed(2)} > ${(o.h - 0.2).toFixed(2)}in`);
    slide.addText(runs, {
      shape: SH_ROUND, rectRadius: Math.min(R.xl, o.h / 2), x: o.x, y: o.y, w: o.w, h: o.h,
      fill: { color: K.surface }, line: { color: HEX.stone, width: 1.25, dashType: "dash" },
      margin: inset(8, padX * 72, 8, padX * 72), align: "center", valign: "middle", lang: "ko-KR",
      objectName: `자리 표시 · ${kind.label}${o.id ? ` ${o.id}` : ""}`,
    });
  }

  // ── 슬라이드 만들기 ──
  const made = []; // [슬라이드, 번호]. 노트는 save에서 넣는다(먼저 넣으면 도형 번호가 하나씩 밀린다).
  function slide(id, layout, section) {
    current = id;
    const s = pres.addSlide({ masterName: layout, sectionTitle: section });
    made.push([s, id]);
    return s;
  }

  /**
   * 구간 오프너. section 은 "4 에코봇 (10분)"이나 "부록 A 이름 (…)" 꼴의 구간 제목 그대로 준다.
   * 슬라이드 번호(4-01)는 붙이지 않는다. 색은 구간 번호(n)로 6색을 돈다.
   */
  function opener(section, n, o = {}) {
    const m = section.match(/^(\d|부록 [A-Z])\s+(.*?)\s*\(([^()]+)\)\s*$/);
    const num = m ? m[1] : String(n);
    const title = o.title || (m ? m[2] : section);
    // 2026-12-10 사용자 요청: 오프너 화면에는 구간 시간(예: 20분)을 쓰지 않는다. 시간은 노트(notes.js)에만 적는다.
    const sub = o.sub ?? "";
    current = `구간 ${num} 오프너`;
    const s = pres.addSlide({ masterName: `OPENER${((n - 1) % SEC_COLORS.length) + 1}`, sectionTitle: section });
    s.addText(num, {
      x: PANEL.x + PANEL.padX, y: PANEL.y + PANEL.padY - 0.05, w: 4, h: 1.15,
      fontFace: SANS, fontSize: 64.5, bold: true, color: HEX.canvas, transparency: 44, charSpacing: -1.5, margin: 0, valign: "top",
    });
    s.addText(title, { placeholder: "title" });
    if (sub) s.addText(sub, { placeholder: "subtitle" });
    const tw = PANEL.w - PANEL.padX * 2;
    if (estLines([{ text: title, options: { fontSize: 38, bold: true } }], tw) > 2) warn(`오프너 제목이 두 줄을 넘음: ${title}`);
    made.push([s, current]);
    return s;
  }

  /** 파일을 쓰고, 테마 색과 한글 폰트를 맞춘다. */
  async function save(outPath) {
    if (noteText) made.forEach(([s, id]) => s.addNotes(noteText(id)));
    await pres.writeFile({ fileName: outPath });
    const zip = await JSZip.loadAsync(fs.readFileSync(outPath));
    const themePath = "ppt/theme/theme1.xml";
    let theme = await zip.file(themePath).async("string");
    const slots = ["dk1", "lt1", "dk2", "lt2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6", "hlink", "folHlink"];
    const scheme = `<a:clrScheme name="${THEME.name}">` + slots.map((k) => `<a:${k}><a:srgbClr val="${THEME.colors[k]}"/></a:${k}>`).join("") + "</a:clrScheme>";
    theme = theme
      .replace(/<a:clrScheme\b[\s\S]*?<\/a:clrScheme>/, () => scheme)
      .replace(/(<a:(?:theme|fontScheme)\b[^>]*?\bname=")[^"]*"/g, (_, head) => `${head}${THEME.name}"`)
      // 한글은 동아시아(ea) 폰트 칸을 따른다. 비워 두면 맑은 고딕으로 바뀐다.
      .replace(/<a:ea typeface=""\/>/g, `<a:ea typeface="${SANS}"/>`)
      .replace(/<a:font script="Hang" typeface="[^"]*"\/>/g, `<a:font script="Hang" typeface="${SANS}"/>`);
    if (!theme.includes(scheme)) throw new Error("테마 색을 바꾸지 못했습니다.");
    zip.file(themePath, theme);
    for (const name of Object.keys(zip.files)) {
      if (!/^ppt\/(slides|slideLayouts|slideMasters)\/[^/]+\.xml$/.test(name)) continue;
      let xml = await zip.file(name).async("string");
      // 코드 폰트에는 한글이 없다. 코드 안의 한글은 본문 폰트로 그린다.
      xml = xml.replace(new RegExp(`<a:ea typeface="${MONO}"`, "g"), `<a:ea typeface="${SANS}"`);
      // 코드 폰트가 없는 컴퓨터에서도 고정폭 폰트로 바뀌도록 고정폭(49) 표시를 단다.
      xml = xml.replace(new RegExp(`(<a:(?:latin|cs) typeface="${MONO}" pitchFamily=")\\d+"`, "g"), (_, head) => `${head}49"`);
      // pptxgenjs 는 조각마다 <a:pPr> 를 쓴다. 규격은 문단 맨 앞 하나만 허용하므로 나머지는 지운다.
      xml = xml.replace(/<a:p>([\s\S]*?)<\/a:p>/g, (whole, inner) => {
        const firstRun = inner.search(/<a:(?:r|br|fld)\b/);
        let kept = false;
        const body = inner.replace(/<a:pPr\b[^>]*?(?:\/>|>[\s\S]*?<\/a:pPr>)/g, (m, at) => {
          if (!kept && (firstRun < 0 || at < firstRun)) { kept = true; return m; }
          return "";
        });
        return `<a:p>${body}</a:p>`;
      });
      // 한글로 시작하는 코드 줄은 들여쓰기 공백까지 본문 폰트의 좁은 폭으로 그려진다. 공백만 떼어 고정폭으로 둔다.
      // Courier New 는 공백 폭이 코드 폰트와 같고(0.6em) 윈도우·맥에 모두 있어, 코드 폰트가 없는 컴퓨터에서도 어긋나지 않는다.
      xml = xml.replace(/<a:r>(<a:rPr\b(?:(?!<\/a:rPr>)[\s\S])*<\/a:rPr>)<a:t>( +)([가-힣][^<]*)?<\/a:t><\/a:r>/g, (whole, rPr, pad, rest) => {
        if (!rPr.includes(`<a:latin typeface="${MONO}"`)) return whole;
        const mono = rPr.replace(`<a:ea typeface="${SANS}"`, '<a:ea typeface="Courier New"').replace('lang="ko-KR" altLang="en-US"', 'lang="en-US" altLang="ko-KR"');
        return `<a:r>${mono}<a:t>${pad}</a:t></a:r>` + (rest ? `<a:r>${rPr}<a:t>${rest}</a:t></a:r>` : "");
      });
      const bad = xml.match(/<a:srgbClr val="(?![0-9A-Fa-f]{6}")[^"]*"/);
      if (bad) throw new Error(`${name}: 색 값이 16진수 여섯 자리가 아닙니다 → ${bad[0]}`);
      zip.file(name, withVideo(xml, name));
    }
    // 폴더 항목 없이 파일만 다시 묶는다 (폴더 항목이 있으면 클라우드에서 열리지 않는 일이 있다).
    const out = new JSZip();
    for (const [name, entry] of Object.entries(zip.files)) {
      if (!entry.dir) out.file(name, await entry.async("nodebuffer"), { createFolders: false });
    }
    fs.writeFileSync(outPath, await out.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
    // 검증용으로 구간(섹션)별 파일도 만든다: ../deck/sections/<덱 이름>/ (split_sections.py, python-pptx 필요).
    try {
      const log = execFileSync("python3", [path.join(__dirname, "split_sections.py"), outPath], { encoding: "utf8" });
      process.stdout.write(log);
    } catch (e) {
      warnings.push(`구간별 파일을 만들지 못함: ${String(e.stderr || e.message).trim().split("\n").pop()}`);
    }
    return warnings;
  }

  /**
   * 영상(mp4)을 슬라이드에 넣는다(2026-12-21, 3-04). 서 있는 그림(cover, png)은 영상 첫 장면이라 재생이 그대로 이어진다.
   * 재생: 발표 중 다음(클릭·화살표)을 누르면 시작한다. 재생 중 영상을 누르면 멈춤/이어서. 재생 순서와 대체 텍스트는 save에서 넣는다.
   * o: { file, cover, x, y, w, h, name, alt, sec(영상 길이, 초) }
   */
  function video(slide, o) {
    slide.addMedia({ type: "video", path: o.file, cover: `data:image/png;base64,${fs.readFileSync(o.cover).toString("base64")}`, x: o.x, y: o.y, w: o.w, h: o.h, objectName: o.name });
    videos.set(o.name, { alt: o.alt, ms: Math.round(o.sec * 1000) });
  }
  const videos = new Map();
  /** 영상이 있는 슬라이드 XML에 대체 텍스트와 재생 순서(PowerPoint의 '클릭 시퀀스')를 넣는다. 슬라이드 하나에 영상 하나만. */
  function withVideo(xml, name) {
    const m = xml.match(/<p:cNvPr id="(\d+)" name="([^"]*)"(?=><a:hlinkClick r:id="" action="ppaction:\/\/media"\/>)/);
    if (!m) return xml;
    const v = videos.get(m[2]);
    const ids = [...xml.matchAll(/<p:cNvPr id="(\d+)"/g)].map((x) => Number(x[1]));
    const id = ids.filter((n) => n === Number(m[1])).length > 1 ? Math.max(...ids) + 1 : Number(m[1]);
    const tgt = `<p:tgtEl><p:spTgt spid="${id}"/></p:tgtEl>`;
    const now = '<p:stCondLst><p:cond delay="0"/></p:stCondLst>';
    const wrap = (n, outer, effect) => `<p:par><p:cTn id="${n}" fill="hold"><p:stCondLst><p:cond delay="${outer}"/></p:stCondLst><p:childTnLst><p:par><p:cTn id="${n + 1}" fill="hold">${now}<p:childTnLst>${effect}</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>`;
    const cmd = (n, preset, call, ms) => `<p:par><p:cTn id="${n}" presetID="${preset}" presetClass="mediacall" presetSubtype="0" fill="hold" nodeType="clickEffect">${now}<p:childTnLst><p:cmd type="call" cmd="${call}"><p:cBhvr><p:cTn id="${n + 1}" dur="${ms}" fill="hold"/>${tgt}</p:cBhvr></p:cmd></p:childTnLst></p:cTn></p:par>`;
    const sld = (evt) => `<p:cond evt="${evt}" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond>`;
    const onClick = `<p:cond evt="onClick" delay="0">${tgt}</p:cond>`;
    const timing =
      '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>' +
      `<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>${wrap(3, "indefinite", cmd(5, 1, "playFrom(0.0)", v.ms))}</p:childTnLst></p:cTn><p:prevCondLst>${sld("onPrev")}</p:prevCondLst><p:nextCondLst>${sld("onNext")}</p:nextCondLst></p:seq>` +
      `<p:video><p:cMediaNode vol="80000"><p:cTn id="7" fill="hold" display="0"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst></p:cTn>${tgt}</p:cMediaNode></p:video>` +
      `<p:seq concurrent="1" nextAc="seek"><p:cTn id="8" restart="whenNotActive" fill="hold" evtFilter="cancelBubble" nodeType="interactiveSeq"><p:stCondLst>${onClick}</p:stCondLst><p:endSync evt="end" delay="0"><p:rtn val="all"/></p:endSync><p:childTnLst>${wrap(9, "0", cmd(11, 2, "togglePause", 1))}</p:childTnLst></p:cTn><p:nextCondLst>${onClick}</p:nextCondLst></p:seq>` +
      "</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>";
    if (!v || !/<\/p:clrMapOvr>\s*<\/p:sld>\s*$/.test(xml)) throw new Error(`${name}: 영상 재생 순서를 넣지 못했습니다.`);
    return xml
      .replace(m[0], () => `<p:cNvPr id="${id}" name="${m[2]}" descr="${v.alt.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")}"`)
      .replace(/<\/p:sld>\s*$/, () => `${timing}</p:sld>`);
  }

  return { pres, K, HEX, TINT, M, R, px, SW, SH, PANEL, COVER, asset, MONO, inline, txt, box, badge, card, header, callout, keyStrip, step, code, terminal, placeholder, video, slide, opener, save, warn, estWidth, estLines, inset, shapes: { round: SH_ROUND, rect: SH_RECT, oval: SH_OVAL } };
}

module.exports = { createDeck, relAlt, HEX, TINT, THEME, M, R, px, SW, SH, MONO, SANS };
