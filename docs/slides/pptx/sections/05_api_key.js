"use strict";
/** 5 API 개념과 키 설정 (5-01 ~ 5-07) */
const path = require("path");
const { T, T0, B, H, G } = require("./area");
const { relAlt } = require("../lib");
const { makeFigures } = require("./figures");

module.exports = (d, SEC) => {
  const { HEX, TINT, R, K, M, px } = d;
  const { COLOR, label, mono, line, arrow, white, key, paper, server, laptop, counter } = makeFigures(d);
  /** 회색 목록 상자(6-05와 같은 모양). 2026-12-21 사용자 요청으로 5-02의 카드 세 장과 5-05 · 5-07의 주황 주의 상자를 바꿈. */
  const listBox = (s, y, h, lines, { size = 20, gap = 10 } = {}) => {
    d.box(s, { x: M.L, y, w: M.W, h, fill: HEX.surface, line: null, radius: R.lg });
    d.txt(s, lines.map((l, i) => ({ t: `•  ${l}`, size, gap: i ? gap : 0 })), { x: M.L + 0.4, y, w: M.W - 0.8, h, valign: "middle", lh: 1.5, codeBg: HEX.canvas });
  };

  /** .env 창. rows는 줄마다 [글, 옵션] 조각의 배열이라 줄 안에서 색과 취소선을 바꿀 수 있다(d.code는 한 줄에 한 가지 색). */
  const envWindow = (s, y, h, rows, size) => {
    d.code(s, { light: true, x: M.L, y, w: M.W, h, file: ".env", numbers: false, plain: true, size, lines: [" "], name: "창 .env" });
    const pad = px(18), top = y + px(40) + px(16); // 글 자리는 lightCode와 같게
    d.txt(s, rows.map((row) => ({ t: row.map(([text, o]) => ({ text, options: { fontSize: size, fontFace: d.MONO, color: HEX.ink, ...o } })) })), { x: M.L + pad, y: top, w: M.W - pad * 2, h: y + h - top - 0.05, lh: 1.5, wrap: false, name: "코드 .env" });
    return { top, lineH: (size * 1.5) / 72 };
  };

  // ═════════ 5-01 개념 해부: API와 .env ═════════
  {
    const s = d.slide("5-01", "CONTENT", SEC);
    d.header(s, { kicker: "개념 해부 · 제미나이 API", title: "제미나이 API와 API 키" });
    // 2026-12-11 사용자 요청: 도해만 남기고 API·API 키 뜻풀이 상자와 핵심 띠는 말로(노트로 옮김).
    // 2026-12-21 도해 S4를 시안 5개 중 B(식당에 빗대기)로 그려 넣음(사용자 결정). 위 = 식당, 아래 = 실제 이름.
    const pairs = [
      { like: "손님", name: "chatbot.py", desc: "내 코드", tone: TINT.blue, color: COLOR.laptop, draw: (cx, y) => laptop(s, cx - 0.6, y, 1.2), code: true },
      { like: "회원증", name: "API 키", desc: "내 요청이라는 표시", tone: TINT.orange, color: COLOR.key, draw: (cx, y) => key(s, cx - 0.6, y + 0.08, 1.2) },
      { like: "주문 창구", name: "API", desc: "요청을 받는 곳", tone: TINT.violet, color: COLOR.api, draw: (cx, y) => counter(s, cx - 0.6, y, 1.2) },
      { like: "주방", name: "제미나이", desc: "구글 서버의 AI 모델", tone: TINT.green, color: COLOR.server, draw: (cx, y) => server(s, cx - 0.45, y, 0.9) },
    ];
    const gap = 0.5, cw = (M.W - gap * 3) / 4, h1 = 1.75, mid = 0.85;
    const y2 = T0 + h1 + mid, h2 = B - y2;
    pairs.forEach((p, i) => {
      const x = M.L + i * (cw + gap);
      d.box(s, { x, y: T0, w: cw, h: h1, fill: p.tone.bg, line: null });
      label(s, p.like, x, T0, cw, h1, { size: 28, bold: true, color: p.tone.fg });
      label(s, "=", x, T0 + h1, cw, mid, { size: 34, bold: true, color: HEX.steel });
      d.box(s, { x, y: y2, w: cw, h: h2, line: p.color, lineW: 2.5 });
      p.draw(x + cw / 2, y2 + 0.4);
      (p.code ? mono : label)(s, p.name, x, y2 + 1.4, cw, 0.5, { size: p.code ? 24 : 26, bold: true });
      label(s, p.desc, x, y2 + 1.95, cw, 0.4, { size: 17, color: HEX.slate });
      if (i < 3) arrow(s, x + cw + 0.06, T0 + h1 / 2, x + cw + gap - 0.06, T0 + h1 / 2, HEX.steel, 3);
    });
    s.addNotes(
      "[5-01 개념 해부] 도해만 보여 주는 장(2026-12-11 사용자 요청, 뜻풀이 상자 2개와 핵심 띠는 화면에서 뺌).\n" +
        "핵심(말로, 화면에는 없음): 모델은 구글 서버에서 돌고, 우리 코드는 열쇠(API 키)를 붙여 요청만 보낸다.\n" +
        "말로: API = 구글 서버에서 실행되는 제미나이에게 글을 보내고 답을 받는 창구(2차시부터 인터넷 필수). API 키 = 내 이름으로 요청을 보낸다는 비밀번호(Google AI Studio https://aistudio.google.com/apikey 발급 화면 안내). .env에 따로 두는 이유는 구간 5의 5-04에서 다룬다.\n" +
        "도해 S4(정적, 2026-12-21 시안 B 식당에 빗대기): 손님(chatbot.py)이 회원증(API 키)을 보여 주며 주문 창구(API)에 주문하면, 주방(구글 서버의 제미나이)이 음식(답)을 만들어 준다.\n" +
        "말로(화면에는 없음): 답은 같은 창구로 되돌아온다. 손님은 주방에 직접 들어가지 않는다. 주방이 구글에 있으니 인터넷이 꼭 필요하고, 회원증이 틀리면 창구에서 막힌다(오류)."
    );
  }

  // ═════════ 5-02 개념 해부: 환경 변수란 ═════════
  // 2026-12-10 사용자 요청으로 넣은 장: .env를 만들기 전에 환경 변수부터 설명한다.
  {
    const s = d.slide("5-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "개념 해부 · 환경 변수",
      title: "환경 변수란?",
      subtitle: "프로그램 바깥에 `이름=값`으로 두고, 코드가 이름으로 꺼내 쓰는 설정입니다.",
    });
    const hc = 1.6;
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: hc, file: ".env", tab: "env", // 2026-12-20 사용자 요청: 탭 이름 "환경 변수 한 개" → ".env"
      numbers: false, plain: true, size: 28, name: "코드 환경 변수 예시",
      lines: ["GEMINI_API_KEY=AQ.Ab8RN6I***************"],
    });
    const y2 = T + hc + G;
    listBox(s, y2, B - y2, [
      "**이름** : 코드가 값을 찾을 때 부르는 이름입니다. (`GEMINI_API_KEY`)",
      "**값** : 실제 API 키입니다. 코드에는 적지 않고 바깥에 둡니다.",
      "**코드에서는** : 이름만 적고, 실행할 때 값을 꺼내 씁니다.",
    ], { size: 24, gap: 16 });
    s.addNotes(
      "[5-02 개념 해부: 환경 변수] 2026-12-10 사용자 요청으로 넣은 장. .env(다음 장 5-03)를 만들기 전에 환경 변수가 무엇인지부터 설명한다.\n" +
        "말로: 환경 변수는 프로그램 바깥에서 프로그램에 건네는 '이름=값' 설정이다. 코드에는 이름(GEMINI_API_KEY)만 적고, 실행할 때 그 이름으로 값을 꺼내 쓴다. 그래서 키 값을 코드에 직접 적지 않아도 된다. 값을 꺼내는 코드(load_dotenv(), os.getenv())는 구간 6 6-05에서 본다.\n" +
        "화면의 키(AQ.Ab8RN6I***************)는 앞부분만 보이고 나머지를 가린 예시다. 실제 키를 화면에 띄우지 않는다.\n" +
        "다음 장 연결: “이 환경 변수를 적어 두는 파일이 .env입니다.”"
    );
  }

  // ═════════ 5-03 개념 해부: .env 파일이란 ═════════
  // 2026-12-21 사용자 결정: 시안 5개 중 A(열쇠가 든 파일)와 C(올라가는 파일, 남는 파일)를 둘 다 씀. A는 이 장, C는 5-04.
  {
    const s = d.slide("5-03", "CONTENT", SEC);
    d.header(s, {
      kicker: "개념 해부 · .env 파일 (1/2)",
      title: "`.env` 파일이란?",
      subtitle: "API 키 같은 환경 변수를 `이름=값`으로 적어 두는 파일입니다.",
    });
    d.box(s, { x: M.L, y: T, w: M.W, h: H, fill: HEX.surface, line: null });
    const pw = 3.5, ph = 3.6, y = T + 0.35, x1 = M.L + 1.3, x2 = M.R - 1.3 - pw;
    paper(s, x1, y, pw, ph, COLOR.key);
    key(s, x1 + pw / 2 - 1.05, y + 1.05, 2.1);
    label(s, "API 키", x1, y + 2.35, pw, 0.55, { size: 28, bold: true, color: TINT.orange.fg });
    paper(s, x2, y, pw, ph, COLOR.laptop);
    const step = 0.46, bar = 0.18, top = y + 0.75;
    [2.1, 1.65, 2.3, 1.2, 1.9].forEach((w, i) => d.box(s, { x: x2 + 0.55, y: top + i * step, w, h: bar, fill: i === 2 ? COLOR.key : "BFD9F5", line: null, radius: bar / 2 }));
    mono(s, ".env", x1, y + ph + 0.15, pw, 0.55, { size: 26, bold: true });
    mono(s, "chatbot.py", x2, y + ph + 0.15, pw, 0.55, { size: 26, bold: true });
    const ay = top + 2 * step + bar / 2;
    arrow(s, x1 + pw + 0.2, ay, x2 - 0.2, ay, COLOR.key, 5);
    label(s, "꺼내 씀", x1 + pw, ay - 0.65, x2 - x1 - pw, 0.5, { size: 24, bold: true, color: TINT.orange.fg });
    s.addNotes(
      "옛 부제(말로, 2026-12-10 앞에 환경 변수 장 5-02를 넣으며 부제를 바꿔 화면에는 없음): API 키처럼 코드에 적으면 안 되는 값을 따로 적어 두는 설정 파일입니다.\n" +
        "[5-03 개념 해부: .env 파일 1/2] .env는 프로그램이 읽을 설정 값을 이름=값 꼴로 적어 두는 글 파일이다. 코드에는 키를 직접 적지 않고, chatbot.py 15~16행처럼 load_dotenv()로 .env를 읽은 뒤 os.getenv(\"GEMINI_API_KEY\")로 이름에 맞는 값을 꺼내 쓴다(자세한 코드 해설은 구간 6에서).\n" +
        "도해: 왼쪽 .env에 든 열쇠(API 키)를 오른쪽 chatbot.py의 주황 줄이 꺼내 쓴다.\n" +
        "다음 장 연결: “그럼 왜 코드에 바로 적지 않고 따로 둘까요?”"
    );
  }

  // ═════════ 5-04 개념 해부: .env를 따로 두는 이유 ═════════
  {
    const s = d.slide("5-04", "CONTENT", SEC);
    d.header(s, {
      kicker: "개념 해부 · .env 파일 (2/2)",
      title: "`.env`를 따로 두는 이유",
      subtitle: "`.gitignore`에 적힌 `.env`는 깃허브에 올라가지 않습니다.",
    });
    const pw = 4.5, rx = M.R - pw, lx = M.L + pw; // 내 노트북 | 사이 | 깃허브
    d.box(s, { x: M.L, y: T, w: pw, h: H, fill: TINT.blue.bg, line: null });
    d.box(s, { x: rx, y: T, w: pw, h: H, fill: HEX.surfaceSoft, line: null });
    label(s, "내 노트북", M.L, T + 0.12, pw, 0.5, { size: 24, bold: true, color: TINT.blue.fg });
    label(s, "깃허브", rx, T + 0.12, pw, 0.5, { size: 24, bold: true });
    const files = ["README.md", "chatbot.py", ".env.example", ".env"];
    const pad = 0.3, gap = 0.17, y0 = T + 0.75, bw = pw - pad * 2, rh = (H - 0.75 - 0.25 - gap * 3) / 4;
    files.forEach((file, i) => {
      const y = y0 + i * (rh + gap), cy = y + rh / 2, secret = file === ".env";
      white(s, M.L + pad, y, bw, rh, secret ? COLOR.key : null);
      mono(s, file, M.L + pad * 2, y, 2.6, rh, { size: 21, bold: secret, align: "left" });
      if (!secret) {
        arrow(s, lx + 0.15, cy, rx - 0.15, cy, HEX.steel);
        white(s, rx + pad, y, bw, rh);
        mono(s, file, rx + pad * 2, y, 2.6, rh, { size: 21, align: "left" });
        return;
      }
      key(s, lx - 1.35, cy - 0.18, 0.8);
      // .gitignore 에 막힘
      line(s, lx + 0.15, cy, lx + 0.95, cy, COLOR.key, 4);
      line(s, lx + 1.05, cy - 0.36, lx + 1.05, cy + 0.36, COLOR.key, 8);
      mono(s, ".gitignore", lx + 1.18, cy - 0.25, rx - lx - 1.25, 0.5, { size: 15, bold: true, color: TINT.orange.fg, align: "left" });
      d.box(s, { x: rx + pad, y, w: bw, h: rh, fill: HEX.surfaceSoft, line: HEX.stone, lineW: 1.5, dash: "dash", radius: R.lg });
      label(s, "올라가지 않음", rx + pad, y, bw, rh, { bold: true, color: TINT.orange.fg });
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 코드에 키를 적으면, 코드를 나누거나 깃허브에 올릴 때 키도 함께 새어 나간다.\n" +
        "[5-04 개념 해부: .env 파일 2/2] 2026-12-21 사용자 요청으로 넣은 장(옛 5-03 오른쪽 설명 상자 '왜 따로 두나요?'를 그림으로 바꿈).\n" +
        "말로: 이 저장소의 .gitignore에 .env가 들어 있어 깃에 올라가지 않는다. .env.example은 키 자리(your_api_key_here)만 적힌 견본이라 깃에 올라가 있고, 다음 장들에서 이것을 복사해 .env를 만든다.\n" +
        "도해: README.md, chatbot.py, .env.example은 깃허브로 올라가고 .env만 .gitignore에 막혀 내 노트북에 남는다."
    );
  }

  // ═════════ 5-05 키 설정 1단계: .env 파일 만들기 ═════════
  {
    const s = d.slide("5-05", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 키 설정 1/3",
      title: "1단계: `.env` 파일 만들기",
      subtitle: "탐색기 빈 곳 우클릭 → **[새 파일(New File)]** → 파일 이름 `.env` 입력 → `Enter`",
    });
    const hk = 0.85;
    // 2026-12-21 사용자 결정: 시안 B와 D를 합친 세 화면. 캡처는 480×374로 자른 탐색기이고 ①의 우클릭 메뉴만 도형으로 그렸다.
    // ①은 목록을 아래로 내린 모습이다. 폴더 이름 줄(streamlit-chatbot)은 사용자 요청으로 맨 위에 넣음(탐색기에서 내려도 위에 붙어 있는 줄).
    const gap = 0.45, w = (M.W - gap * 2) / 3, k = w / 480, h = 374 * k, y = T + 0.6;
    const clear = { color: HEX.canvas, transparency: 100 }; // d.box는 바탕을 채워 캡처를 덮으므로 테두리는 직접 그린다
    const ring = (rx, ry, rw, rh) => s.addShape("roundRect", { x: rx, y: ry, w: rw, h: rh, rectRadius: 0.06, fill: clear, line: { color: HEX.crimson, width: 3 } });
    ["빈 곳 우클릭 → [새 파일]", "이름 칸에 `.env` 입력", "`Enter`를 누르면 완성"].forEach((t, i) => {
      const x = M.L + i * (w + gap), file = path.join(__dirname, "../assets/captures", `5-05-${i + 1}.png`);
      d.box(s, { x, y: T, w: 0.44, h: 0.44, fill: HEX.headingInk, line: null, radius: 0.22 });
      label(s, String(i + 1), x, T, 0.44, 0.44, { size: 17, bold: true, color: HEX.canvas });
      label(s, t, x + 0.56, T, w - 0.6, 0.44, { size: 20, bold: true, align: "left" });
      s.addImage({ path: file, altText: relAlt(file), x, y, w, h });
      s.addShape("rect", { x, y, w, h, fill: clear, line: { color: HEX.borderStrong, width: 1 } });
      if (i === 0) {
        const mx = x + 1.05, my = y + 1.68, mw = 2.3, row = 0.46, mh = row * 2 + 0.16;
        d.box(s, { x: mx + 0.03, y: my + 0.04, w: mw, h: mh, fill: HEX.borderStrong, line: null, radius: 0.1 });
        d.box(s, { x: mx, y: my, w: mw, h: mh, line: HEX.borderStrong, radius: 0.1 });
        label(s, "새 파일...", mx + 0.2, my + 0.08, mw - 0.3, row, { size: 18, align: "left" });
        label(s, "새 폴더...", mx + 0.2, my + 0.08 + row, mw - 0.3, row, { size: 18, align: "left", color: HEX.steel });
        ring(mx + 0.07, my + 0.08, mw - 0.14, row);
      } else ring(x + 6 * k, y + 266 * k, 474 * k, 60 * k);
      if (i < 2) arrow(s, x + w + 0.05, y + h / 2, x + w + gap - 0.05, y + h / 2, HEX.slate, 4);
    });
    listBox(s, B - hk, hk, ["반드시 `README.md`와 **같은 최상위 위치**에 만듭니다."]);
    s.addNotes(
      "오늘(말로, 화면에는 없음): .env 파일을 나눠 받았으므로 따라 만들지 않습니다. 받은 .env를 README.md 옆에 넣습니다. 5-05 ~ 5-07은 나중에 내 키로 직접 만들 때 보는 방법입니다.\n" +
        "[5-05 키 설정 1단계] VS Code 왼쪽 탐색기 빈 곳 우클릭 → [새 파일(New File)] → 파일 이름 .env 입력. .env는 반드시 README.md와 같은 최상위 위치에 만든다(폴더 안에 만들면 앱이 키를 찾지 못한다).\n" +
        "화면(2026-12-21): 맥 VS Code 1.151(한국어, 밝은 테마)에서 찍음. ①의 우클릭 메뉴는 그린 그림이라 실제 메뉴에는 항목이 더 많다. 윈도우 리허설 때 우클릭 메뉴 화면을 찍어 바꾼다.\n" +
        "말로: 폴더(docs, examples) 위에서 우클릭하면 그 폴더 안에 만들어진다. 파일 목록 아래 빈 곳에서 우클릭한다."
    );
  }

  // ═════════ 5-06 키 설정 2단계: 견본 붙여 넣기 ═════════
  {
    const s = d.slide("5-06", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 키 설정 2/3",
      title: "2단계: 견본 내용 붙여 넣기",
      subtitle: "`.env.example` 내용을 복사해 `.env`에 붙여 넣습니다.",
    });
    // 2026-12-21 사용자 결정(리디자인 시안 4개 중 A): 결과 창 하나 + 회색 목록. 5-02 · 5-07과 같은 짜임.
    const hc = 1.6;
    envWindow(s, T, hc, [[["GEMINI_API_KEY="], ["your_api_key_here", { color: COLOR.key, bold: true }]]], 28);
    listBox(s, T + hc + G, H - hc - G, [
      "**열기** : 탐색기에서 `.env.example`을 엽니다.",
      "**복사** : `Ctrl + A`로 모두 고르고 `Ctrl + C`를 누릅니다.",
      "**붙여 넣기** : `.env`를 열고 `Ctrl + V`를 누릅니다.",
    ], { size: 24, gap: 16 });
    s.addNotes("[5-06 키 설정 2단계] 탐색기에서 .env.example을 열어 내용 한 줄(GEMINI_API_KEY=your_api_key_here)을 전부 복사(Ctrl + A, Ctrl + C)해 1단계에서 만든 .env에 붙여 넣는다(Ctrl + V).");
  }

  // ═════════ 5-07 키 설정 3단계: 키 붙여 넣고 저장 ═════════
  {
    const s = d.slide("5-07", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 키 설정 3/3",
      title: "3단계: 키 붙여 넣고 저장",
      subtitle: "`your_api_key_here`를 지우고 받은 키를 붙여 넣은 뒤 `Ctrl + S`로 저장합니다.",
    });
    // 2026-12-21 사용자 결정(리디자인 시안 4개 중 A): 지울 글과 붙여 넣을 키를 위아래로 비교하고, 아래는 회색 목록 상자.
    const hc = 2.35;
    const { top, lineH } = envWindow(s, T, hc, [
      [["GEMINI_API_KEY=", { color: HEX.stone }], ["your_api_key_here", { color: HEX.crimson, strike: "sngStrike" }]],
      [["GEMINI_API_KEY="], ["AQ.Ab8RN6I***************", { color: COLOR.key, bold: true }]],
    ], 28);
    [["지우기", "red"], ["붙여 넣기", "orange"]].forEach(([t, tone], i) => d.badge(s, t, { right: M.R - 0.25, y: top + i * lineH + 0.13, h: 0.36, size: 14, tone }));
    listBox(s, T + hc + G, H - hc - G, ["`GEMINI_API_KEY=\"받은 키\"` → 따옴표를 넣지 않습니다", "`GEMINI_API_KEY = 받은 키` → `=` 앞뒤에 띄어쓰기를 넣지 않습니다"], { size: 22, gap: 14 });
    s.addNotes(
      "[5-07 키 설정 3단계] your_api_key_here를 지우고 내 키를 따옴표나 공백 없이 = 바로 뒤에 붙여 넣은 뒤 Ctrl + S로 저장한다. 슬라이드의 키(AQ.Ab8RN6I***************)는 앞부분만 보이고 나머지를 가린 예시다. 실제 키를 화면에 띄우지 않는다.\n" +
        "말로: 화면의 두 줄은 바꾸기 전과 후를 비교한 것이다. 파일에는 아래 줄 한 줄만 남는다.\n" +
        "강사 준비(2026-12-23 사용자 결정): 수업 당일에는 키가 들어 있는 .env 파일을 그대로 나눠 준다(직접 발급 방법은 A-01~A-06). 받은 파일 이름이 .env인지 확인하게 한다(내려받을 때 env나 .env.txt로 바뀌는 일이 있다). 실제 키가 든 파일이니 공개 링크나 저장소에는 올리지 않는다. 키 개수 = 유료 Tier 1은 분당 4,000번(RPM)까지 보낼 수 있어 키 하나를 같이 써도 넉넉하다(05 예제는 글 하나에 요청이 두 번 나감)."
    );
  }
};
