"use strict";
/** 3 Streamlit 기본 개념 (3-01 ~ 3-07) */
const { T, B, H, G } = require("./area");

const MEDIA = "docs/slides/deck/assets/media/lesson1";

module.exports = (d, SEC) => {
  const { K, HEX, TINT, M, R, px, PANEL, MONO } = d;

  // ═════════ 3-01 파이썬 함수가 곧 웹 화면 부품 ═════════
  const APP_PY = ["import streamlit as st", "", 'st.title("Streamlit")', "", 'st.text("안녕하세요.")', "", 'if st.button("저를 눌러주세요!"):', "    st.balloons()"];
  {
    const s = d.slide("3-01", "CONTENT", SEC);
    d.header(s, { kicker: "직접 작성: app.py · Streamlit 기본 사용법", title: "파이썬 함수가 곧 웹 화면 부품입니다" });
    const h2 = 0.66;
    const h1 = H - h2 - 0.22;
    const lw = 5.75;
    d.code(s, { x: M.L, y: T, w: lw, h: h1, file: "app.py", lines: APP_PY, size: 16.5, name: "코드 app.py" });
    const rx = M.L + lw + G;
    d.placeholder(s, {
      kind: "static", id: "S3", x: rx, y: T, w: M.R - rx, h: h1,
      title: "파이썬 함수 ↔ 웹 화면 1:1 대응도",
      desc: "`st.title` · `st.text` · `st.button` · `st.balloons` 호출과 브라우저에 그려진 화면 요소를 하나씩 잇기",
      note: "위에서 아래로 적은 함수 호출이 곧 화면 구성",
    });
    d.keyStrip(s, { x: M.L, y: B - h2, w: M.W, h: h2, label: "핵심", body: "HTML 없이 파이썬 함수를 **위에서 아래로 부른 순서 그대로** 웹 화면이 됩니다." });
    s.addNotes(
      "[3-01 직접 작성: app.py] 서버를 켜 둔 채(Always rerun, 켜는 방법은 3-02 노트) app.py를 직접 고쳐 타이핑하는 구간의 시작.\n" +
        "자리 표시 S3(정적 도해): 파이썬 함수 ↔ 웹 화면 1:1 대응도. app.py의 함수 호출(st.title, st.text, st.button, st.balloons)과 실제 브라우저에 그려진 각 화면 요소 사이의 1:1 대응 관계. 위에서 아래로 적은 파이썬 함수 호출이 곧 화면 구성임을 보여 준다."
    );
  }

  // ═════════ 3-02 미션 ═════════
  {
    const s = d.slide("3-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "직접 작성: app.py · 미션",
      title: "제목과 인사말을 내 이름으로 바꿔 보세요",
      subtitle: "문자열을 바꾸고 `Ctrl + S`로 저장하면 화면에 바로 반영됩니다.",
    });
    const h2 = 1.25;
    const h1 = H - h2 - 0.24;
    const lw = 6.3;
    d.code(s, { x: M.L, y: T, w: lw, h: h1, file: "app.py", lines: APP_PY, focus: [3, 5, 7], size: 15, name: "코드 app.py" });
    const rx = M.L + lw + G;
    const rw = M.R - rx;
    d.box(s, { x: rx, y: T, w: rw, h: h1, fill: TINT.green.bg, line: null, radius: R.xl });
    d.badge(s, "미션", { x: rx + 0.3, y: T + 0.3, tone: "green", fill: HEX.canvas });
    d.txt(
      s,
      [
        { t: "문자열을 자유롭게 바꾸고 `Ctrl + S`로 자동 반영 확인", size: 16.5, bold: true, color: K.ink },
        { t: "`st.title(...)`  제목", size: 15, gap: 12 },
        { t: "`st.text(...)`  인사말", size: 15, gap: 5 },
        { t: "`st.button(...)`  버튼 글자", size: 15, gap: 5 },
      ],
      { x: rx + 0.3, y: T + 0.3 + px(28) + 0.2, w: rw - 0.6, h: h1 - 0.3 - px(28) - 0.4, codeBg: HEX.canvas, lh: 1.45 }
    );
    d.callout(s, {
      tone: "blue", label: "다음 단계", x: M.L, y: B - h2, w: M.W, h: h2, size: 16.5,
      body: "버튼을 누를 때만 왜 `if st.button(...):` 안쪽의 풍선이 날아갈까요? 이제 숫자를 세는 카운터를 만들어 보겠습니다.",
    });
    s.addNotes(
      "[3-02 미션] st.title(...), st.text(...), st.button(...) 안의 문자열을 자유롭게 바꾸고 Ctrl + S로 자동 반영을 확인한다. 다음 단계 연결 질문으로 카운터로 넘어간다.\n" +
        "Always rerun 켜기(말로, 화면에는 없음, 2026-12-20 사용자 요청으로 옛 2-10 'Always rerun 켜기' 장을 지우고 처음 저장하는 이 장 노트로 옮김. 사용자: 실질적으로 코드를 고치는 건 구간 3부터): " +
        "처음 저장하면 브라우저 오른쪽 위에 Rerun · Always rerun 단추가 나타난다 → Always rerun 클릭. 이제 에코봇까지는 터미널을 건드리지 않고 app.py만 고쳐 저장(Ctrl + S)하며 바로 결과를 확인한다. " +
        "주의: Always rerun은 지금 열린 탭에만 적용된다. 새로고침(F5)·새 탭·서버 재시작 뒤에 저장했는데 화면이 그대로면 오른쪽 위에서 다시 누른다(3-06 주의 상자와 이어짐).\n" +
        "옛 2-10 확대 화면 캡처: docs/slides/deck/assets/media/lesson1/always-rerun.png"
    );
  }

  // ═════════ 3-03 라이브코딩 1: 카운터 ═════════
  {
    const s = d.slide("3-03", "CONTENT", SEC);
    d.header(s, {
      kicker: "직접 작성: app.py · 라이브코딩 1",
      title: "`app.py`를 고쳐 버튼 카운터를 직접 작성해 봅시다",
      subtitle: "버튼을 누르면 숫자가 올라가는 카운터?",
    });
    const h2 = 0.56;
    const h1 = H - h2 - 0.2;
    const lw = 6.75;
    d.code(s, {
      x: M.L, y: T, w: lw, h: h1, file: "app.py", size: 16.5, name: "코드 app.py",
      lines: ["import streamlit as st", "", "count = 0", "", 'if st.button("더하기"):', "    count += 1", "", 'st.write("카운트:", count)'],
    });
    const rx = M.L + lw + G;
    const rw = M.R - rx;
    d.box(s, { x: rx, y: T, w: rw, h: h1 });
    d.badge(s, "실행 확인", { x: rx + 0.3, y: T + 0.3, tone: "blue" });
    d.txt(s, "브라우저에서 `\"더하기\"` 버튼을 여러 번 눌러 보기", { x: rx + 0.3, y: T + 0.78, w: rw - 0.6, h: 0.7, size: 15 });
    d.txt(s, [{ t: [{ text: "카운트: ", options: { fontSize: 24, bold: true, color: K.slate } }, { text: "1", options: { fontSize: 54, bold: true, color: K.crimson } }], lh: 1.2 }], { x: rx + 0.3, y: T + 1.5, w: rw - 0.6, h: 1.2, valign: "middle" });
    const sh = 0.78;
    d.box(s, { x: rx + 0.3, y: T + h1 - 0.3 - sh, w: rw - 0.6, h: sh, fill: TINT.red.bg, line: null, radius: R.lg });
    d.txt(s, "아무리 눌러도 카운트가 `1`에서 멈춤!", { x: rx + 0.5, y: T + h1 - 0.3 - sh, w: rw - 1.0, h: sh, size: 16.5, bold: true, color: HEX.kickerRed, boldColor: HEX.kickerRed, codeBg: HEX.canvas, valign: "middle" });
    d.box(s, { x: M.L, y: B - h2, w: M.W, h: h2, fill: K.surface, radius: R.lg });
    d.txt(s, "`app.py` 덮어쓰기 후 `Ctrl + S`  ·  참고 정답: `examples/01_counter/inmemory_counter.py`", { x: M.L + 0.25, y: B - h2, w: M.W - 0.5, h: h2, size: 13.5, color: K.slate, codeBg: HEX.canvas, valign: "middle" });
    s.addNotes("[3-03 라이브코딩 1] app.py를 덮어쓰고 Ctrl + S. 참고 정답: examples/01_counter/inmemory_counter.py. 실행 확인: “더하기” 버튼을 여러 번 눌러도 카운트가 1에서 멈춘다.");
  }

  // ═════════ 3-04 원리 해부: 스크립트 전체 재실행 ═════════
  {
    const s = d.slide("3-04", "CONTENT", SEC);
    d.header(s, {
      kicker: "원리 해부 · 반응형 프로그래밍",
      title: "왜 숫자가 1에서 멈출까? — 스크립트 전체 재실행",
      subtitle: "버튼을 누르면 스크립트를 첫 줄부터 다시 읽습니다. 일반 변수는 매번 0으로 돌아갑니다.",
    });
    const h1 = H;
    const lw = 5.95;
    d.placeholder(s, {
      kind: "motion", id: "M1 1막", x: M.L, y: T, w: lw, h: h1,
      title: "왜 카운트가 1에서 멈출까?",
      name: "`rerun-variable`",
      desc: ["버튼을 누를 때마다 실행 흐름이 첫 줄 `count = 0`을", "다시 지나며 `0 → 1`이 되풀이됨"],
      note: "핵심 문구: 버튼을 누르면 첫 줄부터 다시 실행되어 일반 변수는 0으로 돌아갑니다.",
    });
    const rx = M.L + lw + G;
    const rw = M.R - rx;
    const sg = 0.1;
    const sh = (h1 - sg * 3) / 4;
    [
      ["버튼을 누르면 Streamlit은 스크립트", "**전체를 맨 위 첫 줄부터** 다시 실행합니다."],
      "`count = 0`이 다시 실행되어 숫자가 매번 `0`으로 돌아갑니다.",
      ["방금 눌린 실행에서만 `st.button(\"더하기\")`가", "`True`가 되어 `1`이 더해집니다."],
      "다시 눌러도 똑같이 `0 → 1`이 반복됩니다.",
    ].forEach((main, i) => d.step(s, { no: i + 1, x: rx, y: T + i * (sh + sg), w: rw, h: sh, main, size: 16 }));
    s.addNotes(
      "[3-04 원리 해부]\n" +
        "자리 표시 M1 1막(모션 도해 rerun-variable): 요소 = 카운터 코드 4줄(실행 위치 표시), 일반 변수 count, ‘더하기’ 버튼과 출력 숫자. 동작 = 버튼을 두 번 누를 때마다 실행 흐름이 첫 줄 count = 0을 다시 지나며 숫자가 1 → 0 → 1로 초기화된다. 핵심 문구 = 버튼을 누르면 첫 줄부터 다시 실행되어 일반 변수는 0으로 돌아갑니다.\n" +
        `이미 있는 파일 ${MEDIA}/rerun-variable.mp4`
    );
  }

  // ═════════ 3-05 라이브코딩 2: st.session_state ═════════
  {
    const s = d.slide("3-05", "CONTENT", SEC);
    d.header(s, {
      kicker: "직접 작성: app.py · 라이브코딩 2",
      title: "재실행을 버티는 저장소, `st.session_state`",
      subtitle: "처음 한 번만 만들어 `st.session_state`에 두면, 재실행해도 값이 남아 있습니다.",
    });
    const hRef = 0.3;
    const h1 = H - hRef - 0.1;
    const lw = 8.2;
    d.code(s, {
      x: M.L, y: T, w: lw, h: h1, file: "app.py", right: "바뀌는 줄을 노랗게 표시", focus: [3, 4, 5, 8, 10], size: 13.5, lh: 2, name: "코드 app.py",
      lines: [
        "import streamlit as st",
        "",
        "# 변경 ①: 아직 저장소에 없을 때(맨 처음 한 번만) 0으로 만들기",
        'if "count" not in st.session_state:',
        "    st.session_state.count = 0",
        "",
        'if st.button("더하기"):',
        "    st.session_state.count += 1  # 변경 ②: 저장소 값 1 증가",
        "",
        'st.write("카운트:", st.session_state.count)  # 변경 ③: 저장소 값 출력',
      ],
    });
    d.txt(s, "참고 정답: `examples/01_counter/session_counter.py`", { x: M.L, y: T + h1 + 0.1, w: lw, h: hRef, size: 13.5, color: K.slate, valign: "middle" });
    const rx = M.L + lw + G;
    d.placeholder(s, {
      kind: "motion", id: "M1 2막", x: rx, y: T, w: M.R - rx, h: h1 + 0.1 + hRef,
      title: "재실행해도 남는 값",
      name: "`rerun-session-state`",
      desc: "두 번째 실행부터 초기화 줄을 건너뛰어 `1 → 2 → 3`으로 쌓임",
    });
    s.addNotes(
      "(말로) 카운터 코드에서 세 군데만 바꿉니다.\n" +
      "[3-05 라이브코딩 2] 바뀌는 3곳: ① 아직 저장소에 없을 때(맨 처음 한 번만) 0으로 만들기 ② 저장소 값 1 증가 ③ 저장소 값 출력. 참고 정답: examples/01_counter/session_counter.py\n" +
        "자리 표시 M1 2막(모션 도해 rerun-session-state): if \"count\" not in st.session_state: 조건 덕분에 두 번째 실행부터 초기화 줄을 건너뛰고 숫자가 1 → 2 → 3으로 누적된다. 핵심 문구 = st.session_state에 둔 값은 재실행해도 사라지지 않습니다.\n" +
        `이미 있는 파일 ${MEDIA}/rerun-session-state.mp4`
    );
  }

  // ═════════ 3-06 실험과 확인 ═════════
  {
    const s = d.slide("3-06", "CONTENT", SEC);
    d.header(s, {
      kicker: "실험과 확인 · 직접 확인 2가지",
      title: "언제까지 기억하고 언제 지워질까?",
      subtitle: "카운터를 몇 번 올려 둔 뒤 두 가지를 직접 해 봅니다.",
    });
    const gap = 0.22;
    const h2 = 0.7, h3 = 1.08;
    const h1 = H - h2 - h3 - gap * 2;
    const cw = (M.W - G) / 2;
    const cards = [
      { no: 1, title: "브라우저 새로고침(`F5`)", body: "새 세션이 시작되므로 카운트가 `0`으로 돌아감", result: "카운트 → 0", tone: "red" },
      { no: 2, title: "새 탭에서 `http://localhost:8501` 열기", body: "먼저 열어 둔 탭 숫자는 그대로 남고, 새 탭은 `0`부터 따로 셈", result: "탭마다 따로", tone: "blue" },
    ];
    cards.forEach((c, i) => {
      const x = M.L + i * (cw + G);
      d.box(s, { x, y: T, w: cw, h: h1 });
      const bs = px(44);
      s.addText([{ text: String(c.no), options: { fontSize: 18, bold: true, color: TINT.blue.fg } }], { shape: d.shapes.round, rectRadius: R.lg, x: x + 0.3, y: T + 0.3, w: bs, h: bs, fill: { color: TINT.blue.bg }, line: { type: "none" }, margin: 0, align: "center", valign: "middle" });
      d.badge(s, c.result, { right: x + cw - 0.3, y: T + 0.3 + (bs - px(28)) / 2, tone: c.tone });
      d.txt(s, [{ t: c.title, size: 18, bold: true, color: K.ink }, { t: c.body, size: 15, gap: 8 }], { x: x + 0.3, y: T + 0.3 + bs + 0.2, w: cw - 0.6, h: h1 - 0.3 - bs - 0.2 - 0.2, lh: 1.42 });
    });
    const y2 = T + h1 + gap;
    d.keyStrip(s, { x: M.L, y: y2, w: M.W, h: h2, label: "세션(Session)", body: "브라우저 탭 하나가 앱에 접속해 있는 동안 유지되는 단위" });
    d.callout(s, {
      tone: "orange", label: "실험 뒤 할 일", x: M.L, y: y2 + h2 + gap, w: M.W, h: h3,
      body: "새 탭은 닫고 원래 탭으로 돌아옵니다. 새로고침으로 `Always rerun`도 풀렸으므로, 다음에 저장했을 때 화면이 그대로면 오른쪽 위 `Always rerun`을 다시 누릅니다.",
    });
    s.addNotes("[3-06 실험과 확인] 수강생 직접 확인 2가지: ① 새로고침(F5) → 새 세션이 시작되어 카운트가 0 ② 새 탭 → 먼저 열어 둔 탭 숫자는 그대로, 새 탭은 0부터 따로. 세션(Session) = 브라우저 탭 하나가 앱에 접속해 있는 동안 유지되는 단위. 실험 뒤에는 새 탭을 닫고 원래 탭으로 돌아오며, Always rerun이 풀렸는지 확인한다.");
  }

  // ═════════ 3-07 Streamlit 기본 개념 핵심 요약 ═════════
  {
    const s = d.slide("3-07", "DARK", SEC);
    s.addText("정리 · Streamlit 기본 개념 핵심 요약", { placeholder: "kicker" });
    s.addText(
      [
        { text: "Streamlit은 매번 ", options: { lineSpacing: 42 } },
        { text: "처음부터 다시", options: { color: HEX.kickerRose } },
        { text: " 그립니다.", options: { breakLine: true } },
        { text: "남겨 둘 값만 ", options: { lineSpacing: 42 } },
        { text: "st.session_state", options: { fontFace: MONO, color: HEX.synCli } },
        { text: "에 담습니다." },
      ],
      { placeholder: "title" }
    );
    const x0 = PANEL.x + PANEL.padX;
    const w0 = PANEL.w - PANEL.padX * 2;
    const yc = 2.95;
    const hc = 1.72;
    const cw = 7.3;
    d.code(s, { x: x0, y: yc, w: cw, h: hc, file: "기억할 핵심 패턴 두 줄", numbers: false, size: 20, border: true, lines: ['if "이름" not in st.session_state:', "    st.session_state.이름 = 초기값"], name: "코드 핵심 패턴" });
    // 초기값: 카운터 0 → 에코봇 []
    const ax = x0 + cw + 0.3;
    const aw = (w0 - cw - 0.3 - 0.5) / 2;
    [
      { label: "카운터", value: "0", sub: "초기값에 숫자" },
      { label: "에코봇 · 대화 기록", value: "[]", sub: "초기값에 빈 리스트" },
    ].forEach((c, i) => {
      const x = ax + i * (aw + 0.5);
      d.box(s, { x, y: yc, w: aw, h: hc, fill: HEX.codeBg, line: HEX.darkRing });
      d.txt(s, [{ t: [{ text: c.label, options: { fontSize: 11.5, bold: true, color: HEX.onDarkMuted } }], align: "center" }], { x, y: yc + 0.18, w: aw, h: 0.26, valign: "middle" });
      d.txt(s, [{ t: [{ text: c.value, options: { fontSize: 36, bold: true, fontFace: MONO, color: i === 0 ? HEX.onDark : HEX.synLit } }], align: "center", lh: 1.15 }], { x, y: yc + 0.46, w: aw, h: 0.72, valign: "middle" });
      d.txt(s, [{ t: [{ text: c.sub, options: { fontSize: 13.5, color: HEX.onDarkMuted } }], align: "center" }], { x, y: yc + 1.2, w: aw, h: 0.32, valign: "middle" });
    });
    d.txt(s, [{ t: [{ text: "→", options: { fontSize: 22.5, bold: true, color: HEX.steel } }], align: "center" }], { x: ax + aw, y: yc, w: 0.5, h: hc, valign: "middle" });
    // 에코봇 예고
    const yp = yc + hc + 0.5;
    const bw = d.badge(s, "에코봇 예고", { x: x0, y: yp + 0.03, fill: HEX.codeBg, color: HEX.kickerRose, line: HEX.darkRing });
    d.txt(s, "숫자(`0`) 대신 빈 리스트(`[]`)를 넣어 두면 지금까지 나눈 대화를 차곡차곡 담아 둘 수 있습니다!", { x: x0 + bw + 0.2, y: yp - 0.08, w: w0 - bw - 0.2, h: 0.55, size: 16.5, color: HEX.onDark, codeBg: null, codeColor: HEX.synCli, valign: "middle" });
    s.addNotes("[3-07 Streamlit 기본 개념 핵심 요약] 기억할 핵심 패턴 두 줄: if \"이름\" not in st.session_state: / st.session_state.이름 = 초기값. 에코봇 예고: 숫자(0) 대신 빈 리스트([])를 넣어 두면 지금까지 나눈 대화를 차곡차곡 담아 둘 수 있다.");
  }
};
