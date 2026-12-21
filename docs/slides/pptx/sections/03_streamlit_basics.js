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
    editorBrowser(s, { lines: APP_PY, size: 24, focus: [3, 5, 7], name: "코드 app.py" }, [{ title: "Streamlit" }, { text: "안녕하세요." }, { button: "저를 눌러주세요!" }, { balloons: true }], LW, { center: true });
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
    editorBrowser(s, { lines: ["import streamlit as st", "", "count = 0", "", 'if st.button("더하기"):', "    count += 1", "", 'st.write("카운트:", count)'], size: 24, name: "코드 app.py" }, [{ button: "더하기" }, { count: 1 }], LW, { scale: 1.5, center: true });
    s.addNotes(
      "[3-03 라이브코딩 1] app.py를 덮어쓰고 Ctrl + S. 참고 정답: examples/01_counter/inmemory_counter.py. 실행 확인: “더하기” 버튼을 여러 번 눌러도 카운트가 1에서 멈춘다.\n" +
        "화면(2026-12-20 시안 B): 오른쪽 브라우저는 여러 번 누른 뒤에도 '카운트: 1'에 멈춘 모습(그림).\n" +
        "옛 화면(말로, 2026-12-20 시안 B로 화면에서 뺌): 옛 부제 '버튼을 누르면 숫자가 올라가는 카운터?' / 실행 확인 상자 '브라우저에서 \"더하기\" 버튼을 여러 번 눌러 보기 → 아무리 눌러도 카운트가 1에서 멈춤!' / 아래 줄 'app.py 덮어쓰기 후 Ctrl + S · 참고 정답: examples/01_counter/inmemory_counter.py'.\n" +
        "Always rerun 켜기(말로, 화면에는 없음, 2026-12-20 사용자 요청으로 옛 2-10 'Always rerun 켜기' 장을 지우고 처음 저장하는 장 노트로 옮김. 같은 날 미션 장(옛 3-02)을 지워 카운터 장으로 다시 옮김. 사용자: 실질적으로 코드를 고치는 건 구간 3부터): " +
        "처음 저장하면 브라우저 오른쪽 위에 Rerun · Always rerun 단추가 나타난다 → Always rerun 클릭. 이제 에코봇까지는 터미널을 건드리지 않고 app.py만 고쳐 저장(Ctrl + S)하며 바로 결과를 확인한다. " +
        "주의: Always rerun은 지금 열린 탭에만 적용된다. 새로고침(F5)·새 탭·서버 재시작 뒤에 저장했는데 화면이 그대로면 오른쪽 위에서 다시 누른다(3-05 끝의 새로고침 확인과 이어짐).\n" +
        "옛 2-10 확대 화면 캡처: docs/slides/deck/assets/media/lesson1/always-rerun.png"
    );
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
    s.addNotes(
      "[3-04 원리 해부]\n" +
        "핵심(말로, 화면에는 없음, 2026-12-20 시안 B로 오른쪽 단계 카드 네 개를 노트로 옮김): ① 버튼을 누르면 Streamlit은 스크립트 전체를 맨 위 첫 줄부터 다시 실행합니다. ② count = 0이 다시 실행되어 숫자가 매번 0으로 돌아갑니다. ③ 방금 눌린 실행에서만 st.button(\"더하기\")가 True가 되어 1이 더해집니다. ④ 다시 눌러도 똑같이 0 → 1이 반복됩니다.\n" +
        "영상(모션 도해 M1 1막, 14초, 소리 없음): 다음(클릭·화살표)을 누르면 시작하고, 재생 중 영상을 누르면 멈춘다. 4쪽과 같은 코드에서 노란 띠가 실행 중인 줄이다.\n" +
        "짚을 곳: 첫 번째 누름은 천천히 0 → 1. 두 번째 누름에서 빨간 화살표가 첫 줄로 돌아가고 3번째 줄 count = 0이 빨갛게 켜질 때 '1이 다시 0이 되었다'고 말한다. 세 번째는 같은 흐름을 빠르게 되풀이한다. 마지막 장면에서 멈춘다.\n" +
        `영상 파일 ${MEDIA}/rerun-variable-lines.mp4 (다른 모양: ${MEDIA}/rerun-variable.mp4)`
    );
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
    s.addNotes(
      "핵심(말로, 화면에는 없음, 2026-12-21 옛 제목·부제): st.session_state는 다시 실행되어도 지워지지 않는 저장소입니다. 처음 한 번만 만들어 st.session_state에 두면, 다시 실행되어도 값이 남아 있습니다.\n" +
      "(말로) 카운터 코드에서 세 군데만 바꿉니다. 노란 줄을 고치고 버튼을 여러 번 눌러 보세요. 이번에는 숫자가 올라가나요?\n" +
      "[3-05 라이브코딩 2] 바뀌는 3곳: ① 아직 저장소에 없을 때(맨 처음 한 번만) 0으로 만들기 ② 저장소 값 1 증가 ③ 저장소 값 출력. 참고 정답: examples/01_counter/session_counter.py\n" +
        "화면(2026-12-20 시안 B): 코드의 '# 변경 ①②③' 주석 세 줄은 빼고 노란 줄로 대신한다(주석은 말로). 오른쪽 브라우저는 세 번 누른 뒤 '카운트: 3'(그림). 참고 정답 줄과 코드 머리 '바뀌는 줄을 노랗게 표시'도 화면에서 뺌.\n" +
        "자리 표시 M1 2막(모션 도해 rerun-session-state, 2026-12-20 시안 B로 화면의 자리 표시를 빼고 노트로. 영상을 띄워 보여 줄 수 있다): if \"count\" not in st.session_state: 조건 덕분에 두 번째 실행부터 초기화 줄을 건너뛰고 숫자가 1 → 2 → 3으로 누적된다. 핵심 문구 = st.session_state에 둔 값은 다시 실행되어도 사라지지 않습니다.\n" +
        `이미 있는 파일 ${MEDIA}/rerun-session-state.mp4\n` +
        "새로고침 확인(말로, 옛 3-06 '언제까지 기억하고 언제 지워질까?' 장을 2026-12-21 사용자 요청으로 지워 화면에는 없음): 숫자가 올라간 것을 본 뒤 F5를 한 번 누른다. 카운트가 0으로 돌아간다. st.session_state는 버튼을 눌러 다시 실행될 때는 남지만, 새로고침하면 새로 시작하면서 지워진다. 페르소나를 바꾼 뒤 F5를 누르는 까닭(7-05)이 이것이다.\n" +
        "확인한 뒤(말로): 새로고침으로 Always rerun도 풀렸다. 다음에 저장했을 때 화면이 그대로면 오른쪽 위 Always rerun을 다시 누른다."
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
    s.addNotes(
      "[3-06 Streamlit 기본 개념 핵심 요약] 기억할 두 줄: if \"이름\" not in st.session_state: / st.session_state.이름 = 초기값.\n" +
        "초기값(말로, 화면에는 없음): 카운터에서는 초기값에 숫자 0을 넣었다. 에코봇에서는 대화 기록을 담을 빈 리스트 []를 넣는다.\n" +
        "에코봇 예고(말로, 화면에는 없음): 숫자(0) 대신 빈 리스트([])를 넣어 두면 지금까지 나눈 대화를 차곡차곡 담아 둘 수 있다."
    );
  }
};
