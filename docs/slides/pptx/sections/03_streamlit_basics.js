"use strict";
/** 3 Streamlit 기본 개념 (3-01 ~ 3-06) */
const path = require("path");
const { T, B, H, G } = require("./area");
const { makeBrowser } = require("./browser");

const REPO = path.join(__dirname, "../../../..");
const MEDIA = "docs/slides/deck/assets/media/lesson1";

module.exports = (d, SEC) => {
  const { HEX, TINT, M, R, px, PANEL, MONO } = d;

  // 2026-12-20 사용자가 시안 B(코드 | 결과 두 창)를 골라 3-02 ~ 3-05를 다시 짬. 왼쪽 밝은 편집기(py 탭, 노란 줄), 오른쪽 그린 브라우저.
  // 하단 띠·미션 상자·다음 단계·실행 확인·세션 띠·실험 뒤 할 일·참고 정답 줄은 노트(말로)로. 2-05·2-06과 같은 모양.
  const { browser } = makeBrowser(d);
  // 2026-12-21 사용자 요청: 3-02 · 3-03 · 3-05는 좌우 비 70:30, 브라우저 안 요소는 창 한가운데에 모음. 넓어진 만큼 코드 글자도 키움.
  const LW = (M.W - G) * 0.7;
  const editorBrowser = (s, code, items, lw, bO = {}) => {
    d.code(s, { x: M.L, y: T, w: lw, h: H, file: "app.py", light: true, tab: "py", ...code });
    browser(s, M.L + lw + G, T, M.R - M.L - lw - G, H, items, bO);
  };

  // ═════════ 3-01 Streamlit 다시 실행하기 ═════════
  // 2026-12-20 사용자 요청("페이지 2 전에 재실행 페이지", "uv run streamlit run app.py 재실행 안내"). 2-07과 같은 밝은 터미널.
  // 출력 문구는 그날 실제로 돌려 확인(You can now view your Streamlit app in your browser. / URL). 로그 줄은 뺌. 2026-12-23 config.toml(address = localhost)로 'Local URL'이 'URL'로 바뀌고 Network·External URL 줄이 없어져 다시 돌려 확인하고 고침.
  {
    const s = d.slide("3-01", "CONTENT", SEC);
    d.header(s, { kicker: "직접 작성: app.py · 준비", title: "Streamlit 다시 실행하기", subtitle: "앱이 꺼져 있으면 터미널에서 다시 실행합니다." });
    d.terminal(s, {
      x: M.L, y: T, w: M.W, h: H, size: 26, light: true, tab: "term", fromTop: true, prompt: "> ", name: "터미널 Streamlit 다시 실행",
      cmds: ["uv run streamlit run app.py"],
      out: ["", "  You can now view your Streamlit app in your browser.", "", "  URL: http://localhost:8501"],
    });
  }

  // ═════════ 3-02 파이썬 함수가 곧 웹 화면 부품 ═════════
  const APP_PY = ["import streamlit as st", "", 'st.title("Streamlit")', "", 'st.text("안녕하세요.")', "", 'if st.button("저를 눌러주세요!"):', "    st.balloons()"];
  {
    const s = d.slide("3-02", "CONTENT", SEC);
    d.header(s, { kicker: "직접 작성: app.py · Streamlit 기본 사용법", title: "파이썬 함수가 곧 웹 화면 부품입니다", subtitle: "위에서 아래로 부른 순서 그대로 웹 화면이 됩니다." });
    editorBrowser(s, { lines: APP_PY, size: 24, focus: [3, 5, 7], name: "코드 app.py" }, [{ title: "Streamlit" }, { text: "안녕하세요." }, { button: "저를 눌러주세요!" }, { balloons: true }], LW, { center: true });
  }

  // ═════════ 3-03 라이브코딩 1: 카운터 ═════════
  {
    const s = d.slide("3-03", "CONTENT", SEC);
    d.header(s, {
      kicker: "직접 작성: app.py · 라이브코딩 1",
      title: "`app.py`를 고쳐 버튼 카운터를 직접 작성해 봅시다",
      subtitle: "버튼을 여러 번 눌러 보세요. 숫자가 올라가나요?",
    });
    editorBrowser(s, { lines: ["import streamlit as st", "", "count = 0", "", 'if st.button("더하기"):', "    count += 1", "", 'st.write("카운트:", count)'], size: 24, name: "코드 app.py" }, [{ button: "더하기" }, { count: 1 }], LW, { scale: 1.5, center: true });
  }

  // ═════════ 3-04 원리 해부: 스크립트 전체를 다시 실행 ═════════
  {
    const s = d.slide("3-04", "CONTENT", SEC);
    d.header(s, {
      kicker: "원리 해부 · 반응형 프로그래밍",
      title: "왜 숫자가 1에서 멈출까? — 스크립트 전체를 다시 실행",
      subtitle: "버튼을 누르면 스크립트를 첫 줄부터 다시 읽습니다. 일반 변수는 매번 0으로 돌아갑니다.",
    });
    // 2026-12-20 시안 B: 오른쪽 단계 카드 네 개를 노트로 옮기고 모션 도해를 화면 너비로.
    // 2026-12-21 사용자가 모션 시안 5개 중 A(실행 줄 따라가기)를 골라 자리 표시 대신 넣음. 1920×780이라 본문 자리에 꼭 맞는다.
    d.video(s, {
      file: path.join(REPO, MEDIA, "rerun-variable-lines.mp4"), cover: path.join(REPO, MEDIA, "rerun-variable-lines.png"),
      x: M.L, y: T, w: M.W, h: (M.W * 780) / 1920, sec: 14, name: "모션 도해 M1 1막",
      alt: "더하기 버튼을 세 번 누르는 동안 코드가 첫 줄부터 다시 실행되어 변수 count가 매번 0으로 돌아갔다가 1이 되는 모습",
    });
  }

  // ═════════ 3-05 라이브코딩 2: st.session_state ═════════
  {
    const s = d.slide("3-05", "CONTENT", SEC);
    d.header(s, {
      kicker: "직접 작성: app.py · 라이브코딩 2",
      // 2026-12-21 사용자가 '세션 스테이트'로 시작하는 제목 다섯 개 중 1안을 고름. 그 전 부제의 할 일(노란 줄 고치기)은 노트로.
      title: "세션 스테이트로 숫자 기억하기",
      subtitle: "`count`를 `st.session_state`에 담고 버튼을 여러 번 눌러 보세요.",
    });
    editorBrowser(
      s,
      {
        size: 20, focus: [3, 4, 7, 9], name: "코드 app.py",
        lines: ["import streamlit as st", "", 'if "count" not in st.session_state:', "    st.session_state.count = 0", "", 'if st.button("더하기"):', "    st.session_state.count += 1", "", 'st.write("카운트:", st.session_state.count)'],
      },
      [{ button: "더하기" }, { count: 3 }], LW, { scale: 1.5, center: true }
    );
  }

  // ═════════ 3-06 Streamlit 기본 개념 핵심 요약 ═════════
  {
    const s = d.slide("3-06", "DARK", SEC);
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
    // 2026-12-21 사용자가 시안 10개 중 A(지금 모양에서 코드만 크게)를 고름. 초기값 비교 상자(0 → [])와 에코봇 예고 줄은 노트로.
    d.code(s, {
      x: PANEL.x + PANEL.padX, y: 2.95, w: PANEL.w - PANEL.padX * 2, h: 2.75, file: "기억할 두 줄", numbers: false, size: 34, lh: 1.9, border: true, name: "코드 핵심 패턴",
      lines: ['if "이름" not in st.session_state:', "    st.session_state.이름 = 초기값"],
    });
  }
};
