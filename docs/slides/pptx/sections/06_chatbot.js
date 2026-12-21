"use strict";
/** 6 제미나이 챗봇 (6-01 ~ 6-13) */
const { T, T0, B, H, G } = require("./area");

module.exports = (d, SEC) => {
  const { K, HEX, TINT, M, R, px, PANEL, MONO } = d;

  // ═════════ 6-01 전체 구조 조망 ═════════
  {
    const s = d.slide("6-01", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 전체 구조",
      title: "제미나이 챗봇 전체 구조",
      subtitle: "`examples/03_chatbot/chatbot.py` 42줄을 다섯 조각으로 나눠 이 순서로 살펴봅니다.",
    });
    const gap = 0.12;
    const n = 5;
    const rh = (H - gap * (n - 1)) / n;
    const rows = [
      { main: "**의존성 추가 및 모델 설정** — `from google import genai`", sub: "`MODEL_NAME = \"gemini-3.5-flash-lite\"`", lines: "1~11행 · 빌드업 1" },
      { main: "**환경 변수 설정** — `load_dotenv()` → `os.getenv()`", sub: "`.env`에 적은 `GEMINI_API_KEY`를 꺼냄", lines: "4~5·15~16행 · 빌드업 2" },
      { main: "**연결 객체 생성** — `@st.cache_resource` + `get_client()`", sub: "`genai.Client(api_key=api_key)`", lines: "13~24행 · 빌드업 3" },
      { main: "**챗 세션 생성 및 보관 → 메시지 보내기**", sub: "싱글턴(`generate_content`)을 먼저 보고 → `chats.create` → `send_message`", lines: "26~27·36~42행 · 빌드업 4" },
      { main: "**응답 구조 → 대화 다시 그리기** — `get_history()`", sub: "`content.role`, `content.parts` → `part.text`", lines: "30~33행 · 빌드업 5" },
    ];
    rows.forEach((r, i) => {
      const y = T + i * (rh + gap);
      d.step(s, { no: i + 1, x: M.L, y, w: M.W - 2.95, h: rh, main: r.main, sub: r.sub });
      d.badge(s, r.lines, { right: M.R, y: y + (rh - px(30)) / 2, h: px(30), size: 12.5, tone: "blue" });
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 에코봇과 뼈대는 같습니다. 에코봇의 messages 리스트 자리를 chat_session이 맡습니다.\n" +
        "[6-01 전체 구조 조망] 구간 6의 길잡이. 오프너 바로 뒤에 둔다. 앞으로 볼 순서(줄 이름은 각 장의 헤드라인과 같다): ① 의존성 추가 및 모델 설정(from google import genai, MODEL_NAME, 1~11행, 빌드업 1) ② 환경 변수 설정(load_dotenv() → os.getenv(), 4~5·15~16행, 빌드업 2) ③ 연결 객체 생성(@st.cache_resource를 붙인 get_client(), 13~24행, 빌드업 3) → 개념 비교 session_state vs cache_resource ④ 싱글턴 제미나이 메시지 보내기(single_turn.py) → 챗 세션 생성 및 보관하기(26~27행) → 챗 세션으로 메시지 보내기(36~42행)(빌드업 4) ⑤ 응답 구조 도해 → 대화 다시 그리기(30~33행)(빌드업 5) → 싱글턴 vs 멀티턴 → 원리 해부. 파일에서는 다시 그리기(30~33행)가 보내기(36~42행)보다 위에 있지만, 보내는 법과 답의 모양을 먼저 본다(말로). 실습 전환(말로): app.py는 여기까지 쓰고, 여기부터는 완성 예제 examples/03_chatbot/chatbot.py를 이 순서로 읽는다." +
        "\n03 챗봇 실행 안내(말로, 화면에는 없음): 터미널을 클릭하고 Ctrl + C로 실행 중이던 app.py를 끈 뒤 uv run streamlit run examples/03_chatbot/chatbot.py 를 실행한다. 글을 하나 보내 제미나이의 답이 오는지 확인하고, 앱은 끄지 않고 띄워 둔 채 해설을 진행한다.\n오류가 나면(말로): \"API 키가 설정되지 않았습니다\" → .env가 프로젝트 맨 위(README.md 옆)에 있는지 확인 후 재실행 / 400 INVALID_ARGUMENT (API key not valid) · UnicodeEncodeError → .env의 = 뒤를 모두 지우고 키만 다시 붙여 넣은 뒤 Ctrl + C 후 재실행 / 429 RESOURCE_EXHAUSTED · 503 UNAVAILABLE → 잠시 기다렸다가 다시 보내기 / ConnectError → 인터넷 연결 확인 후 다시 보내기."
    );
  }

  // ═════════ 6-02 빌드업 1: Gemini SDK 가져오기 ═════════
  {
    const s = d.slide("6-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 빌드업 1",
      title: "의존성 추가 및 모델 설정",
      subtitle: "SDK는 API 요청을 파이썬 함수로 감싸 둔 꾸러미입니다. (`examples/03_chatbot/chatbot.py` 1~11행)",
    });
    const h1 = H;
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: h1, file: "chatbot.py", start: 1, size: 16.5, lh: 1.6, focus: [2, 11], name: "코드 chatbot.py",
      lines: [
        "import streamlit as st",
        "from google import genai",
        "",
        "import os",
        "from dotenv import load_dotenv",
        "",
        'st.title("제미나이 챗봇")',
        "",
        'st.caption("제미나이 API를 사용한 챗봇입니다.")',
        "",
        'MODEL_NAME = "gemini-3.5-flash-lite"',
      ],
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 설치 이름은 google-genai, 코드에서는 from google import genai로 가져옵니다.\n" +
        "[6-02 빌드업 1] examples/03_chatbot/chatbot.py 1~11행(줄 번호는 파일과 같다). 2행 from google import genai, 11행 MODEL_NAME에 노란 줄.\n" +
        "말로: SDK(Software Development Kit)는 제미나이 API에 보내는 요청을 파이썬 함수로 감싸 둔 꾸러미다. 주소·요청 형식을 몰라도 함수만 부르면 된다. google-genai는 구글이 만든 공식 파이썬 SDK이고, 이 저장소의 pyproject.toml에 들어 있어 1차시 uv sync 때 이미 설치됐다. 설치 이름(google-genai)과 가져오는 이름(from google import genai)이 다르니 주의.\n" +
        "SDK 기능(genai.Client, chats.create, send_message)은 화면에 미리 늘어놓지 않고, 나올 때 그 장에서 설명한다. MODEL_NAME은 어느 모델과 이야기할지 정하는 이름이다. 4~5행(os, load_dotenv)은 다음 장에서 본다."
    );
  }

  // ═════════ 6-03 빌드업 2: 환경 변수 불러오기 ═════════
  {
    const s = d.slide("6-03", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 빌드업 2",
      title: "환경 변수 설정",
      subtitle: "`load_dotenv()`로 `.env`를 읽어 두고, `os.getenv()`에 이름을 넣어 값을 꺼냅니다. (4~5행, 15~16행)",
    });
    // 2026-12-20 사용자 요청("옆의 설명은 필요 없어 보이는데"): 오른쪽 단계 카드 셋을 빼고 코드를 화면 너비로 키움. 카드 글은 노트로.
    // 같은 날 사용자 요청("구조를 바꿀께 .env 탭은 없애"): .env 상자도 빼고 chatbot.py 코드만 남김. .env 한 줄은 노트로.
    // 같은 날 사용자 요청: 코드 글자 20, 아래에 두 줄 설명 → 시안 A~E 중 E(창 안 패널)+불릿을 거쳐 D(코드 아래 회색 목록 상자)로 정함.
    const hc = 3.0;
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: hc, file: "chatbot.py", size: 20, focus: [4, 5], name: "코드 chatbot.py",
      nums: [4, 5, "⋮", 15, 16],
      lines: [
        "import os",
        "from dotenv import load_dotenv",
        "# (13~14행: get_client() 함수 안)",
        "    load_dotenv()",
        '    api_key = os.getenv("GEMINI_API_KEY")',
      ],
    });
    // 코드 아래 회색 목록 상자: 불릿 두 줄
    const y2 = T + hc + G, h2 = B - y2;
    d.box(s, { x: M.L, y: y2, w: M.W, h: h2, fill: HEX.surface, line: null, radius: R.lg });
    d.txt(s, [
      { t: "•  `load_dotenv()` : `.env` 파일에서 환경 변수를 불러옵니다.", size: 20 },
      { t: "•  `os.getenv()` : 특정 환경 변수를 변수에 저장합니다.", size: 20, gap: 10 },
    ], { x: M.L + 0.4, y: y2, w: M.W - 0.8, h: h2, valign: "middle", lh: 1.5, codeBg: HEX.canvas });
    s.addNotes(
      "핵심(말로, 화면에는 없음): os.getenv()에 넣는 이름은 .env에 적은 이름(GEMINI_API_KEY)과 똑같아야 합니다.\n" +
        "핵심(말로, 화면에는 없음, 2026-12-20 오른쪽 카드에서 옮김): ① .env 파일 = 이름=값 꼴로 키를 적어 둔 파일(구간 5에서 만듦) ② load_dotenv() = .env를 읽어 환경 변수로 올려 둠(python-dotenv 패키지) ③ os.getenv(\"GEMINI_API_KEY\") = 이름으로 값을 꺼냄, 없으면 None.\n" +
        "[6-03 빌드업 2] examples/03_chatbot/chatbot.py 4~5행(가져오기)과 15~16행(get_client() 함수 안). .env에는 GEMINI_API_KEY=AQ.Ab8RN6I*************** 꼴의 한 줄이 들어 있다(뒷부분을 가린 예시, 2026-12-20 화면의 .env 상자를 빼고 노트로 옮김).\n" +
        "말로: 환경 변수는 구간 5의 5-02에서 본 '이름=값' 설정이다. load_dotenv()는 python-dotenv 패키지의 함수로, 프로젝트 맨 위의 .env를 읽어 그 줄들을 환경 변수로 올려 둔다. os.getenv(\"GEMINI_API_KEY\")는 그 이름의 값을 문자열로 꺼내고, 이름이 없으면 None을 돌려준다. 그래서 다음 장의 if not api_key: 가 '키 없음'을 알아챌 수 있다.\n" +
        "흔한 실수: .env가 README.md 옆(프로젝트 맨 위)이 아닌 곳에 있거나, 이름 철자가 다르면(GEMINI_API_KEY) None이 된다."
    );
  }

  // ═════════ 6-04 빌드업 3: @st.cache_resource ═════════
  const CHATBOT = {
    client: [
      'MODEL_NAME = "gemini-3.5-flash-lite"',
      "",
      "@st.cache_resource",
      "def get_client():",
      "    load_dotenv()",
      '    api_key = os.getenv("GEMINI_API_KEY")',
      "",
      "    if not api_key:",
      '        st.error("API 키가 설정되지 않았습니다.")',
      "        st.stop()",
      "",
      "    return genai.Client(api_key=api_key)",
      "",
      "client = get_client()",
    ],
  };
  {
    const s = d.slide("6-04", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 빌드업 3",
      title: "연결 객체 생성",
      subtitle: "재실행될 때마다 연결을 새로 만들지 않도록 함수에 붙입니다. (`examples/03_chatbot/chatbot.py` 11~24행)",
    });
    const lw = 6.75;
    d.code(s, { light: true, x: M.L, y: T, w: lw, h: H, file: "chatbot.py", start: 11, size: 13.5, focus: [3, 8, 9, 10, 12], lines: CHATBOT.client, name: "코드 chatbot.py" });
    const rx = M.L + lw + G;
    const rw = M.R - rx;
    const gap = 0.13;
    const hs0 = 0.62;
    d.box(s, { x: rx, y: T, w: rw, h: hs0, fill: K.surface, radius: R.lg });
    d.txt(s, "15~16행 키 읽기는 앞 장(빌드업 2)에서 봤습니다", { x: rx + 0.22, y: T, w: rw - 0.44, h: hs0, size: 13.5, color: K.slate, codeBg: HEX.canvas, valign: "middle" });
    const y1 = T + hs0 + gap;
    const hs = [1.38, 1.53, 1.05];
    const items = [
      { main: "`@st.cache_resource`", sub: ["함수를 처음 한 번만 실행하고, 그 뒤로는", "만들어 둔 `client`를 다시 씀"] },
      { main: "`if not api_key:`", sub: ["키가 비어 있으면 빨간 경고 상자(`st.error`)를", "띄우고 아래 코드를 멈춤(`st.stop()`)"] },
      { main: "`genai.Client(api_key=api_key)`", sub: "꺼낸 키로 제미나이 연결(`client`)을 만들어 돌려줌" },
    ];
    let y = y1;
    items.forEach((it, i) => {
      d.step(s, { no: i + 1, x: rx, y, w: rw, h: hs[i], ...it });
      y += hs[i] + gap;
    });
    s.addNotes(
      "[6-04 빌드업 3] examples/03_chatbot/chatbot.py 11~24행(줄 번호는 파일과 같다). 가져오기(1~11행)는 빌드업 1, 키 읽기(15~16행)는 빌드업 2에서 봤다.\n" +
        "포인트: @st.cache_resource를 붙이면 재실행될 때마다 연결을 새로 만들지 않는다. 키가 비어 있으면 빨간 경고 상자(st.error)를 띄운 뒤 아래 코드를 멈춘다(st.stop()). 키가 있으면 genai.Client(api_key=api_key)로 연결을 만들어 돌려준다."
    );
  }

  // ═════════ 6-05 개념 비교: session_state vs cache_resource ═════════
  {
    const s = d.slide("6-05", "CONTENT", SEC);
    d.header(s, { kicker: "개념 비교 · 저장소 두 가지", title: "`st.session_state` vs `@st.cache_resource`" });
    const h1 = B - T0;
    const rx = M.L;
    const rw = M.W;
    const cw = (rw - G) / 2;
    const cols = [
      { head: "st.session_state", tone: "blue", rows: [["범위", "브라우저 탭 하나"], ["지워질 때", "새로고침·탭 닫기"], ["담는 것", "대화 기록, 카운트"]] },
      { head: "@st.cache_resource", tone: "violet", rows: [["범위", "앱 전체 (모든 탭 공유)"], ["지워질 때", "서버 종료"], ["담는 것", "API 클라이언트(연결)"]] },
    ];
    cols.forEach((c, i) => {
      const x = rx + i * (cw + G);
      const tone = TINT[c.tone];
      d.box(s, { x, y: T0, w: cw, h: h1 });
      const hh = 0.8;
      d.box(s, { x, y: T0, w: cw, h: hh, fill: tone.bg, line: null, radius: R.xl });
      d.box(s, { x, y: T0 + hh - R.xl, w: cw, h: R.xl, fill: tone.bg, line: null, radius: 0 });
      d.txt(s, [{ t: [{ text: c.head, options: { fontSize: 20, bold: true, fontFace: MONO, color: tone.fg } }], align: "center" }], { x, y: T0, w: cw, h: hh, valign: "middle", wrap: false });
      const rh = (h1 - hh - 0.2) / 3;
      c.rows.forEach((r, j) => {
        const y = T0 + hh + 0.1 + j * rh;
        d.txt(s, [{ t: r[0], size: 13.5, bold: true, color: HEX.steel }, { t: r[1], size: 20, bold: true, color: K.ink, gap: 3 }], { x: x + 0.4, y, w: cw - 0.8, h: rh, valign: "middle", boldColor: null, lh: 1.35 });
      });
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 연결(client)은 앱 전체가 하나를 같이 쓰고, 대화(chat_session)는 브라우저 탭마다 따로 챙깁니다.\n" +
        "[6-05 개념 비교] st.session_state: 범위 = 브라우저 탭 하나 / 지워질 때 = 새로고침·탭 닫기 / 담는 것 = 대화 기록, 카운트. @st.cache_resource: 범위 = 앱 전체(모든 탭 공유) / 지워질 때 = 서버 종료 / 담는 것 = API 클라이언트(연결).\n" +
        "말로(도해는 뺐음): 브라우저 탭을 두 개 열면 탭마다 대화가 따로 남는다(session_state). 연결(client)은 모든 탭이 하나를 같이 쓴다(cache_resource). \"대화는 탭마다 따로, 연결은 앱 전체에 하나만.\"\n" +
        "직접 보여 주려면(말로, 옛 3-06 새 탭 실험을 2026-12-21 옮김): 새 탭에서 같은 주소(localhost:8501)를 연다. 먼저 열어 둔 탭의 대화는 그대로 남고 새 탭은 빈 대화로 시작한다. 세션(Session) = 브라우저 탭 하나가 앱에 접속해 있는 동안 유지되는 단위. 확인한 뒤 새 탭은 닫고 원래 탭으로 돌아온다."
    );
  }

  // ═════════ 6-06 싱글턴 소개: 에코봇에서 한 줄 바꾸기 ═════════
  {
    const s = d.slide("6-06", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 싱글턴",
      title: "제미나이 메시지 보내기",
      subtitle: "방금 입력한 글 하나만 제미나이에게 보내고 답을 받습니다. (`examples/03_chatbot/single_turn.py` 40~43행)",
    });
    const avail = H;
    const ha = 0.32;
    const hc = (avail - ha) / 2;
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: hc, file: "echobot.py", right: "에코봇", start: 21, size: 14.5, focus: [2], name: "코드 echobot.py",
      lines: [
        '    with st.chat_message("assistant"):',
        "        response = prompt",
        "        st.markdown(response)",
        '    st.session_state.messages.append({"role": "assistant", "content": response})',
      ],
    });
    d.txt(s, [{ t: "↓  `response = prompt`를 제미나이 호출로 바꾸고, 답 글은 `response.text`로 꺼냄", size: 14, bold: true, color: HEX.steel, align: "center" }], { x: M.L, y: T + hc, w: M.W, h: ha, valign: "middle", boldColor: null, codeBg: K.surface });
    d.code(s, { light: true,
      x: M.L, y: T + hc + ha, w: M.W, h: hc, file: "single_turn.py", right: "싱글턴", start: 40, size: 14.5, focus: [2, 3, 4], name: "코드 single_turn.py",
      lines: [
        '    with st.chat_message("assistant"):',
        "        response = client.models.generate_content(model=MODEL_NAME, contents=prompt)",
        "        st.markdown(response.text)",
        '    st.session_state.messages.append({"role": "assistant", "content": response.text})',
      ],
    });
    s.addNotes(
      "[6-06 싱글턴 소개] 위: examples/02_echobot/echobot.py 21~24행. 아래: examples/03_chatbot/single_turn.py 40~43행(줄 번호는 파일과 같다). single_turn.py는 에코봇 뼈대에 chatbot.py의 연결 준비(1~24행: genai 가져오기, load_dotenv, get_client())를 붙이고 이 자리만 바꾼 파일이다.\n" +
        "말로: 바뀌는 핵심은 response = prompt 한 줄. client.models.generate_content(model=MODEL_NAME, contents=prompt)는 방금 입력한 글 하나를 보내고 답을 받는다. 답은 글자가 아니라 응답 객체라서 글은 response.text로 꺼낸다(42·43행도 그래서 .text가 붙음). messages 리스트 초기화·for 문·사용자 글 append는 에코봇과 똑같다. 화면에는 대화가 쌓이지만 제미나이에게는 가지 않으므로 \"내 이름이 뭐였지?\"에 답하지 못한다. 이렇게 한 번 묻고 한 번 답하는 방식을 싱글턴이라 한다.\n" +
        "핵심(말로): 대화 기록(messages)은 화면에만 남고 제미나이에게는 가지 않는다. 그래서 앞 대화를 기억하지 못한다(싱글턴).\n" +
        "다음 장(빌드업 4): 대화를 기억하게 하려면 messages 대신 chat_session을 쓴다(멀티턴)."
    );
  }

  // ═════════ 6-07 빌드업 4 (1/2): 챗 세션 생성 및 보관하기 ═════════
  {
    const s = d.slide("6-07", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 빌드업 4 (1/2)",
      title: "챗 세션 생성 및 보관하기",
      subtitle: "처음 한 번만 채팅 세션(`chat_session`)을 만들어 세션 상태에 넣어 둡니다. (`chatbot.py` 26~27행)",
    });
    // 코드와 카드 한 묶음을 본문 높이 가운데에 둔다.
    const hc = 1.5;
    const h2 = 1.65;
    const y0 = T + (H - hc - 0.25 - h2) / 2;
    d.code(s, { light: true,
      x: M.L, y: y0, w: M.W, h: hc, file: "chatbot.py", start: 26, size: 17, focus: [2], name: "코드 chatbot.py",
      lines: [
        'if "chat_session" not in st.session_state:',
        "    st.session_state.chat_session = client.chats.create(model=MODEL_NAME)",
      ],
    });
    const y2 = y0 + hc + 0.25;
    d.card(s, { x: M.L, y: y2, w: M.W, h: h2, label: "제미나이 챗봇", tone: "blue", size: 17, body: ["`client.chats.create(model=MODEL_NAME)`", { t: "제미나이와 나누는 대화 묶음(채팅 세션)을 만듭니다. 대화 기록은 이 안에 쌓입니다.", color: K.slate, size: 15, gap: 8 }] });
    s.addNotes(
      "[6-07 빌드업 4 (1/2) 챗 세션 생성 및 보관하기] chatbot.py 26~27행(줄 번호는 파일과 같다). 27행 client.chats.create(model=MODEL_NAME)에 노란 줄.\n" +
        "말로: 에코봇의 messages = [] 자리. 에코봇은 대화를 우리가 리스트에 직접 쌓았지만, 여기서는 채팅 세션이 대화 기록을 들고 있다. if 문으로 처음 한 번만 만들고, 재실행될 때는 세션 상태에 넣어 둔 것을 그대로 쓴다.\n" +
        "포인트: 두 가지 ‘세션’ 구분하기 — st.session_state(Streamlit의 탭 저장소) 안에 chat_session(제미나이와 나누는 대화 묶음)을 보관한다."
    );
  }

  // ═════════ 6-08 빌드업 4 (2/2): 챗 세션으로 메시지 보내기 ═════════
  {
    const s = d.slide("6-08", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 빌드업 4 (2/2)",
      title: "챗 세션으로 메시지 보내기",
      subtitle: "새 글을 채팅 세션의 `send_message`로 보내고 답을 받습니다. (`chatbot.py` 36~42행)",
    });
    const h1 = H;
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: h1, file: "chatbot.py", start: 36, size: 18, lh: 1.8, focus: [6, 7], name: "코드 chatbot.py",
      lines: [
        'if prompt := st.chat_input("챗봇에게 물어보기"):',
        '    with st.chat_message("user"):',
        "        st.markdown(prompt)",
        "",
        '    with st.chat_message("assistant"):',
        "        response = st.session_state.chat_session.send_message(prompt)",
        "        st.markdown(response.text)",
      ],
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): send_message가 새 글과 답을 채팅 세션에 쌓아 두므로 에코봇의 append가 필요 없습니다.\n" +
        "[6-08 빌드업 4 (2/2) 챗 세션으로 메시지 보내기] chatbot.py 36~42행(줄 번호는 파일과 같다). 41행 send_message, 42행 response.text에 노란 줄.\n" +
        "말로: 앞 장 싱글턴(single_turn.py 41행)의 client.models.generate_content(...) 자리가 st.session_state.chat_session.send_message(prompt)로 바뀐다. 채팅 세션은 지금까지의 기록 전체에 새 글을 붙여 보내고, 받은 답도 기록에 쌓는다. 그래서 에코봇·싱글턴처럼 messages에 append 하는 줄이 없다. 답 글은 그대로 response.text로 꺼낸다."
    );
  }

  // ═════════ 6-09 빌드업 5 (1/2): 응답 구조 (도해) ═════════
  {
    const s = d.slide("6-09", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 빌드업 5 (1/2)",
      title: "응답 구조",
      subtitle: "기록 한 줄(`content`)은 역할(`role`)과 조각(`parts`)으로 되어 있습니다.",
    });
    d.placeholder(s, {
      kind: "static", id: "S6 (제미나이 챗봇)", x: M.L, y: T, w: M.W, h: H,
      title: "`response`와 `Content` 파트 트리",
      desc: ["`response` → `candidates` → `content`", "(`role`, `parts` → `text`) · 역할 이름 변환"],
    });
    s.addNotes(
      "[6-09 빌드업 5 (1/2) 응답 구조] 도해만 보여 주는 장. 앞 장(6-08)의 response.text에서 이어, 답(response)이 어떻게 생겼는지 본다. get_history()가 돌려주는 기록도 같은 content의 목록이다. 코드는 다음 장(6-10 대화 다시 그리기)에서 한 줄씩 푼다.\n" +
        "자리 표시 S6(제미나이 챗봇 버전, 정적 도해): response → candidates → content(role, parts → text) 트리 + 역할 이름 변환(\"model\" → \"assistant\", \"user\" → \"user\"). 2차시는 text 중심. 3차시에서 function_call·function_response 갈래까지 확장한다(말로)."
    );
  }

  // ═════════ 6-10 빌드업 5 (2/2): 대화 다시 그리기 ═════════
  {
    const s = d.slide("6-10", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 빌드업 5 (2/2)",
      title: "대화 다시 그리기",
      subtitle: "재실행될 때마다 채팅 세션의 기록을 꺼내 역할에 맞는 말풍선에 다시 그립니다. (`chatbot.py` 30~33행)",
    });
    const hc = 2.25;
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: hc, file: "chatbot.py", start: 30, size: 16.5, focus: [1, 2, 3, 4], name: "코드 chatbot.py",
      lines: [
        "for content in st.session_state.chat_session.get_history():",
        '    with st.chat_message("assistant" if content.role == "model" else "user"):',
        "        for part in content.parts:",
        "            st.markdown(part.text)",
      ],
    });
    const y2 = T + hc + 0.2;
    const h2 = B - y2;
    const cw = (M.W - G * 2) / 3;
    const sub = (t) => ({ t, color: K.slate, size: 13.5, gap: 8 });
    const cards = [
      {
        label: "기록 꺼내기 · 30행", tone: "blue",
        body: ["`get_history()`", sub("채팅 세션이 쌓아 둔 기록을 위에서부터 꺼냅니다. 에코봇의 `messages` 자리입니다.")],
      },
      {
        label: "역할 이름 맞추기 · 31행", tone: "violet",
        body: ["`\"model\"` → `\"assistant\"`", "`\"user\"` → `\"user\"`", sub("제미나이와 Streamlit이 역할을 부르는 이름이 달라 맞춥니다.")],
      },
      {
        label: "조각 꺼내기 · 32~33행", tone: "orange",
        body: ["`for part in content.parts:`", "→ `part.text`", sub("기록 한 줄에 조각이 여러 개일 수 있어 반복문이 두 번 돕니다.")],
      },
    ];
    cards.forEach((c, i) => d.card(s, { x: M.L + i * (cw + G), y: y2, w: cw, h: h2, size: 15, lh: 1.5, ...c }));
    s.addNotes(
      "[6-10 빌드업 5 (2/2) 대화 다시 그리기] chatbot.py 30~33행(줄 번호는 파일과 같다). 30~33행 모두 노란 줄. 아래 카드 세 장이 30행 → 31행 → 32~33행 순서로 한 줄씩 푼다.\n" +
        "기록 꺼내기(30행, 말로): 에코봇의 for message in st.session_state.messages: 자리. 에코봇은 우리가 쌓은 리스트를 돌았지만, 여기서는 채팅 세션이 쌓아 둔 기록(get_history())을 돈다. 파일에서는 이 부분(30~33행)이 보내기(36~42행)보다 위에 있어서, 재실행될 때마다 지난 대화를 먼저 그린 뒤 입력창을 보여 준다.\n" +
        "역할 이름 맞추기(31행): 제미나이는 자신의 역할을 \"model\"이라 부르고 Streamlit 말풍선은 \"assistant\"라 부르므로 \"assistant\" if content.role == \"model\" else \"user\"로 이름을 맞춘다. \"user\"는 그대로.\n" +
        "조각 꺼내기(32~33행): 앞 장(6-09 응답 구조 도해)에서 본 대로 content.parts는 조각 목록이고 글은 part.text에 있다. 그래서 반복문이 content → part 두 번 돈다. 3차시에서 function_call·function_response 조각이 더해진다(말로)."
    );
  }

  // ═════════ 6-11 개념 비교: 싱글턴 vs 멀티턴 ═════════
  {
    const s = d.slide("6-11", "CONTENT", SEC);
    d.header(s, { kicker: "개념 비교 · 싱글턴과 멀티턴", title: "싱글턴 vs 멀티턴" });
    const h1 = B - T0;
    const cw = (M.W - G) / 2;
    const cols = [
      {
        head: "싱글턴 · 기억 못 하는 챗봇", tone: "orange",
        rows: [
          ["보내는 함수", "`client.models.generate_content(...)`"],
          ["보내는 것", "방금 입력한 글 하나"],
          ["“내 이름이 뭐였지?”", "모른다고 답함"],
          ["예제 (강사 시연)", "`examples/03_chatbot/single_turn.py`"],
        ],
      },
      {
        head: "멀티턴 · 제미나이 챗봇", tone: "blue",
        rows: [
          ["보내는 함수", "`chat_session.send_message(...)`"],
          ["보내는 것", "지금까지의 대화 전체 + 새 글"],
          ["“내 이름이 뭐였지?”", "“OO 님”이라고 답함"],
          ["예제", "`examples/03_chatbot/chatbot.py`"],
        ],
      },
    ];
    cols.forEach((c, i) => {
      const x = M.L + i * (cw + G);
      const tone = TINT[c.tone];
      d.box(s, { x, y: T0, w: cw, h: h1 });
      const hh = 0.72;
      d.box(s, { x, y: T0, w: cw, h: hh, fill: tone.bg, line: null, radius: R.xl });
      d.box(s, { x, y: T0 + hh - R.xl, w: cw, h: R.xl, fill: tone.bg, line: null, radius: 0 });
      d.txt(s, [{ t: [{ text: c.head, options: { fontSize: 18, bold: true, color: tone.fg } }], align: "center" }], { x, y: T0, w: cw, h: hh, valign: "middle", wrap: false });
      const rh = (h1 - hh - 0.2) / c.rows.length;
      c.rows.forEach((r, j) => {
        const y = T0 + hh + 0.1 + j * rh;
        d.txt(s, [{ t: r[0], size: 12, bold: true, color: HEX.steel }, { t: r[1], size: 16.5, bold: true, color: K.ink, gap: 2 }], { x: x + 0.3, y, w: cw - 0.6, h: rh, valign: "middle", boldColor: null, codeBg: K.surface, lh: 1.35 });
      });
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 화면에 대화가 남아 있어도 보내지 않은 대화는 모델이 모릅니다. 기록을 함께 보내야 멀티턴이 됩니다.\n" +
        "[6-11 개념 비교: 싱글턴 vs 멀티턴] 싱글턴: 한 번 묻고 한 번 답하고 끝. client.models.generate_content(...)는 방금 입력한 글 하나만 보낸다. 멀티턴: 여러 번 주고받으며 앞 대화를 이어 감. chat_session.send_message(...)는 채팅 세션이 들고 있는 지금까지의 대화 전체에 새 글을 붙여 보낸다.\n" +
        "말로: \"내 이름은 OO야\" → \"내 이름이 뭐였지?\"를 물으면 싱글턴은 모른다고 하고, 멀티턴은 OO 님이라고 답한다. 싱글턴 쪽 화면에도 앞 대화가 말풍선으로 남아 있지만(session_state.messages), 그것은 화면용 기록일 뿐 제미나이에게 보내지 않았다. 왜 그런지는 다음 장(원리 해부)에서 본다.\n" +
        "시연을 한다면(강사만, 1~2분): uv run streamlit run examples/03_chatbot/single_turn.py 로 띄워 위 두 질문을 해 보고, 끝나면 Ctrl + C 후 chatbot.py를 다시 실행한다. single_turn.py는 chatbot.py에서 messages 리스트(에코봇과 같음)를 쓰고 41행만 generate_content로 바꾼 파일이다."
    );
  }

  // ═════════ 6-12 원리 해부: 모델은 대화를 기억하지 못한다 ═════════
  {
    const s = d.slide("6-12", "CONTENT", SEC);
    d.header(s, { kicker: "원리 해부 · 멀티턴 대화", title: "모델은 대화를 기억하지 못합니다" });
    const h1 = B - T0;
    d.placeholder(s, {
      kind: "motion", id: "M3", x: M.L, y: T0, w: M.W, h: h1,
      title: "모델은 대화를 기억하지 못한다",
      name: "`chat-history`",
      desc: ["1턴: 방금 입력한 글이 그대로 갑니다.", "2턴: 지금까지의 대화 전체가 새 글과 함께 갑니다."],
      note: "제미나이 쪽 ‘저장한 것: 없음’은 끝까지 그대로",
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 대화를 기억하는 것은 모델이 아니라 채팅 세션입니다. 대화가 길어질수록 한 번에 보내는 글도 늘어납니다.\n" +
        "[6-12 원리 해부] 화면에는 도해(M3)만 둔다. 아래 1턴·2턴 묶음은 말로 짚는다. 1턴(\"내 이름은 OO야\"): 방금 입력한 글 한 줄이 담긴 묶음이 그대로 전송 → 제미나이 ‘저장한 것: 없음’. 2턴(\"내 이름이 뭐였지?\"): 채팅 세션이 앞의 두 줄(\"내 이름은 OO야\", \"반가워요, OO 님\")에 새 글을 붙여 세 줄짜리 묶음을 통째로 전송. 오가는 것은 개수나 번호가 아니라 실제 글이 담긴 묶음으로 보여 준다.\n" +
        "자리 표시 M3(모션 도해 chat-history): 요소 = 사용자 입력, 우리 앱(채팅 세션의 대화 기록), 제미나이(저장한 것: 없음). 1턴: 방금 입력한 글이 그대로 갑니다. 2턴: 지금까지의 대화 전체가 새 글과 함께 갑니다. 결론: 대화를 기억하는 것은 모델이 아니라 채팅 세션입니다.\n" +
        "상자 모양 시안이 있다: motion/chat-history/renders/chat-history.mp4"
    );
  }

  // ═════════ 6-13 제미나이 챗봇 핵심 요약 ═════════
  {
    const s = d.slide("6-13", "DARK", SEC);
    s.addText("정리 · 제미나이 챗봇 핵심 요약", { placeholder: "kicker" });
    s.addText(
      [
        { text: "모델은 대화를 ", options: { lineSpacing: 66 } },
        { text: "기억하지 못합니다.", options: { color: HEX.kickerRose, breakLine: true } },
        { text: "우리 앱이 기록 전체를 ", options: { lineSpacing: 66 } },
        { text: "매번 다시", options: { color: HEX.kickerRose } },
        { text: " 보냅니다." },
      ],
      {
        // 두 줄만 남은 장이라 패널 가운데에 크게 둔다 (2026-12-07). 레이아웃 제목 자리는 위치·크기를 바꿀 수 없어 글상자로 넣는다.
        x: PANEL.x + PANEL.padX, y: PANEL.y + PANEL.padY + px(40), w: PANEL.w - PANEL.padX * 2, h: PANEL.h - PANEL.padY * 2 - px(80),
        fontFace: "Pretendard", fontSize: 46, bold: true, color: HEX.onDark, charSpacing: -0.9, margin: 0, align: "left", valign: "middle",
        objectName: "제목 제미나이 챗봇 핵심 요약",
      }
    );
    s.addNotes(
      "[6-13 제미나이 챗봇 핵심 요약] 화면에는 두 줄 메시지만 둔다(2026-12-07, 되짚기 카드와 3차시 예고는 뺌). 정리는 이 장 하나다(옛 구간 2-5). 5분 중 남는 시간은 1차시 설치가 길어졌을 때 메우는 여유이자 질문 시간으로 쓴다(강의계획서: 2차시 여유는 마지막 5분).\n" +
        "되짚기(말로): @st.cache_resource로 연결은 한 번만(client를 앱 전체가 같이 씀) / chat_session이 기록 전체를 매번 다시 보냄(대화를 기억하는 것은 채팅 세션) / get_history()로 저장된 대화 다시 그리기(\"model\" → \"assistant\"로 이름 맞추기).\n" +
        "3차시 예고(말로): 이제 대답은 잘하지만 말투가 평범하고 말만 할 줄 압니다. 3차시에는 개성 있는 페르소나를 입히고, 직접 화면 색을 바꾸는 도구를 쥐여 줍니다!"
    );
  }
};
