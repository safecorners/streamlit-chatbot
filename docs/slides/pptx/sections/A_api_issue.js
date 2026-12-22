"use strict";
/** 부록 A 제미나이 API 발급 (A-01 ~ A-21) */
const path = require("path");
const fs = require("fs");
const { relAlt } = require("../lib");
const { T, B, H, G } = require("./area");
const { makeFigures } = require("./figures");

module.exports = (d, SEC) => {
  const { K, HEX, TINT, M, R, px } = d;

  // 화면 캡처(assets/captures/)를 테두리 상자 안에 넣는다. 그림은 자리 비율에 맞춰 잘라 찍었다
  // (비율은 A-01 ~ A-20 블록 위 주석 참고). 2026-12-10·11 플레이라이트로 찍음.
  const CAPTURES = path.join(__dirname, "..", "assets", "captures");
  function shot(s, file, { x, y, w, h }) {
    if (!fs.existsSync(path.join(CAPTURES, file))) {
      d.placeholder(s, { kind: "capture", x, y, w, h, title: file, desc: "캡처 파일이 아직 없습니다" });
      return;
    }
    d.box(s, { x, y, w, h, radius: R.sm });
    const pad = 0.04;
    s.addImage({ path: path.join(CAPTURES, file), altText: relAlt(path.join(CAPTURES, file)), x: x + pad, y: y + pad, w: w - pad * 2, h: h - pad * 2 });
  }

  // ═════════ A-01 ~ A-20 키 발급 · 사용량 및 결제 (단계마다 한 장) ═════════
  // 2026-12-11 사용자 요청: 옛 S2-10~S2-16(한 장에 단계 상자 3개 + 작은 캡처)을 단계마다 한 장으로 나눴다.
  // 위에 진행 줄(1·2·3단계, 지금 단계만 진하게), 아래에 그 단계의 캡처를 크게. 옛 S2-13 비율 제한은 뜻풀이 장 + 캡처 장 2장.
  // 아래 상자(처음이면·수업 당일 등)는 뜻이 맞는 단계로 옮겼다(사용자 승인). 7장 → 20장.
  const HP = 0.95; // 진행 줄 높이
  const CY = T + HP + 0.2; // 캡처 위
  const CH = B - CY; // 캡처 높이 (3.725in)
  const CW = 3.3; // 아래 상자 칸 폭 (상자가 있는 장만)
  // 캡처 그림 비율: 상자 없는 장 11.92 x 3.645in(3.27, CSS 1260x385), 상자 있는 장 8.37 x 3.645in(2.30, CSS 1000x436).

  /** 진행 줄: 단계 상자를 가로로 놓고 cur 번째(0부터)만 진하게. */
  function stepRow(s, steps, cur) {
    const gap = 0.14;
    const w = (M.W - gap * (steps.length - 1)) / steps.length;
    steps.forEach((st, i) => {
      const x = M.L + i * (w + gap);
      const on = i === cur;
      d.box(s, { x, y: T, w, h: HP, fill: on ? TINT.blue.bg : K.canvas, line: on ? TINT.blue.fg : undefined, lineW: on ? 1.75 : 0.75 });
      const bs = px(32);
      const pad = px(16);
      s.addText([{ text: String(i + 1), options: { fontSize: 13, bold: true, color: on ? TINT.blue.fg : K.stone } }], {
        shape: d.shapes.round, rectRadius: R.md, x: x + pad, y: T + (HP - bs) / 2, w: bs, h: bs,
        fill: { color: on ? K.canvas : K.appChrome }, line: { type: "none" }, margin: 0, align: "center", valign: "middle",
      });
      const tx = x + pad + bs + px(12);
      d.txt(s, [{ t: st.main, size: 14.5, color: on ? K.ink : K.stone }, { t: st.sub, size: 12, color: on ? K.slate : K.stone, gap: 2 }], {
        x: tx, y: T + 0.04, w: x + w - pad - tx, h: HP - 0.08, valign: "middle", lh: 1.35,
        ...(on ? {} : { boldColor: K.stone, codeColor: K.stone }),
      });
    });
  }

  /** 단계 한 장: 머리 + 진행 줄 + 큰 캡처(또는 자리 표시) + 오른쪽 상자(있으면). */
  function stepSlide(o) {
    const s = d.slide(o.id, "CONTENT", SEC);
    d.header(s, { kicker: o.kicker, title: o.title, subtitle: o.subtitle });
    stepRow(s, o.steps, o.cur);
    const w = o.callout ? M.W - CW - G : M.W;
    if (o.shot) shot(s, o.shot, { x: M.L, y: CY, w, h: CH });
    else d.placeholder(s, { kind: "capture", x: M.L, y: CY, w, h: CH, title: o.ph.title, desc: o.ph.desc });
    if (o.callout) d.callout(s, { ...o.callout, stack: true, x: M.L + w + G, y: CY, w: CW, h: CH, size: 15 });
  }

  // ── 키 발급 · 프로젝트 (옛 S2-10) ──
  {
    const g = {
      kicker: "키 발급 · 프로젝트", title: "프로젝트 만들기", subtitle: "키, 사용량, 결제는 모두 프로젝트 단위로 묶입니다.",
      steps: [
        { main: "왼쪽 메뉴 **[프로젝트]** 열기", sub: "`aistudio.google.com/projects`" },
        { main: "**[새 프로젝트 만들기]** 누르기", sub: "한 번에 10개까지 만들 수 있습니다" },
        { main: "프로젝트 이름 정하기", sub: "예: `streamlit-chatbot`" },
      ],
    };
    stepSlide({
      ...g, id: "A-01", cur: 0, shot: "A-01.png",
      callout: { tone: "blue", label: "처음이면", body: "서비스 약관에 동의하면 기본 프로젝트와 API 키가 저절로 만들어집니다." },
    });
    stepSlide({
      ...g, id: "A-02", cur: 1, shot: "A-02.png",
    });
    stepSlide({
      ...g, id: "A-03", cur: 2, shot: "A-03.png",
    });
  }

  // ── 키 발급 · API 키 (옛 S2-11) ──
  {
    const g = {
      kicker: "키 발급 · API 키", title: "API 키 발급 방법", subtitle: "앞에서 만든 프로젝트 안에 내 이름으로 된 키를 만듭니다.",
      steps: [
        { main: "왼쪽 메뉴 **[API 키]** 열기", sub: "`aistudio.google.com/apikey`" },
        { main: "**[API 키 만들기]** 누르기", sub: "안내 창에서 프로젝트를 고릅니다" },
        { main: "키 복사하기", sub: "구간 5에서 `.env`에 붙여 넣습니다" },
      ],
    };
    stepSlide({
      ...g, id: "A-04", cur: 0, shot: "A-04.png",
    });
    stepSlide({
      ...g, id: "A-05", cur: 1, shot: "A-05.png",
    });
    stepSlide({
      ...g, id: "A-06", cur: 2, shot: "A-06.png",
    });
  }

  // ── 사용량 및 결제 · 사용량 (옛 S2-12) ──
  {
    const g = {
      kicker: "사용량 및 결제 · 사용량", title: "사용량 확인", subtitle: "프로젝트가 요청을 얼마나 보냈는지 봅니다.",
      steps: [
        { main: "왼쪽 메뉴 **[사용량]** 열기", sub: "`aistudio.google.com/usage`" },
        { main: "볼 프로젝트 고르기", sub: "사용량은 프로젝트마다 따로 셉니다" },
        { main: "요청 수와 오류 살펴보기", sub: "`429`가 많으면 비율 제한에 걸린 것" },
      ],
    };
    stepSlide({
      ...g, id: "A-07", cur: 0, shot: "A-07.png",
    });
    stepSlide({
      ...g, id: "A-08", cur: 1, shot: "A-08.png",
    });
    stepSlide({
      ...g, id: "A-09", cur: 2, shot: "A-09.png",
      callout: { tone: "blue", label: "다음 장", body: "요청이 너무 몰리면 비율 제한에 걸려 `429` 오류가 납니다." },
    });
  }

  // ═════════ A-10 비율 제한 1/2: 뜻풀이 ═════════
  // 2026-12-11 사용자 요청으로 옛 S2-13을 뜻풀이 장과 캡처 장 2장으로 나눴다(순서는 내가 정함: 뜻 → 숫자).
  {
    const s = d.slide("A-10", "CONTENT", SEC);
    d.header(s, {
      kicker: "사용량 및 결제 · 비율 제한",
      title: "비율 제한",
      subtitle: "무료 등급은 요청 수 제한이 있어, 수업은 유료 키로 진행합니다.",
    });
    const gap = 0.18;
    const hb = (H - gap * 2) / 3;
    const defs = [
      { label: "RPM", tone: "blue", main: "분당 요청 수", sub: "무료는 15라 1분 안에 16번째 요청에서 `429` 오류" },
      { label: "TPM", tone: "violet", main: "분당 입력 토큰 수", sub: "긴 글을 많이 보내면 이 한도에 걸립니다" },
      { label: "RPD", tone: "green", main: "하루 요청 수", sub: "한국 시간 오후 5시(여름에는 4시)에 다시 채워집니다" },
    ];
    defs.forEach((df, i) => {
      const y = T + i * (hb + gap);
      d.box(s, { x: M.L, y, w: M.W, h: hb });
      const bw = d.badge(s, df.label, { x: M.L + 0.35, y: y + (hb - px(34)) / 2, tone: df.tone, size: 15, h: px(34) });
      const tx = M.L + 0.35 + Math.max(bw, 1.0) + 0.4;
      d.txt(s, [{ t: df.main, size: 22 }, { t: df.sub, size: 16, color: K.slate, gap: 4 }], { x: tx, y: y + 0.05, w: M.R - 0.35 - tx, h: hb - 0.1, valign: "middle", lh: 1.4 });
    });
  }

  // ═════════ A-11 비율 제한 2/2: 무료와 Tier 1 비교 ═════════
  {
    const s = d.slide("A-11", "CONTENT", SEC);
    d.header(s, {
      kicker: "사용량 및 결제 · 비율 제한",
      title: "비율 제한",
      subtitle: "무료 등급은 요청 수 제한이 있어, 수업은 유료 키로 진행합니다.",
    });
    const w = M.W - CW - G;
    const hs2 = (H - 0.14) / 2; // 그림 비율 8.37 x 1.71in(4.89, CSS 1240x254)
    shot(s, "A-11-free.png", { x: M.L, y: T, w, h: hs2 });
    shot(s, "A-11-paid.png", { x: M.L, y: T + hs2 + 0.14, w, h: hs2 });
    d.callout(s, {
      tone: "orange", label: "무료 키를 여럿이 쓰면", stack: true, x: M.L + w + G, y: T, w: CW, h: H, size: 15,
      body: "15명이 1분에 한 번씩만 보내도 한도가 찹니다. Tier 1은 분당 4,000번입니다.",
    });
  }

  // ── 사용량 및 결제 · 선불 전환 (옛 S2-14) ──
  {
    const g = {
      kicker: "사용량 및 결제 · 선불 전환", title: "후불제에서 선불제로 바꾸기", subtitle: "선불제는 미리 충전한 크레딧만큼만 씁니다.",
      steps: [
        { main: "왼쪽 메뉴 **[결제]** 열기", sub: "`aistudio.google.com/billing`" },
        { main: "**[선불 결제 설정]** 누르기", sub: "후불 결제 계정을 고르면 나타납니다" },
        { main: "크레딧을 사서 첫 잔액 채우기", sub: "최소 5달러 (다음 장)" },
      ],
    };
    stepSlide({
      ...g, id: "A-12", cur: 0, shot: "A-12.png",
    });
    stepSlide({
      ...g, id: "A-13", cur: 1, shot: "A-13.png",
      callout: { tone: "blue", label: "새 계정", body: "지금 결제를 처음 연결하면 선불제가 기본이라 이 과정이 필요 없습니다." },
    });
    stepSlide({
      ...g, id: "A-14", cur: 2, shot: "A-14.png",
    });
  }

  // ── 사용량 및 결제 · 선불 충전 (옛 S2-15) ──
  {
    const g = {
      kicker: "사용량 및 결제 · 선불 충전", title: "선불 크레딧 충전",
      // 2026-12-10 사용자 요청으로 부제를 자동 충전 끄기 문장으로 바꿈(중요한 내용).
      subtitle: "선불에 자동 충전을 끄면 미리 넣어 둔 금액이 확실한 상한이 됩니다.",
      steps: [
        { main: "**[크레딧 구매하기]** 누르기", sub: "최소 5달러부터 충전합니다" },
        { main: "금액과 결제 수단 고르고 결제", sub: "크레딧은 산 날부터 12개월 동안 씁니다" },
        { main: "자동 충전은 꺼 두기", sub: "'자동 충전: 사용 중지'인지 확인합니다" },
      ],
    };
    stepSlide({
      ...g, id: "A-15", cur: 0, shot: "A-15.png",
    });
    stepSlide({
      ...g, id: "A-16", cur: 1, shot: "A-16.png",
    });
    stepSlide({
      ...g, id: "A-17", cur: 2, shot: "A-17.png",
      callout: { tone: "orange", label: "잔액이 0이 되면", body: "API가 곧바로 멈추고 `402` 오류가 납니다. 다시 충전하면 풀립니다." },
    });
  }

  // ── 사용량 및 결제 · 지출 한도 (옛 S2-16) ──
  {
    const g = {
      kicker: "사용량 및 결제 · 지출 한도", title: "월 지출 한도 설정", subtitle: "프로젝트마다 한 달에 쓸 수 있는 금액의 상한을 정합니다.",
      steps: [
        { main: "왼쪽 메뉴 **[지출]** 열기", sub: "`aistudio.google.com/spend`" },
        { main: "**[지출 한도 수정]** 누르기", sub: "월 지출 한도 칸 오른쪽에 있습니다" },
        { main: "한도 금액을 적고 저장", sub: "한도는 프로젝트마다 걸립니다" },
      ],
    };
    stepSlide({
      ...g, id: "A-18", cur: 0, shot: "A-18.png",
    });
    stepSlide({
      ...g, id: "A-19", cur: 1, shot: "A-19.png",
    });
    stepSlide({
      ...g, id: "A-20", cur: 2, shot: "A-20.png",
      callout: { tone: "orange", label: "주의", body: "실험 기능입니다. 사용량이 10분쯤 늦게 반영되어 한도를 조금 넘을 수 있습니다." },
    });
  }

  // ═════════ A-21 강의용 키는 수업 뒤 바로 삭제 ═════════
  // 2026-12-22 사용자 요청으로 새로 만든 장(A-06, A-20의 상자에 넣었다가 뺌). 강사용: 수업 전 → 수업 중 → 수업 뒤.
  {
    const { COLOR, label, arrow, key, laptop } = makeFigures(d);
    const s = d.slide("A-21", "CONTENT", SEC);
    d.header(s, {
      kicker: "키 관리 · 강의용 키",
      title: "강의용 키는 수업 뒤 바로 삭제",
      subtitle: "강의용으로 임시 발급한 키는 수업이 끝나면 **[API 키]** 목록에서 삭제합니다.",
    });
    const gap = 0.7, cw = (M.W - gap * 2) / 3, cy = T + 2.15; // cy: 그림 가운데
    const steps = [
      { when: "수업 전", main: "강의용 키 발급", desc: "내가 쓰는 키와 따로 만듭니다", tone: TINT.blue, draw: (cx) => key(s, cx - 0.95, cy - 0.4, 1.9) },
      {
        when: "수업 중", main: "수강생에게 나눠 주기", desc: "모두 같은 키를 씁니다", tone: TINT.blue,
        draw: (cx) => [-1.04, 0, 1.04].forEach((dx) => {
          laptop(s, cx + dx - 0.45, cy - 0.27, 0.9);
          key(s, cx + dx - 0.2, cy - 0.12, 0.4);
        }),
      },
      {
        when: "수업 뒤", main: "바로 삭제", desc: "나눠 준 키를 더는 쓸 수 없습니다", tone: TINT.red, last: true,
        draw: (cx) => {
          key(s, cx - 0.95, cy - 0.4, 1.9, HEX.stone);
          s.addShape("mathMultiply", { x: cx - 0.7, y: cy - 0.7, w: 1.4, h: 1.4, fill: { color: K.crimson }, line: { type: "none" } });
        },
      },
    ];
    steps.forEach((st, i) => {
      const x = M.L + i * (cw + gap);
      d.box(s, { x, y: T, w: cw, h: H, fill: st.last ? st.tone.bg : K.canvas, line: st.last ? K.crimson : HEX.borderStrong, lineW: st.last ? 2.5 : 1.5 });
      label(s, st.when, x, T + 0.3, cw, 0.5, { size: 22, bold: true, color: st.tone.fg });
      st.draw(x + cw / 2);
      label(s, st.main, x, B - 1.6, cw, 0.6, { size: 26, bold: true });
      label(s, st.desc, x, B - 0.95, cw, 0.45, { size: 17, color: HEX.slate });
      if (i < 2) arrow(s, x + cw + 0.1, cy, x + cw + gap - 0.1, cy, HEX.steel, 4);
    });
  }
};
