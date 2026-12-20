"use strict";
/** 3 Streamlit 기본 개념 (3-01 ~ 3-07) */
const { T, B, H, G } = require("./area");
const { makeBrowser } = require("./browser");

const MEDIA = "docs/slides/deck/assets/media/lesson1";

module.exports = (d, SEC) => {
  const { K, HEX, TINT, M, R, px, PANEL, MONO } = d;

  // 2026-12-20 사용자가 시안 B(코드 | 결과 두 창)를 골라 3-02 ~ 3-06을 다시 짬. 왼쪽 밝은 편집기(py 탭, 노란 줄), 오른쪽 그린 브라우저.
  // 하단 띠·미션 상자·다음 단계·실행 확인·세션 띠·실험 뒤 할 일·참고 정답 줄은 노트(말로)로. 2-05·2-06과 같은 모양.
  const { browser } = makeBrowser(d);
  const editorBrowser = (s, code, items, lw, bO = {}) => {
    d.code(s, { x: M.L, y: T, w: lw, h: H, file: "app.py", light: true, tab: "py", ...code });
    browser(s, M.L + lw + G, T, M.R - M.L - lw - G, H, items, bO);
  };

  // ═════════ 3-01 Streamlit 다시 실행하기 ═════════
  // 2026-12-20 사용자 요청("페이지 2 전에 재실행 페이지", "uv run streamlit run app.py 재실행 안내"). 2-07과 같은 밝은 터미널.
  // 출력 문구는 그날 실제로 돌려 확인(You can now view your Streamlit app in your browser. / Local URL). Network·External URL 줄과 로그 줄은 뺌.
  {
    const s = d.slide("3-01", "CONTENT", SEC);
    d.header(s, { kicker: "직접 작성: app.py · 준비", title: "Streamlit 다시 실행하기", subtitle: "앱이 꺼져 있으면 터미널에서 다시 실행합니다." });
    d.terminal(s, {
      x: M.L, y: T, w: M.W, h: H, size: 26, light: true, tab: "term", fromTop: true, prompt: "> ", name: "터미널 Streamlit 다시 실행",
      cmds: ["uv run streamlit run app.py"],
      out: ["", "  You can now view your Streamlit app in your browser.", "", "  Local URL: http://localhost:8501"],
    });
    s.addNotes(
      "[3-01 Streamlit 다시 실행하기] 2026-12-20 사용자 요청으로 넣은 장. 구간 3에서 app.py를 고치기 전에 앱이 켜져 있는지 확인한다.\n" +
        "말로: 구간 2에서 켠 앱이 그대로 돌고 있고 브라우저에 화면이 보이면 이 장은 건너뛴다. 터미널을 닫았거나 Ctrl + C로 껐다면 VS Code 터미널에서 uv run streamlit run app.py를 다시 친다(앞에 꼭 uv run). 브라우저가 저절로 열리지 않으면 주소창에 localhost:8501.\n" +
        "화면의 출력은 2026-12-20 맥에서 실제로 돌려 본 문구다(로그 줄과 Network URL·External URL 줄은 뺌). 처음 실행이 아니므로 Email 안내는 나오지 않는다."
    );
  }

  // ═════════ 3-02 파이썬 함수가 곧 웹 화면 부품 ═════════
  const APP_PY = ["import streamlit as st", "", 'st.title("Streamlit")', "", 'st.text("안녕하세요.")', "", 'if st.button("저를 눌러주세요!"):', "    st.balloons()"];
  {
    const s = d.slide("3-02", "CONTENT", SEC);
    d.header(s, { kicker: "직접 작성: app.py · Streamlit 기본 사용법", title: "파이썬 함수가 곧 웹 화면 부품입니다", subtitle: "위에서 아래로 부른 순서 그대로 웹 화면이 됩니다." });
    editorBrowser(s, { lines: APP_PY, size: 18, focus: [3, 5, 7], name: "코드 app.py" }, [{ title: "Streamlit" }, { text: "안녕하세요." }, { button: "저를 눌러주세요!" }, { balloons: true }], 6.0);
    s.addNotes(
      "[3-02 직접 작성: app.py] 서버를 켜 둔 채(Always rerun, 켜는 방법은 3-03 노트) app.py를 직접 고쳐 타이핑하는 구간의 시작.\n" +
        "핵심(말로, 화면에는 없음, 2026-12-20 시안 B로 하단 띠를 빼고 줄인 말을 부제로): HTML 없이 파이썬 함수를 위에서 아래로 부른 순서 그대로 웹 화면이 됩니다.\n" +
        "화면의 브라우저는 그림이다. 노란 줄(st.title · st.text · st.button)과 오른쪽 화면 요소를 손으로 짚으며 잇는다.\n" +
        "정적 도해 S3(파이썬 함수 ↔ 웹 화면 1:1 대응도, 2026-12-20 화면의 자리 표시를 빼고 그린 브라우저로 대신함): app.py의 함수 호출(st.title, st.text, st.button, st.balloons)과 브라우저 화면 요소를 잇는 선. 만들면 두 창 사이에 긋는다.\n" +
        "옛 3-02 미션(말로, 2026-12-20 사용자 요청으로 장을 지움): 제목과 인사말을 내 이름으로 바꿔 보세요. st.title · st.text · st.button 안의 문자열을 바꾸고 Ctrl + S로 저장하면 화면에 바로 반영된다(예: 나의 첫 앱 / 안녕하세요, 저는 ○○입니다. / 풍선 날리기).\n" +
        "다음 단계(말로, 옛 3-02에서 옮김): 버튼을 누를 때만 왜 if st.button(...): 안쪽의 풍선이 날아갈까요? 이제 숫자를 세는 카운터를 만들어 보겠습니다."
    );
  }

  // ═════════ 3-03 라이브코딩 1: 카운터 ═════════
  {
    const s = d.slide("3-03", "CONTENT", SEC);
    d.header(s, {
      kicker: "직접 작성: app.py · 라이브코딩 1",
      title: "`app.py`를 고쳐 버튼 카운터를 직접 작성해 봅시다",
      subtitle: "버튼을 여러 번 눌러 보세요. 숫자가 올라가나요?",
    });
    editorBrowser(s, { lines: ["import streamlit as st", "", "count = 0", "", 'if st.button("더하기"):', "    count += 1", "", 'st.write("카운트:", count)'], size: 20, name: "코드 app.py" }, [{ button: "더하기" }, { count: 1 }], 6.6, { scale: 1.3 });
    s.addNotes(
      "[3-03 라이브코딩 1] app.py를 덮어쓰고 Ctrl + S. 참고 정답: examples/01_counter/inmemory_counter.py. 실행 확인: “더하기” 버튼을 여러 번 눌러도 카운트가 1에서 멈춘다.\n" +
        "화면(2026-12-20 시안 B): 오른쪽 브라우저는 여러 번 누른 뒤에도 '카운트: 1'에 멈춘 모습(그림).\n" +
        "옛 화면(말로, 2026-12-20 시안 B로 화면에서 뺌): 옛 부제 '버튼을 누르면 숫자가 올라가는 카운터?' / 실행 확인 상자 '브라우저에서 \"더하기\" 버튼을 여러 번 눌러 보기 → 아무리 눌러도 카운트가 1에서 멈춤!' / 아래 줄 'app.py 덮어쓰기 후 Ctrl + S · 참고 정답: examples/01_counter/inmemory_counter.py'.\n" +
        "Always rerun 켜기(말로, 화면에는 없음, 2026-12-20 사용자 요청으로 옛 2-10 'Always rerun 켜기' 장을 지우고 처음 저장하는 장 노트로 옮김. 같은 날 미션 장(옛 3-02)을 지워 카운터 장으로 다시 옮김. 사용자: 실질적으로 코드를 고치는 건 구간 3부터): " +
        "처음 저장하면 브라우저 오른쪽 위에 Rerun · Always rerun 단추가 나타난다 → Always rerun 클릭. 이제 에코봇까지는 터미널을 건드리지 않고 app.py만 고쳐 저장(Ctrl + S)하며 바로 결과를 확인한다. " +
        "주의: Always rerun은 지금 열린 탭에만 적용된다. 새로고침(F5)·새 탭·서버 재시작 뒤에 저장했는데 화면이 그대로면 오른쪽 위에서 다시 누른다(3-06과 이어짐).\n" +
        "옛 2-10 확대 화면 캡처: docs/slides/deck/assets/media/lesson1/always-rerun.png"
    );
  }

  // ═════════ 3-04 원리 해부: 스크립트 전체 재실행 ═════════
  {
    const s = d.slide("3-04", "CONTENT", SEC);
    d.header(s, {
      kicker: "원리 해부 · 반응형 프로그래밍",
      title: "왜 숫자가 1에서 멈출까? — 스크립트 전체 재실행",
      subtitle: "버튼을 누르면 스크립트를 첫 줄부터 다시 읽습니다. 일반 변수는 매번 0으로 돌아갑니다.",
    });
    // 2026-12-20 시안 B: 오른쪽 단계 카드 네 개를 노트로 옮기고 모션 도해를 화면 너비로.
    d.placeholder(s, {
      kind: "motion", id: "M1 1막", x: M.L, y: T, w: M.W, h: H,
      title: "왜 카운트가 1에서 멈출까?",
      name: "`rerun-variable`",
      desc: ["버튼을 누를 때마다 실행 흐름이 첫 줄 `count = 0`을", "다시 지나며 `0 → 1`이 되풀이됨"],
      note: "핵심 문구: 버튼을 누르면 첫 줄부터 다시 실행되어 일반 변수는 0으로 돌아갑니다.",
    });
    s.addNotes(
      "[3-04 원리 해부]\n" +
        "핵심(말로, 화면에는 없음, 2026-12-20 시안 B로 오른쪽 단계 카드 네 개를 노트로 옮김): ① 버튼을 누르면 Streamlit은 스크립트 전체를 맨 위 첫 줄부터 다시 실행합니다. ② count = 0이 다시 실행되어 숫자가 매번 0으로 돌아갑니다. ③ 방금 눌린 실행에서만 st.button(\"더하기\")가 True가 되어 1이 더해집니다. ④ 다시 눌러도 똑같이 0 → 1이 반복됩니다.\n" +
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
    editorBrowser(
      s,
      {
        size: 16, focus: [3, 4, 7, 9], name: "코드 app.py",
        lines: ["import streamlit as st", "", 'if "count" not in st.session_state:', "    st.session_state.count = 0", "", 'if st.button("더하기"):', "    st.session_state.count += 1", "", 'st.write("카운트:", st.session_state.count)'],
      },
      [{ button: "더하기" }, { count: 3 }], 8.0, { scale: 1.1 }
    );
    s.addNotes(
      "(말로) 카운터 코드에서 세 군데만 바꿉니다.\n" +
      "[3-05 라이브코딩 2] 바뀌는 3곳: ① 아직 저장소에 없을 때(맨 처음 한 번만) 0으로 만들기 ② 저장소 값 1 증가 ③ 저장소 값 출력. 참고 정답: examples/01_counter/session_counter.py\n" +
        "화면(2026-12-20 시안 B): 코드의 '# 변경 ①②③' 주석 세 줄은 빼고 노란 줄로 대신한다(주석은 말로). 오른쪽 브라우저는 세 번 누른 뒤 '카운트: 3'(그림). 참고 정답 줄과 코드 머리 '바뀌는 줄을 노랗게 표시'도 화면에서 뺌.\n" +
        "자리 표시 M1 2막(모션 도해 rerun-session-state, 2026-12-20 시안 B로 화면의 자리 표시를 빼고 노트로. 영상을 띄워 보여 줄 수 있다): if \"count\" not in st.session_state: 조건 덕분에 두 번째 실행부터 초기화 줄을 건너뛰고 숫자가 1 → 2 → 3으로 누적된다. 핵심 문구 = st.session_state에 둔 값은 재실행해도 사라지지 않습니다.\n" +
        `이미 있는 파일 ${MEDIA}/rerun-session-state.mp4`
    );
  }

  // ═════════ 3-06 실험과 확인 ═════════
  {
    const s = d.slide("3-06", "CONTENT", SEC);
    d.header(s, {
      kicker: "실험과 확인 · 직접 확인 2가지",
      title: "언제까지 기억하고 언제 지워질까?",
      subtitle: "카운터를 몇 번 올려 둔 뒤 새로고침과 새 탭을 해 봅니다.",
    });
    const cw = (M.W - G) / 2, ch = 0.42, bh = H - ch;
    const cap = (x, text) => d.txt(s, text, { x, y: T, w: cw, h: 0.34, size: 15, bold: true, color: K.ink, valign: "middle" });
    cap(M.L, "① 새로고침(F5)");
    browser(s, M.L, T + ch, cw, bh, [{ button: "더하기" }, { count: 0 }], { scale: 1.1 });
    const rx = M.L + cw + G;
    cap(rx, "② 새 탭에서 localhost:8501");
    const hh = (bh - 0.18) / 2;
    browser(s, rx, T + ch, cw, hh, [{ button: "더하기" }, { count: 3 }], { scale: 0.72 });
    browser(s, rx, T + ch + hh + 0.18, cw, hh, [{ button: "더하기" }, { count: 0 }], { scale: 0.72 });
    s.addNotes(
      "[3-06 실험과 확인] 수강생 직접 확인 2가지: ① 새로고침(F5) → 새 세션이 시작되어 카운트가 0 ② 새 탭 → 먼저 열어 둔 탭 숫자는 그대로, 새 탭은 0부터 따로. 세션(Session) = 브라우저 탭 하나가 앱에 접속해 있는 동안 유지되는 단위. 실험 뒤에는 새 탭을 닫고 원래 탭으로 돌아오며, Always rerun이 풀렸는지 확인한다.\n" +
        "화면(2026-12-20 시안 B): 왼쪽 = 새로고침 뒤 카운트 0. 오른쪽 위 = 원래 탭(3 그대로), 오른쪽 아래 = 새 탭(0부터). 모두 그림.\n" +
        "옛 화면(말로, 2026-12-20 시안 B로 화면에서 뺌): 옛 부제 '카운터를 몇 번 올려 둔 뒤 두 가지를 직접 해 봅니다.' / 카드 결과 배지 '카운트 → 0', '탭마다 따로' / 세션(Session) 띠 '브라우저 탭 하나가 앱에 접속해 있는 동안 유지되는 단위' / 실험 뒤 할 일 '새 탭은 닫고 원래 탭으로 돌아옵니다. 새로고침으로 Always rerun도 풀렸으므로, 다음에 저장했을 때 화면이 그대로면 오른쪽 위 Always rerun을 다시 누릅니다.'"
    );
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
