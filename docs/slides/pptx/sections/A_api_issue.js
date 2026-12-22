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
    s.addNotes(o.notes);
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
    const old = "(옛 S2-10 프로젝트 만들기를 단계마다 한 장으로 나눔, 2026-12-11 사용자 요청) ";
    stepSlide({
      ...g, id: "A-01", cur: 0, shot: "A-01.png",
      callout: { tone: "blue", label: "처음이면", body: "서비스 약관에 동의하면 기본 프로젝트와 API 키가 저절로 만들어집니다." },
      notes:
        old + "수업 진행(2026-12-15 사용자 결정): 내용별로 묶으면서 부록 A로 옮겼다. 본편에서는 넘기지 않고, 하는 방법은 수업 뒤 참고용이다.\n" +
        "[A-01 프로젝트 만들기 1/3: [프로젝트] 열기] 출처: Google AI Studio 문서(aistudio.google.com/docs/api-key), 2026-12-10 확인. 주소: https://aistudio.google.com/projects\n" +
        "말로: 프로젝트는 키와 사용량, 결제를 묶는 단위다. 뒤에서 볼 비율 제한과 지출 한도가 모두 키가 아니라 프로젝트마다 걸린다. 수업에서는 나눠 준 키를 쓰므로 이런 기능이 있다 정도로 짚는다.\n" +
        "참고(문서 내용): 처음 쓰는 사람은 서비스 약관(Terms of Service)에 동의하면 기본 구글 클라우드 프로젝트와 API 키가 자동으로 만들어진다. 이미 구글 클라우드 계정이 있으면 기본 프로젝트가 생기지 않으니, [프로젝트]에서 [프로젝트 가져오기](Import projects)로 가져온다.\n" +
        "화면 캡처: assets/captures/A-01.png. 왼쪽 메뉴 [프로젝트]에 빨간 테두리. 프로젝트 ID·이메일은 가림.",
    });
    stepSlide({
      ...g, id: "A-02", cur: 1, shot: "A-02.png",
      notes:
        old + "[A-02 프로젝트 만들기 2/3: [새 프로젝트 만들기]] 단추 이름은 2026-12-10 한글 화면 캡처로 맞췄다(옆에 [프로젝트 가져오기]). [프로젝트] 페이지에서는 한 번에 10개까지 만들 수 있다.\n" +
        "말로(목록 보며): 목록의 Colorist 프로젝트에 '선불 결제 필요'가 보인다. 뒤의 선불 전환(A-12)으로 이을 수 있다.\n" +
        "화면 캡처: assets/captures/A-02.png. [프로젝트] 목록, [새 프로젝트 만들기]에 빨간 테두리.",
    });
    stepSlide({
      ...g, id: "A-03", cur: 2, shot: "A-03.png",
      notes:
        old + "[A-03 프로젝트 만들기 3/3: 이름 정하기] 새 프로젝트 창에서 이름을 적고 만든다. 예: streamlit-chatbot.\n" +
        "화면 캡처: assets/captures/A-03.png. [새 프로젝트 만들기]를 눌러 뜬 창, 이름 칸에 빨간 테두리. 찍을 때 창만 열고 취소했다(프로젝트는 만들지 않음).",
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
    const old = "(옛 S2-11 API 키 발급 방법을 단계마다 한 장으로 나눔, 2026-12-11 사용자 요청) ";
    stepSlide({
      ...g, id: "A-04", cur: 0, shot: "A-04.png",
      notes:
        old + "옛 부제(2026-12-10 2-2를 8장으로 다시 짜며 바꿈): Google AI Studio에서 내 이름으로 된 키를 만듭니다.\n" +
        "[A-04 API 키 1/3: [API 키] 열기] 출처: Google AI Studio 문서(aistudio.google.com/docs/api-key, get-started), 2026-12-06 확인, 2026-12-10 다시 확인. 주소: https://aistudio.google.com/apikey\n" +
        "말로: 키는 무료로 만들고, 결제를 연결하지 않아도 무료 등급(요청 수 제한 있음)으로 바로 쓴다. 키는 비밀번호처럼 다룬다(깃이나 단체 대화방에 올리지 않는다).\n" +
        "참고(문서 내용): 이미 구글 클라우드 계정이 있으면 기본 프로젝트가 자동으로 생기지 않는다. [프로젝트]에서 프로젝트를 가져온 뒤 [API 키]에서 키를 만든다. 가져온 프로젝트는 무료 등급을 쓰기 전에 프로젝트 확인(verification)이 필요할 수 있다.\n" +
        "화면 캡처: assets/captures/A-04.png. 왼쪽 메뉴 [API 키]에 빨간 테두리.",
    });
    stepSlide({
      ...g, id: "A-05", cur: 1, shot: "A-05.png",
      notes:
        old + "[A-05 API 키 2/3: [API 키 만들기]] [API 키 만들기](영어 화면의 Create API key)를 누르면 안내 창에서 키를 넣을 프로젝트를 골라 키-프로젝트 짝을 만든다(2026-12-10 문서 확인). 앞에서 만든 프로젝트를 고른다.\n" +
        "화면 캡처: assets/captures/A-05.png. [API 키 만들기]를 눌러 뜬 창, 프로젝트 고르는 칸에 빨간 테두리. 찍을 때 창만 열고 취소했다(키는 만들지 않음).",
    });
    stepSlide({
      ...g, id: "A-06", cur: 2, shot: "A-06.png",
      notes:
        old + "[A-06 API 키 3/3: 키 복사] [API 키] 목록에서 키를 복사한다. 구간 5에서 .env에 붙여 넣는다.\n" +
        "수업 당일(말로, 2026-12-22 사용자 요청으로 상자를 빼 화면에는 없음): 수업 당일에는 편의를 위해 강사가 나눠 준 키를 쓴다. 이 장들은 수업 뒤 자기 키를 만들 때 보는 방법이다.\n" +
        "말로(다음 장들로 잇기): 여기부터는 왼쪽 메뉴의 '사용량 및 결제' 묶음을 사용량 → 비율 제한 → 결제(선불 전환·충전) → 지출 순서로 짚는다. 메뉴에서는 [지출]이 [결제]보다 위에 있지만, 결제부터 본다.\n" +
        "화면 캡처: assets/captures/A-06.png. [API 키] 목록의 복사 아이콘에 빨간 테두리. 키 끝자리·프로젝트 ID는 가림. 2026-12-22 상자를 빼며 넓은 칸 비율에 맞춰 아래 빈 곳을 잘라 냄.",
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
    const old = "(옛 S2-12 사용량 확인을 단계마다 한 장으로 나눔, 2026-12-11 사용자 요청) ";
    stepSlide({
      ...g, id: "A-07", cur: 0, shot: "A-07.png",
      notes:
        old + "[A-07 사용량 1/3: [사용량] 열기] 출처: Google AI Studio 문서(aistudio.google.com/docs/billing의 Usage 링크), 2026-12-10 확인. 주소: https://aistudio.google.com/usage\n" +
        "말로: [사용량]에서 프로젝트가 요청을 얼마나 보냈는지, 오류가 얼마나 났는지 본다. 이런 기능이 있다 정도로 짚는다.\n" +
        "화면 캡처: assets/captures/A-07.png. 왼쪽 메뉴 [사용량]에 빨간 테두리.",
    });
    stepSlide({
      ...g, id: "A-08", cur: 1, shot: "A-08.png",
      notes:
        old + "[A-08 사용량 2/3: 프로젝트 고르기] 화면 위쪽 Project 칸에서 프로젝트를, 옆 기간 칸에서 기간(28일 등)을 고른다. 사용량은 프로젝트마다 따로 센다.\n" +
        "화면 캡처: assets/captures/A-08.png. Project 칸에 빨간 테두리. streamlit 프로젝트(Tier 1).",
    });
    stepSlide({
      ...g, id: "A-09", cur: 2, shot: "A-09.png",
      callout: { tone: "blue", label: "다음 장", body: "요청이 너무 몰리면 비율 제한에 걸려 `429` 오류가 납니다." },
      notes:
        old + "[A-09 사용량 3/3: 요청 수와 오류] 화면 항목(2026-12-10 캡처로 확인): 총 입력 토큰·총 출력 토큰·총 요청 카드, 총 API 요청 수·총 API 오류 수 그래프(오류는 400 BadRequest 같은 코드별로 나뉨).\n" +
        "말로: 수업 중 429 오류가 잦으면 여기서 요청이 몰린 시각을 확인할 수 있다. 다음 장의 비율 제한으로 넘어간다.\n" +
        "화면 캡처: assets/captures/A-09.png. 요청 수·오류 그래프에 빨간 테두리. streamlit 프로젝트의 28일 사용량(총 요청 104건).",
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
    s.addNotes(
      "(옛 S2-13 비율 제한을 뜻풀이 장과 캡처 장으로 나눔, 2026-12-11 사용자 요청) " +
        "[A-10 비율 제한 1/2: 뜻풀이] 출처: Google AI Studio 문서(aistudio.google.com/docs/rate-limits, billing), 2026-12-10 확인.\n" +
        "말로: 비율 제한은 일정 시간에 보낼 수 있는 요청의 양이다. RPM(분당 요청 수), TPM(분당 입력 토큰 수), RPD(하루 요청 수) 가운데 하나라도 넘으면 429 RESOURCE_EXHAUSTED 오류가 난다. 제한은 키가 아니라 프로젝트마다 걸려서, 키를 여러 개 만들어도 한 프로젝트면 한도를 같이 쓴다.\n" +
        "참고(문서 내용): RPD는 미국 태평양 시간 자정에 초기화된다(한국 시간으로 겨울 오후 5시, 여름 오후 4시). 문서는 적힌 한도도 보장되지 않는다고 한다."
    );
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
    s.addNotes(
      "(옛 S2-13 비율 제한을 뜻풀이 장과 캡처 장으로 나눔, 2026-12-11 사용자 요청) " +
        "[A-11 비율 제한 2/2: 무료와 Tier 1 비교] 문서에는 gemini-3.5-flash-lite의 등급별 숫자가 없어 AI Studio [비율 제한] 화면에서 확인했다(2026-12-10): 무료 RPM 15 · TPM 250K · RPD 500, Tier 1 RPM 4K · TPM 4M · RPD 150K.\n" +
        "말로: 무료 키 하나를 수강생 모두가 같이 쓰면 몇 명만 동시에 보내도 1분 한도가 찬다(05 예제는 글 하나에 요청이 두 번 나감). 그래서 수업은 결제를 연결한 유료 키로 진행한다. 유료 등급은 결제 계정마다 정해지고, 1등급은 결제를 연결하고 선불로 5달러 이상 넣으면 된다. 방법은 다음 장(A-12)부터.\n" +
        "화면 캡처: assets/captures/A-11-free.png(위, 무료 등급 프로젝트) · A-11-paid.png(아래, Tier 1 프로젝트). Gemini 3.5 Flash Lite 줄에 빨간 테두리. 무료 화면은 '모든 모델'을 켜야 이 모델이 나와서, 다른 모델 줄은 찍을 때 화면에서만 숨겼다. 그림을 키우려고 Project·기간 줄과 설명 줄도 찍을 때 화면에서만 숨겼다. 화면 위 '등급 비교'를 쓰면 한 화면에서 등급끼리 차이도 볼 수 있다."
    );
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
    const old = "(옛 S2-14 후불제에서 선불제로 바꾸기를 단계마다 한 장으로 나눔, 2026-12-11 사용자 요청) ";
    stepSlide({
      ...g, id: "A-12", cur: 0, shot: "A-12.png",
      notes:
        old + "[A-12 선불 전환 1/3: [결제] 열기] 앞 장(A-11 비율 제한)에서 이어: 유료 등급(1등급)이 되려면 결제를 연결하고 선불로 5달러 이상 넣는다. 무료에서 1등급으로 올리는 것은 보통 곧바로 적용된다. 출처: Google AI Studio 결제 문서(aistudio.google.com/docs/billing, Migrate to prepay), 2026-12-10 확인. 주소: https://aistudio.google.com/billing\n" +
        "말로: 후불제는 쓴 만큼 나중에 청구되고, 선불제는 미리 충전한 만큼만 쓴다. 구글은 제미나이 API 결제를 후불에서 선불로 옮기는 중이라, 예전에 후불로 결제를 연결한 계정은 계정 알림에 적힌 날짜까지 선불로 바꿔야 한다.\n" +
        "화면 캡처: assets/captures/A-12.png. 왼쪽 메뉴 [결제]에 빨간 테두리. 결제 계정 ID는 가림.",
    });
    stepSlide({
      ...g, id: "A-13", cur: 1, shot: "A-13.png",
      callout: { tone: "blue", label: "새 계정", body: "지금 결제를 처음 연결하면 선불제가 기본이라 이 과정이 필요 없습니다." },
      notes:
        old + "[A-13 선불 전환 2/3: [선불 결제 설정]] 단추 이름은 2026-12-10 한글 화면 캡처로 맞췄다: 후불 결제 계정을 고르면 '이 계정에는 선불 결제가 필요합니다' 안내와 [선불 결제 설정] 단추가 뜬다(영어 문서의 Switch to Prepay).\n" +
        "참고(문서 내용): 바뀌는 것은 제미나이 API 사용분뿐이고, 같은 결제 계정의 다른 구글 클라우드 서비스는 후불 그대로다. 선불에서 후불로 되돌리는 것은 지원하지 않는다고 적혀 있다(다만 환불 항목에는 조건을 갖춘 계정은 후불로 올릴 수 있다는 말도 있어 문서끼리 어긋남). 청구서(오프라인) 결제 계정은 선불을 쓸 수 없다.\n" +
        "화면 캡처: assets/captures/A-13.png. 선불이 필요한 결제 계정을 고른 [결제] 화면, [선불 결제 설정]에 빨간 테두리. 단추는 누르지 않았다.",
    });
    stepSlide({
      ...g, id: "A-14", cur: 2, shot: "A-14.png",
      notes:
        old + "[A-14 선불 전환 3/3: 첫 잔액 채우기] 전환을 확인한 뒤 결제를 마치지 않고 그만두면 연결된 프로젝트의 서비스가 잠깐 끊길 수 있으니 충전까지 한 번에 마친다(문서 내용). 충전 방법은 다음 장(A-15)부터.\n" +
        "화면 캡처: assets/captures/A-14.png. 선불 결제 계정의 크레딧 잔액 칸에 빨간 테두리. 잔액·결제 계정 ID는 가림.",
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
    const old = "(옛 S2-15 선불 크레딧 충전을 단계마다 한 장으로 나눔, 2026-12-11 사용자 요청) ";
    stepSlide({
      ...g, id: "A-15", cur: 0, shot: "A-15.png",
      notes:
        old + "옛 부제(2026-12-10 사용자 요청으로 부제를 자동 충전 끄기 문장으로 바꿈): 충전한 만큼 쓰고, 잔액이 0이 되면 API가 멈춥니다.\n" +
        "[A-15 선불 충전 1/3: [크레딧 구매하기]] 출처: Google AI Studio 결제 문서(aistudio.google.com/docs/billing, Buy credits·auto-reload), 2026-12-10 확인. [크레딧 구매하기] = Buy credits. [결제] 화면의 크레딧 카드에 있다.\n" +
        "말로: [결제]에서 크레딧을 사 두면 그만큼만 쓴다.\n" +
        "화면 캡처: assets/captures/A-15.png. [크레딧 구매하기]에 빨간 테두리. 잔액·거래 금액·결제 계정 ID는 가림. 단추는 누르지 않았다.",
    });
    stepSlide({
      ...g, id: "A-16", cur: 1, shot: "A-16.png",
      notes:
        old + "[A-16 선불 충전 2/3: 금액과 결제 수단] 크레딧은 산 날부터 12개월 뒤 사라지고 환불되지 않는다. 한 번에 넣을 수 있는 최대 금액은 5,000달러(문서 내용).\n" +
        "화면 캡처: assets/captures/A-16.png (2026-12-11 사용자 요청으로 창만 열어 찍음). [크레딧 구매하기]를 눌러 뜨는 '결제하기' 창(결제 수단 + 결제 금액 지정). 금액을 고르지 않았고 [결제하기]는 누르지 않았으며, 페이지를 다시 불러 창을 닫았다. 카드사·끝자리와 금액은 가림.",
    });
    stepSlide({
      ...g, id: "A-17", cur: 2, shot: "A-17.png",
      callout: { tone: "orange", label: "잔액이 0이 되면", body: "API가 곧바로 멈추고 `402` 오류가 납니다. 다시 충전하면 풀립니다." },
      notes:
        old + "[A-17 선불 충전 3/3: 자동 충전 끄기] 선불 계정의 [결제] 화면 크레딧 카드에 '선불', '자동 충전: 사용 중지'처럼 상태가 바로 보인다. 켜고 끄는 것은 [자동 충전 설정](Setup/Manage auto-reload)에서 한다(캡처 때 누르지 않아 안쪽 화면은 확인하지 않음).\n" +
        "말로: 잔액이 0이 되면 그 결제 계정에 묶인 모든 프로젝트에서 제미나이 API가 곧바로 멈추고 402 오류(Payment Required)가 난다. 자동 충전은 잔액이 정한 금액 아래로 내려가면 저절로 다시 채우는 기능인데, 수업이나 연습에는 꺼 두는 편이 안전하다. 끄면 넣어 둔 금액이 확실한 상한이 된다(다음 장들의 월 지출 한도는 실험 기능이라 조금 넘을 수 있음). 꼭 켜야 하면 자동 충전 관리의 월 한도(Monthly Limit)를 걸어 둔다.\n" +
        "참고(문서 내용): 문서는 서비스가 끊기지 않도록 자동 충전을 켜 두라고 권한다. 처음 충전할 때 자동 충전이 켜진 채로 나오는지는 문서에 없다. 사용량 반영이 10분쯤 늦어 잔액이 잠깐 마이너스가 될 수 있고, 그 금액은 다음 충전에서 빠진다.\n" +
        "화면 캡처: assets/captures/A-17.png. '자동 충전: 사용 중지'와 [자동 충전 설정]에 빨간 테두리. 금액은 가림.",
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
    const old = "(옛 S2-16 월 지출 한도 설정을 단계마다 한 장으로 나눔, 2026-12-11 사용자 요청) ";
    stepSlide({
      ...g, id: "A-18", cur: 0, shot: "A-18.png",
      notes:
        old + "[A-18 지출 한도 1/3: [지출] 열기] 앞 장(A-17)에서 이어: 선불에 자동 충전을 끄면 넣어 둔 금액이 1차 상한이고, 지출 한도는 프로젝트마다 거는 2차 안전장치다. 출처: Google AI Studio 결제 문서(aistudio.google.com/docs/billing), 2026-12-10 확인. 주소: https://aistudio.google.com/spend\n" +
        "말로: 수업에서는 나눠 준 키를 쓰므로 이런 기능이 있다 정도로 짚고 넘어간다.\n" +
        "화면 캡처: assets/captures/A-18.png. 왼쪽 메뉴 [지출]에 빨간 테두리.",
    });
    stepSlide({
      ...g, id: "A-19", cur: 1, shot: "A-19.png",
      notes:
        old + "[A-19 지출 한도 2/3: [지출 한도 수정]] 단추 이름은 2026-12-10 한글 화면 캡처로 맞췄다(월 지출 한도 '실험용' 칸의 [지출 한도 수정] = Edit spend cap). 화면에도 '10분 지연 시간 동안 초과분이 발생할 수 있습니다. 매월 1일(태평양 표준시)에 재설정됩니다.'라고 적혀 있다.\n" +
        "화면 캡처: assets/captures/A-19.png. streamlit 프로젝트의 [지출] 화면(월 지출 한도 ₩6 / ₩15,000), [지출 한도 수정]에 빨간 테두리.",
    });
    stepSlide({
      ...g, id: "A-20", cur: 2, shot: "A-20.png",
      callout: { tone: "orange", label: "주의", body: "실험 기능입니다. 사용량이 10분쯤 늦게 반영되어 한도를 조금 넘을 수 있습니다." },
      notes:
        old + "[A-20 지출 한도 3/3: 금액 적고 저장] 말로: 한도는 키마다가 아니라 프로젝트마다 걸리고, 그 프로젝트의 모든 키 사용량이 합쳐진다.\n" +
        "참고(문서 내용): 프로젝트의 소유자·편집자·관리자만 설정할 수 있다. 실험 기능이고, 사용량 반영이 10분쯤 늦어 그사이 한도를 넘을 수 있다(배치 작업처럼 오래 도는 요청은 더 넘을 수 있음). 이와 별도로 결제 계정에는 등급별 월 상한(1등급 250달러, 2등급 2,000달러)이 있어, 거기에 닿으면 다음 달 1일까지 그 계정의 모든 프로젝트가 멈춘다. 청구서(오프라인) 결제 계정에서는 쓸 수 없다.\n" +
        "화면 캡처: assets/captures/A-20.png (2026-12-11 사용자 요청으로 창만 열어 찍음). [지출 한도 수정]을 눌러 뜨는 창(금액 칸과 저장 단추). 값은 바꾸지 않고 취소로 닫았다.",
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
    s.addNotes(
      "[A-21 강의용 키는 수업 뒤 바로 삭제] 2026-12-22 사용자 요청으로 새로 만든 강사용 장. 강의할 때마다 키를 새로 발급하고 수업이 끝나면 지우는 습관을 보여 준다.\n" +
        "말로: 여러 사람에게 나눠 준 키를 남겨 두면 누가 쓰는지 알 수 없고, 요금은 내 프로젝트로 나온다. 그래서 내가 쓰는 키와 따로 만들어 나눠 주고, 수업이 끝나면 [API 키] 목록(A-06 화면, https://aistudio.google.com/apikey)에서 바로 삭제한다.\n" +
        "미리 알리기: 키를 삭제하면 수강생 .env에 넣은 키도 더는 쓸 수 없다. 계속 쓸 사람은 자기 키를 만들어(A-04 ~ A-06) .env의 값을 바꿔 넣으라고 수업이 끝나기 전에 말한다.\n" +
        "확인할 것: 삭제 단추의 이름과 자리는 공식 문서에 없어(2026-12-22 확인) 화면에 적지 않았다."
    );
  }
};
