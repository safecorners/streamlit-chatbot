"use strict";
/**
 * 2차시 슬라이드 (S2-01 ~ S2-47) → ../deck/lesson2.pptx
 * 내용 기준: ../강의안_기획안.md · 모양 기준: ../DESIGN.md · 공통 도구: ./lib.js
 * 도해는 만들지 않고 자리 표시(점선 상자)만 둔다.
 * 코드 줄 번호는 2026-12-06 기준 examples/ 파일과 같다. 예제를 고치면 같이 고친다.
 *
 *   node build_lesson2.js
 *
 * 2026-12-11 사용자 요청으로 구간 2-2의 S2-10~S2-16(한 장에 단계 상자 3개)을 단계마다 한 장으로 나눴다: 진행 줄 + 큰 캡처, 비율 제한은 뜻풀이·캡처 2장. 7장 → 20장(S2-10~S2-29), 옛 S2-17~S2-34를 S2-30~S2-47로 다시 매겼다.
 * 2026-12-10 사용자 요청으로 구간 2-2를 8장으로 다시 짰다: S2-09 개념 → 키 발급(S2-10 프로젝트 만들기 새 장, S2-11 키 발급 = 옛 S2-10을 3단계로) → 사용량 및 결제(S2-12 사용량·S2-13 비율 제한 새 장, S2-14 선불 전환, S2-15 선불 충전, S2-16 월 지출 한도). 결제 → 지출 순서는 내가 권하고 사용자가 승인. 옛 S2-14~S2-31을 S2-17~S2-34로 다시 매겼다.
 * 2026-12-10 사용자 요청으로 구간 2-2의 S2-10 뒤에 비용 관리 3장(S2-11 월 지출 한도, S2-12 선불 전환, S2-13 선불 충전)을 넣고 옛 S2-11~S2-28을 S2-14~S2-31로 다시 매겼다. 수업에서는 키를 나눠 주므로 "이런 기능이 있다" 정도로 짚는다.
 * 2026-12-10 사용자가 A안을 골라 S2-14의 두 코드 상자를 위아래로 쌓고 코드를 28pt로 키웠다. 단축키는 상자 탭 바 오른쪽에.
 * 2026-12-10 사용자 요청(A안)으로 .env 장 앞에 환경 변수 장(새 S2-11)을 넣고 옛 S2-11~S2-27을 S2-12~S2-28로 다시 매겼다. S2-12 부제를 환경 변수와 잇도록 바꿨다(옛 부제는 노트로).
 * 2026-12-10 사용자가 A안을 골라 S2-06 부제를 "화면이 다시 실행돼도 앞선 대화가 남도록, 저장된 대화를 다시 그립니다."로 바꿨다(옛 부제는 노트로).
 * 2026-12-10 사용자 요청으로 S2-06의 실행 확인 상자를 지우고(말로) 코드를 18pt로 키웠다.
 * 2026-12-10 사용자가 B안을 골라 S2-05 부제를 "사용자 글과 챗봇 답을 `messages`에 차례로 저장합니다."로 바꿨다(옛 부제는 노트로).
 * 2026-12-10 사용자 요청으로 S2-04 부제를 "`session_state`에 빈 목록 `messages`를 추가합니다."로 바꿨다(옛 부제는 노트로).
 * 2026-12-10 사용자 요청으로 S2-03 부제를 `examples/02_echobot/echobot.py` 경로로 바꿨다(옛 부제는 노트로).
 * 2026-12-10 사용자 요청으로 S2-01 표지의 S1 제작 로드맵 자리 표시를 지웠다(로드맵은 노트에 말로).
 */
const path = require("path");
const fs = require("fs");
const { createDeck, relAlt } = require("./lib");

const OUT = path.join(__dirname, "..", "deck", "lesson2.pptx");

const d = createDeck({ title: "AI × Streamlit 2차시: Gemini API 연동 챗봇 제작", subject: "3차시 AI × Streamlit: 파이썬으로 완성하는 나만의 챗봇 프로젝트" });
const { pres, K, HEX, TINT, M, R, px, PANEL, MONO } = d;

const SEC1 = "2-1 메시지 컨테이너와 에코봇 구현 (10분)";
const SEC2 = "2-2 Gemini API 이해와 발급 방법 (2분)";
const SEC3 = "2-3 키 설정 (3분)";
const SEC4 = "2-4 제미나이 챗봇 실행과 단계별 해설 (20분)";
const SEC5 = "2-5 정리 (5분)";
[SEC1, SEC2, SEC3, SEC4, SEC5].forEach((title) => pres.addSection({ title }));

const T = M.bodyT; // 본문 영역 위 (부제가 있을 때)
const T0 = px(152); // 부제 없이 본문을 올려 쓸 때
const B = M.bodyB;
const H = M.bodyH;
const G = 0.25;
// 화면 캡처(assets/captures/)를 테두리 상자 안에 넣는다. 그림은 자리 비율에 맞춰 잘라 찍었다
// (비율은 S2-10 ~ S2-29 블록 위 주석 참고). 2026-12-10·11 플레이라이트로 찍음.
const CAPTURES = path.join(__dirname, "assets", "captures");
function shot(s, file, { x, y, w, h }) {
  if (!fs.existsSync(path.join(CAPTURES, file))) {
    d.placeholder(s, { kind: "capture", x, y, w, h, title: file, desc: "캡처 파일이 아직 없습니다" });
    return;
  }
  d.box(s, { x, y, w, h, radius: R.sm });
  const pad = 0.04;
  s.addImage({ path: path.join(CAPTURES, file), altText: relAlt(path.join(CAPTURES, file)), x: x + pad, y: y + pad, w: w - pad * 2, h: h - pad * 2 });
}

// ═════════ S2-01 표지 ═════════
{
  const s = d.slide("S2-01", "COVER", SEC1);
  d.badge(s, "2차시 · 40분", { x: M.L, y: 1.62, tone: "red" });
  s.addText(
    [
      { text: "AI × Streamlit", options: { lineSpacing: 52, breakLine: true } },
      { text: "파이썬으로 완성하는 ", options: { fontSize: 25, lineSpacing: 36, paraSpaceBefore: 8 } },
      { text: "나만의 챗봇", options: { fontSize: 25, color: K.crimson } },
      { text: " 프로젝트", options: { fontSize: 25 } },
    ],
    { placeholder: "title" }
  );
  s.addText("2차시: Gemini API 연동 챗봇 제작", { placeholder: "lesson" });
  s.addText("따라 말하는 에코봇에서 대화를 이어 가는 제미나이 챗봇까지", { placeholder: "subtitle" });

  // 2026-12-10 사용자 요청으로 오른쪽 S1 제작 로드맵 자리 표시를 지움(3차시 표지와 같게)
  s.addNotes(
    "[S2-01 2차시 표지] 제작 로드맵(말로, 2026-12-10 사용자 요청으로 S1 자리 표시를 지워 화면에는 없음): [01 카운터: 기억하기] → [02 에코봇: 채팅 화면] → [03·04 제미나이·페르소나: 두뇌와 성격] → [05 감정 챗봇: 도구로 행동하기]의 단계별 진행 구조와 현재 차시 위치 표시(현재 구간: 02 에코봇 → 03 제미나이 챗봇)."
  );
}

// ═════════ 구간 오프너 1 ═════════
d.opener(SEC1, 1);

// ═════════ S2-02 컴포넌트 소개: chat_message와 chat_input ═════════
{
  const s = d.slide("S2-02", "CONTENT", SEC1);
  d.header(s, { kicker: "컴포넌트 소개", title: "채팅 컴포넌트" });
  const cw = (M.W - G) / 2;
  const ch = B - T0;
  const hc = 1.5;
  [
    {
      label: "말풍선", tone: "blue",
      body: [
        { t: "`st.chat_message`", size: 26, bold: true },
        { t: "아이콘이 붙은 말풍선 컨테이너", size: 19, gap: 14 },
        { t: "`\"user\"`는 사용자 쪽, `\"assistant\"`는 챗봇 쪽 말풍선", size: 16, color: K.slate, gap: 8 },
      ],
      code: ['with st.chat_message("user"):', '    st.markdown("안녕?")'],
    },
    {
      label: "입력창", tone: "violet",
      body: [
        { t: "`st.chat_input`", size: 26, bold: true },
        { t: "평소에는 `None`, 글을 입력하고 `Enter`를 친 실행에서만 입력한 문자열을 돌려줍니다", size: 19, gap: 14 },
        { t: "`:=` 왈러스 연산자: 값을 받으면서 바로 검사", size: 16, color: K.slate, gap: 8 },
      ],
      code: ['if prompt := st.chat_input("메시지 입력"):', "    st.markdown(prompt)"],
    },
  ].forEach((c, i) => {
    const x = M.L + i * (cw + G);
    d.card(s, { x, y: T0, w: cw, h: ch, label: c.label, tone: c.tone, pad: 0.35, lh: 1.4, body: c.body });
    d.code(s, { x: x + 0.35, y: B - 0.35 - hc, w: cw - 0.7, h: hc, file: "예시", numbers: false, size: 14.5, lines: c.code, name: `코드 예시 ${i + 1}` });
  });
  s.addNotes(
    "[S2-02 컴포넌트 소개] 채팅 화면을 만드는 두 컴포넌트. st.chat_message(\"user\" / \"assistant\")는 아이콘이 붙은 말풍선 컨테이너로, with 블록 안에 쓴 내용이 말풍선 안에 그려진다. st.chat_input(...)은 입력창으로, 평소에는 None이고 글을 입력하고 Enter를 친 실행에서만 입력한 문자열을 돌려준다. if prompt := st.chat_input(...)의 :=(왈러스 연산자)는 값을 prompt에 담으면서 바로 if로 검사한다.\n" +
      "다음 장(S2-03)에서 이 두 컴포넌트로 app.py를 직접 작성한다."
  );
}

// ═════════ S2-03 라이브코딩 1: chat_message와 chat_input ═════════
{
  const s = d.slide("S2-03", "CONTENT", SEC1);
  d.header(s, {
    kicker: "직접 작성: app.py · 라이브코딩 1",
    title: "화면 UI 구성",
    subtitle: "`examples/02_echobot/echobot.py`",
  });
  d.code(s, {
    x: M.L, y: T, w: M.W, h: H, file: "app.py", size: 15.5, name: "코드 app.py",
    lines: [
      "import streamlit as st",
      "",
      'st.title("에코봇")',
      "",
      'st.caption("내 말을 따라하는 따라쟁이입니다.")',
      "",
      'if prompt := st.chat_input("따라쟁이에게 물어보기"):',
      '    with st.chat_message("user"):',
      "        st.markdown(prompt)",
      "",
      '    with st.chat_message("assistant"):',
      "        response = prompt",
      "        st.markdown(response)",
    ],
  });
  s.addNotes(
    "[S2-03 직접 작성: app.py · 라이브코딩 1] app.py에 작성 후 Ctrl + S. 앞 장(S2-02)에서 소개한 st.chat_message와 st.chat_input을 쓴다.\n" +
      "옛 부제(말로, 2026-12-10 사용자 요청으로 부제를 echobot.py 경로로 바꿔 화면에는 없음): 화면이 다시 실행되면서 첫 번째 대화가 사라집니다. 두 번째 말을 입력하면 화면이 다시 실행되면서 첫 번째 대화가 사라진다. 다음 장(S2-04)에서 세션 상태로 해결한다.\n" +
      "줄 배치는 examples/02_echobot/echobot.py와 같게 맞췄다(빈 줄 포함)."
  );
}

// ═════════ S2-04 라이브코딩 2: messages 목록 만들기 ═════════
{
  const s = d.slide("S2-04", "CONTENT", SEC1);
  d.header(s, {
    kicker: "직접 작성: app.py · 라이브코딩 2",
    title: "대화 목록 만들기",
    subtitle: "`session_state`에 빈 목록 `messages`를 추가합니다.",
  });
  const hc = 2.15;
  d.code(s, {
    x: M.L, y: T, w: M.W, h: hc, file: "app.py", right: "더한 줄을 노랗게 표시", start: 7, size: 17, focus: [1, 2], name: "코드 app.py",
    lines: [
      'if "messages" not in st.session_state:',
      "    st.session_state.messages = []",
      "",
      'if prompt := st.chat_input("따라쟁이에게 물어보기"):',
    ],
  });
  const y2 = T + hc + G;
  d.code(s, {
    x: M.L, y: y2, w: M.W, h: B - y2, file: "messages에 쌓일 모양", numbers: false, plain: true, size: 18, name: "코드 messages 모양",
    lines: [
      "[",
      '    {"role": "user", "content": "안녕"},',
      '    {"role": "assistant", "content": "안녕"},',
      "]",
    ],
  });
  s.addNotes(
    "[S2-04 직접 작성: app.py · 라이브코딩 2] 이전 코드의 chat_input 위(7~8행)에 초기화 2줄을 더한다(노랗게 표시한 줄). 줄 번호는 app.py 위쪽 6줄(import·제목·캡션) 다음부터.\n" +
      "옛 부제(말로, 2026-12-10 사용자 요청으로 부제를 바꿔 화면에는 없음): 카운터에서 배운 방법으로 session_state에 빈 목록을 만듭니다.\n" +
      "messages 데이터 모양(말로): 대화 한 개는 role(누가)과 content(무슨 말)를 가진 사전이고, 목록에 순서대로 쌓인다. 1차시 카운터의 if \"count\" not in st.session_state와 같은 방법이다.\n" +
      "다음 장(S2-05)에서 이 목록에 대화를 append로 넣는다."
  );
}

// ═════════ S2-05 라이브코딩 3: messages에 대화 추가 ═════════
{
  const s = d.slide("S2-05", "CONTENT", SEC1);
  d.header(s, {
    kicker: "직접 작성: app.py · 라이브코딩 3",
    title: "대화 추가하기",
    subtitle: "사용자 글과 챗봇 답을 `messages`에 차례로 저장합니다.",
  });
  d.code(s, {
    x: M.L, y: T, w: M.W, h: H, file: "app.py", right: "더한 줄을 노랗게 표시", start: 10, size: 16, focus: [2, 9], name: "코드 app.py",
    lines: [
      'if prompt := st.chat_input("따라쟁이에게 물어보기"):',
      '    st.session_state.messages.append({"role": "user", "content": prompt})',
      '    with st.chat_message("user"):',
      "        st.markdown(prompt)",
      "",
      '    with st.chat_message("assistant"):',
      "        response = prompt",
      "        st.markdown(response)",
      '    st.session_state.messages.append({"role": "assistant", "content": response})',
    ],
  });
  s.addNotes(
    "옛 부제(말로, 2026-12-10 사용자가 B안을 골라 화면에는 없음): append 2줄을 더합니다.\n" +
      "[S2-05 직접 작성: app.py · 라이브코딩 3] append 2줄(11행 사용자, 18행 챗봇)을 더한다(노랗게 표시한 줄). 7~9행은 앞 장(S2-04)의 초기화 코드.\n" +
      "말로: 글을 두 번 입력해도 말풍선은 여전히 방금 것만 보인다. 저장은 되지만 아직 다시 그리지 않기 때문이다.\n" +
      "연결 멘트: “저장은 됐습니다. 이제 저장된 대화를 다시 그려 주기만 하면 됩니다.”"
  );
}

// ═════════ S2-06 라이브코딩 4: 대화 출력하기 ═════════
{
  const s = d.slide("S2-06", "CONTENT", SEC1);
  d.header(s, {
    kicker: "직접 작성: app.py · 라이브코딩 4",
    title: "대화 출력하기",
    subtitle: "화면이 다시 실행돼도 앞선 대화가 남도록, 저장된 대화를 다시 그립니다.",
  });
  // 2026-12-10 사용자 요청으로 실행 확인 상자를 지우고(말로) 코드를 키움
  d.code(s, {
    x: M.L, y: T, w: M.W, h: H, file: "app.py", right: "더한 줄을 노랗게 표시", start: 7, size: 18, lh: 1.6, focus: [5, 6, 7], name: "코드 app.py",
    lines: [
      'if "messages" not in st.session_state:',
      "    st.session_state.messages = []",
      "",
      "",
      "for message in st.session_state.messages:",
      '    with st.chat_message(message["role"]):',
      '        st.markdown(message["content"])',
      "",
      "",
      'if prompt := st.chat_input("따라쟁이에게 물어보기"):',
    ],
  });
  s.addNotes(
    "옛 부제(말로, 2026-12-10 사용자가 A안을 골라 화면에는 없음): 저장된 대화를 위에서부터 다시 그리는 for 반복문 3줄을 더합니다.\n" +
      "[S2-06 직접 작성: app.py · 라이브코딩 4] 초기화 코드와 chat_input 사이(11~13행)에 for 반복문 3줄을 더한다(노랗게 표시한 줄). 줄 번호는 examples/02_echobot/echobot.py와 같다.\n" +
      "말로: 실행될 때마다 messages에 쌓인 대화를 위에서부터 다시 그리므로, 화면이 다시 실행돼도 앞선 대화가 남는다.\n" +
      "실행 확인(말로, 2026-12-10 사용자 요청으로 확인 상자를 지워 화면에는 없음): \"여러 문장을 연달아 입력해도 이전 말풍선이 모두 남아 있나요?\""
  );
}

// ═════════ S2-07 에코봇 전체 코드 ═════════
{
  const s = d.slide("S2-07", "CONTENT", SEC1);
  d.header(s, { kicker: "직접 작성: app.py · 전체 코드", title: "에코봇 전체 코드" });
  d.code(s, {
    x: M.L, y: T0, w: M.W, h: B - T0, file: "app.py  ·  참고 정답 examples/02_echobot/echobot.py", size: 11, lh: 1.25, name: "코드 app.py 전체",
    lines: [
      "import streamlit as st",
      "",
      'st.title("에코봇")',
      "",
      'st.caption("내 말을 따라하는 따라쟁이입니다.")',
      "",
      'if "messages" not in st.session_state:',
      "    st.session_state.messages = []",
      "",
      "",
      "for message in st.session_state.messages:",
      '    with st.chat_message(message["role"]):',
      '        st.markdown(message["content"])',
      "",
      "",
      'if prompt := st.chat_input("따라쟁이에게 물어보기"):',
      '    st.session_state.messages.append({"role": "user", "content": prompt})',
      '    with st.chat_message("user"):',
      "        st.markdown(prompt)",
      "",
      '    with st.chat_message("assistant"):',
      "        response = prompt",
      "        st.markdown(response)",
      '    st.session_state.messages.append({"role": "assistant", "content": response})',
    ],
  });
  s.addNotes(
    "[S2-07 에코봇 전체 코드] examples/02_echobot/echobot.py 1~24행 전체. 지금까지 쓴 app.py와 같은지 맞춰 본다.\n" +
      "막혔을 때(말로): examples/02_echobot/echobot.py를 열어 전체 복사(Ctrl + A, Ctrl + C) → app.py에 전체 붙여 넣기(Ctrl + A, Ctrl + V) → Ctrl + S. app.py는 다음 구간부터 쓰지 않으므로 여기서 맞춰 두면 된다."
  );
}

// ═════════ S2-08 원리 정리: 에코봇 실행 흐름 ═════════
{
  const s = d.slide("S2-08", "CONTENT", SEC1);
  d.header(s, { kicker: "원리 정리", title: "에코봇 실행 흐름" });
  d.placeholder(s, {
    kind: "motion", id: "M2", x: M.L, y: T0, w: M.W, h: B - T0,
    title: "에코봇이 대화를 화면에 그리는 순서",
    name: "`echobot-loop` · 신규 제안 (제작 여부 확정 필요)",
    desc: ["입력 → 재실행으로 화면 비움 → 저장된 대화 다시 그리기 → 새 말풍선 추가 및 저장"],
    note: "1막: 새 글을 입력하면 화면을 처음부터 다시 그립니다. · 2막: 저장된 대화를 먼저 그린 뒤 새 말풍선을 아래에 덧붙입니다.",
  });
  s.addNotes(
    "[S2-08 원리 정리: 에코봇 실행 흐름] 말로: 채팅 앱의 본질은 ‘저장된 대화 다시 그리기 + 새 말풍선 덧붙이기’의 반복입니다. 이제 response = prompt 딱 이 한 자리(echobot.py 22행)를 제미나이 호출로 바꾸면 진짜 AI 챗봇이 됩니다!\n" +
      "자리 표시 M2(모션 도해 echobot-loop, 신규 제안 · 제작 여부 확정 필요): 요소 = st.session_state.messages 리스트, 채팅 화면(st.chat_message 말풍선들), 입력창(st.chat_input). 동작 = 사용자가 두 번째 글을 입력하면 ① 재실행과 함께 화면이 비워지고 → ② messages 리스트에 있던 이전 대화가 순서대로 먼저 다시 그려진 뒤 → ③ 새 질문·답변 말풍선이 추가되며 리스트에도 저장된다. 1막: 새 글을 입력하면 화면을 처음부터 다시 그립니다. 2막: 저장된 대화를 먼저 그린 뒤 새 말풍선을 아래에 덧붙입니다."
  );
}

// ═════════ 구간 오프너 2 ═════════
d.opener(SEC2, 2);

// ═════════ S2-09 개념 해부: API와 .env ═════════
{
  const s = d.slide("S2-09", "CONTENT", SEC2);
  d.header(s, { kicker: "개념 해부 · 제미나이 API", title: "제미나이 API와 API 키" });
  // 2026-12-11 사용자 요청: 도해만 남기고 API·API 키 뜻풀이 상자와 핵심 띠는 말로(노트로 옮김).
  d.placeholder(s, {
    kind: "static", id: "S4", x: M.L, y: T0, w: M.W, h: B - T0,
    title: "내 노트북 ↔ API ↔ 구글 서버",
    desc: ["내 노트북(`chatbot.py` + `.env`)", "↔ 인터넷 창구(API) ↔ 구글 서버(제미나이 모델)"],
    note: "경계와 역할: 2차시부터 인터넷이 꼭 필요한 이유, API 키의 역할",
  });
  s.addNotes(
    "[S2-09 개념 해부] 도해만 보여 주는 장(2026-12-11 사용자 요청, 뜻풀이 상자 2개와 핵심 띠는 화면에서 뺌).\n" +
      "핵심(말로, 화면에는 없음): 모델은 구글 서버에서 돌고, 우리 코드는 열쇠(API 키)를 붙여 요청만 보낸다.\n" +
      "말로: API = 구글 서버에서 실행되는 제미나이에게 글을 보내고 답을 받는 창구(2차시부터 인터넷 필수). API 키 = 내 이름으로 요청을 보낸다는 비밀번호(Google AI Studio https://aistudio.google.com/apikey 발급 화면 안내). .env에 따로 두는 이유는 구간 2-3의 S2-31에서 다룬다.\n" +
      "자리 표시 S4(정적 도해): 내 노트북(파이썬 코드 + 깃 업로드에서 제외되는 .env), 인터넷 API 요청·응답 구간, 구글 서버(제미나이 모델) 사이의 경계와 역할."
  );
}

// ═════════ S2-10 ~ S2-29 키 발급 · 사용량 및 결제 (단계마다 한 장) ═════════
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
  const s = d.slide(o.id, "CONTENT", SEC2);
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
    ...g, id: "S2-10", cur: 0, shot: "S2-10.png",
    callout: { tone: "blue", label: "처음이면", body: "서비스 약관에 동의하면 기본 프로젝트와 API 키가 저절로 만들어집니다." },
    notes:
      old + "수업 진행(2026-12-11 사용자 결정): 2-2 구간은 강의계획서대로 2분. S2-10~S2-29는 진행 줄만 짚으며 빠르게 넘기고, 하는 방법은 수업 뒤 참고용이다.\n" +
      "[S2-10 프로젝트 만들기 1/3: [프로젝트] 열기] 출처: Google AI Studio 문서(aistudio.google.com/docs/api-key), 2026-12-10 확인. 주소: https://aistudio.google.com/projects\n" +
      "말로: 프로젝트는 키와 사용량, 결제를 묶는 단위다. 뒤에서 볼 비율 제한과 지출 한도가 모두 키가 아니라 프로젝트마다 걸린다. 수업에서는 나눠 준 키를 쓰므로 이런 기능이 있다 정도로 짚는다.\n" +
      "참고(문서 내용): 처음 쓰는 사람은 서비스 약관(Terms of Service)에 동의하면 기본 구글 클라우드 프로젝트와 API 키가 자동으로 만들어진다. 이미 구글 클라우드 계정이 있으면 기본 프로젝트가 생기지 않으니, [프로젝트]에서 [프로젝트 가져오기](Import projects)로 가져온다.\n" +
      "화면 캡처: assets/captures/S2-10.png. 왼쪽 메뉴 [프로젝트]에 빨간 테두리. 프로젝트 ID·이메일은 가림.",
  });
  stepSlide({
    ...g, id: "S2-11", cur: 1, shot: "S2-11.png",
    notes:
      old + "[S2-11 프로젝트 만들기 2/3: [새 프로젝트 만들기]] 단추 이름은 2026-12-10 한글 화면 캡처로 맞췄다(옆에 [프로젝트 가져오기]). [프로젝트] 페이지에서는 한 번에 10개까지 만들 수 있다.\n" +
      "말로(목록 보며): 목록의 Colorist 프로젝트에 '선불 결제 필요'가 보인다. 뒤의 선불 전환(S2-21)으로 이을 수 있다.\n" +
      "화면 캡처: assets/captures/S2-11.png. [프로젝트] 목록, [새 프로젝트 만들기]에 빨간 테두리.",
  });
  stepSlide({
    ...g, id: "S2-12", cur: 2, shot: "S2-12.png",
    notes:
      old + "[S2-12 프로젝트 만들기 3/3: 이름 정하기] 새 프로젝트 창에서 이름을 적고 만든다. 예: streamlit-chatbot.\n" +
      "화면 캡처: assets/captures/S2-12.png. [새 프로젝트 만들기]를 눌러 뜬 창, 이름 칸에 빨간 테두리. 찍을 때 창만 열고 취소했다(프로젝트는 만들지 않음).",
  });
}

// ── 키 발급 · API 키 (옛 S2-11) ──
{
  const g = {
    kicker: "키 발급 · API 키", title: "API 키 발급 방법", subtitle: "앞에서 만든 프로젝트 안에 내 이름으로 된 키를 만듭니다.",
    steps: [
      { main: "왼쪽 메뉴 **[API 키]** 열기", sub: "`aistudio.google.com/apikey`" },
      { main: "**[API 키 만들기]** 누르기", sub: "안내 창에서 프로젝트를 고릅니다" },
      { main: "키 복사하기", sub: "다음 구간에서 `.env`에 붙여 넣습니다" },
    ],
  };
  const old = "(옛 S2-11 API 키 발급 방법을 단계마다 한 장으로 나눔, 2026-12-11 사용자 요청) ";
  stepSlide({
    ...g, id: "S2-13", cur: 0, shot: "S2-13.png",
    notes:
      old + "옛 부제(2026-12-10 2-2를 8장으로 다시 짜며 바꿈): Google AI Studio에서 내 이름으로 된 키를 만듭니다.\n" +
      "[S2-13 API 키 1/3: [API 키] 열기] 출처: Google AI Studio 문서(aistudio.google.com/docs/api-key, get-started), 2026-12-06 확인, 2026-12-10 다시 확인. 주소: https://aistudio.google.com/apikey\n" +
      "말로: 키는 무료로 만들고, 결제를 연결하지 않아도 무료 등급(요청 수 제한 있음)으로 바로 쓴다. 키는 비밀번호처럼 다룬다(깃이나 단체 대화방에 올리지 않는다).\n" +
      "참고(문서 내용): 이미 구글 클라우드 계정이 있으면 기본 프로젝트가 자동으로 생기지 않는다. [프로젝트]에서 프로젝트를 가져온 뒤 [API 키]에서 키를 만든다. 가져온 프로젝트는 무료 등급을 쓰기 전에 프로젝트 확인(verification)이 필요할 수 있다.\n" +
      "화면 캡처: assets/captures/S2-13.png. 왼쪽 메뉴 [API 키]에 빨간 테두리.",
  });
  stepSlide({
    ...g, id: "S2-14", cur: 1, shot: "S2-14.png",
    notes:
      old + "[S2-14 API 키 2/3: [API 키 만들기]] [API 키 만들기](영어 화면의 Create API key)를 누르면 안내 창에서 키를 넣을 프로젝트를 골라 키-프로젝트 짝을 만든다(2026-12-10 문서 확인). 앞에서 만든 프로젝트를 고른다.\n" +
      "화면 캡처: assets/captures/S2-14.png. [API 키 만들기]를 눌러 뜬 창, 프로젝트 고르는 칸에 빨간 테두리. 찍을 때 창만 열고 취소했다(키는 만들지 않음).",
  });
  stepSlide({
    ...g, id: "S2-15", cur: 2, shot: "S2-15.png",
    callout: { tone: "blue", label: "수업 당일", body: "강사가 나눠 준 키를 씁니다. 이 방법은 수업 뒤 내 키를 만들 때 씁니다." },
    notes:
      old + "[S2-15 API 키 3/3: 키 복사] [API 키] 목록에서 키를 복사한다. 다음 구간(2-3)에서 .env에 붙여 넣는다.\n" +
      "말로: 수업 당일에는 편의를 위해 강사가 나눠 준 키를 쓴다. 이 장들은 수업 뒤 자기 키를 만들 때 보는 방법이다.\n" +
      "말로(다음 장들로 잇기): 여기부터는 왼쪽 메뉴의 '사용량 및 결제' 묶음을 사용량 → 비율 제한 → 결제(선불 전환·충전) → 지출 순서로 짚는다. 메뉴에서는 [지출]이 [결제]보다 위에 있지만, 결제부터 본다.\n" +
      "화면 캡처: assets/captures/S2-15.png. [API 키] 목록의 복사 아이콘에 빨간 테두리. 키 끝자리·프로젝트 ID는 가림.",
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
    ...g, id: "S2-16", cur: 0, shot: "S2-16.png",
    notes:
      old + "[S2-16 사용량 1/3: [사용량] 열기] 출처: Google AI Studio 문서(aistudio.google.com/docs/billing의 Usage 링크), 2026-12-10 확인. 주소: https://aistudio.google.com/usage\n" +
      "말로: [사용량]에서 프로젝트가 요청을 얼마나 보냈는지, 오류가 얼마나 났는지 본다. 이런 기능이 있다 정도로 짚는다.\n" +
      "화면 캡처: assets/captures/S2-16.png. 왼쪽 메뉴 [사용량]에 빨간 테두리.",
  });
  stepSlide({
    ...g, id: "S2-17", cur: 1, shot: "S2-17.png",
    notes:
      old + "[S2-17 사용량 2/3: 프로젝트 고르기] 화면 위쪽 Project 칸에서 프로젝트를, 옆 기간 칸에서 기간(28일 등)을 고른다. 사용량은 프로젝트마다 따로 센다.\n" +
      "화면 캡처: assets/captures/S2-17.png. Project 칸에 빨간 테두리. streamlit 프로젝트(Tier 1).",
  });
  stepSlide({
    ...g, id: "S2-18", cur: 2, shot: "S2-18.png",
    callout: { tone: "blue", label: "다음 장", body: "요청이 너무 몰리면 비율 제한에 걸려 `429` 오류가 납니다." },
    notes:
      old + "[S2-18 사용량 3/3: 요청 수와 오류] 화면 항목(2026-12-10 캡처로 확인): 총 입력 토큰·총 출력 토큰·총 요청 카드, 총 API 요청 수·총 API 오류 수 그래프(오류는 400 BadRequest 같은 코드별로 나뉨).\n" +
      "말로: 수업 중 429 오류가 잦으면 여기서 요청이 몰린 시각을 확인할 수 있다. 다음 장의 비율 제한으로 넘어간다.\n" +
      "화면 캡처: assets/captures/S2-18.png. 요청 수·오류 그래프에 빨간 테두리. streamlit 프로젝트의 28일 사용량(총 요청 104건).",
  });
}

// ═════════ S2-19 비율 제한 1/2: 뜻풀이 ═════════
// 2026-12-11 사용자 요청으로 옛 S2-13을 뜻풀이 장과 캡처 장 2장으로 나눴다(순서는 내가 정함: 뜻 → 숫자).
{
  const s = d.slide("S2-19", "CONTENT", SEC2);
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
      "[S2-19 비율 제한 1/2: 뜻풀이] 출처: Google AI Studio 문서(aistudio.google.com/docs/rate-limits, billing), 2026-12-10 확인.\n" +
      "말로: 비율 제한은 일정 시간에 보낼 수 있는 요청의 양이다. RPM(분당 요청 수), TPM(분당 입력 토큰 수), RPD(하루 요청 수) 가운데 하나라도 넘으면 429 RESOURCE_EXHAUSTED 오류가 난다. 제한은 키가 아니라 프로젝트마다 걸려서, 키를 여러 개 만들어도 한 프로젝트면 한도를 같이 쓴다.\n" +
      "참고(문서 내용): RPD는 미국 태평양 시간 자정에 초기화된다(한국 시간으로 겨울 오후 5시, 여름 오후 4시). 문서는 적힌 한도도 보장되지 않는다고 한다."
  );
}

// ═════════ S2-20 비율 제한 2/2: 무료와 Tier 1 비교 ═════════
{
  const s = d.slide("S2-20", "CONTENT", SEC2);
  d.header(s, {
    kicker: "사용량 및 결제 · 비율 제한",
    title: "비율 제한",
    subtitle: "무료 등급은 요청 수 제한이 있어, 수업은 유료 키로 진행합니다.",
  });
  const w = M.W - CW - G;
  const hs2 = (H - 0.14) / 2; // 그림 비율 8.37 x 1.71in(4.89, CSS 1240x254)
  shot(s, "S2-20-free.png", { x: M.L, y: T, w, h: hs2 });
  shot(s, "S2-20-paid.png", { x: M.L, y: T + hs2 + 0.14, w, h: hs2 });
  d.callout(s, {
    tone: "orange", label: "무료 키를 여럿이 쓰면", stack: true, x: M.L + w + G, y: T, w: CW, h: H, size: 15,
    body: "15명이 1분에 한 번씩만 보내도 한도가 찹니다. Tier 1은 분당 4,000번입니다.",
  });
  s.addNotes(
    "(옛 S2-13 비율 제한을 뜻풀이 장과 캡처 장으로 나눔, 2026-12-11 사용자 요청) " +
      "[S2-20 비율 제한 2/2: 무료와 Tier 1 비교] 문서에는 gemini-3.5-flash-lite의 등급별 숫자가 없어 AI Studio [비율 제한] 화면에서 확인했다(2026-12-10): 무료 RPM 15 · TPM 250K · RPD 500, Tier 1 RPM 4K · TPM 4M · RPD 150K.\n" +
      "말로: 무료 키 하나를 수강생 모두가 같이 쓰면 몇 명만 동시에 보내도 1분 한도가 찬다(05 예제는 글 하나에 요청이 두 번 나감). 그래서 수업은 결제를 연결한 유료 키로 진행한다. 유료 등급은 결제 계정마다 정해지고, 1등급은 결제를 연결하고 선불로 5달러 이상 넣으면 된다. 방법은 다음 장(S2-21)부터.\n" +
      "화면 캡처: assets/captures/S2-20-free.png(위, 무료 등급 프로젝트) · S2-20-paid.png(아래, Tier 1 프로젝트). Gemini 3.5 Flash Lite 줄에 빨간 테두리. 무료 화면은 '모든 모델'을 켜야 이 모델이 나와서, 다른 모델 줄은 찍을 때 화면에서만 숨겼다. 그림을 키우려고 Project·기간 줄과 설명 줄도 찍을 때 화면에서만 숨겼다. 화면 위 '등급 비교'를 쓰면 한 화면에서 등급끼리 차이도 볼 수 있다."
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
    ...g, id: "S2-21", cur: 0, shot: "S2-21.png",
    notes:
      old + "[S2-21 선불 전환 1/3: [결제] 열기] 앞 장(S2-20 비율 제한)에서 이어: 유료 등급(1등급)이 되려면 결제를 연결하고 선불로 5달러 이상 넣는다. 무료에서 1등급으로 올리는 것은 보통 곧바로 적용된다. 출처: Google AI Studio 결제 문서(aistudio.google.com/docs/billing, Migrate to prepay), 2026-12-10 확인. 주소: https://aistudio.google.com/billing\n" +
      "말로: 후불제는 쓴 만큼 나중에 청구되고, 선불제는 미리 충전한 만큼만 쓴다. 구글은 제미나이 API 결제를 후불에서 선불로 옮기는 중이라, 예전에 후불로 결제를 연결한 계정은 계정 알림에 적힌 날짜까지 선불로 바꿔야 한다.\n" +
      "화면 캡처: assets/captures/S2-21.png. 왼쪽 메뉴 [결제]에 빨간 테두리. 결제 계정 ID는 가림.",
  });
  stepSlide({
    ...g, id: "S2-22", cur: 1, shot: "S2-22.png",
    callout: { tone: "blue", label: "새 계정", body: "지금 결제를 처음 연결하면 선불제가 기본이라 이 과정이 필요 없습니다." },
    notes:
      old + "[S2-22 선불 전환 2/3: [선불 결제 설정]] 단추 이름은 2026-12-10 한글 화면 캡처로 맞췄다: 후불 결제 계정을 고르면 '이 계정에는 선불 결제가 필요합니다' 안내와 [선불 결제 설정] 단추가 뜬다(영어 문서의 Switch to Prepay).\n" +
      "참고(문서 내용): 바뀌는 것은 제미나이 API 사용분뿐이고, 같은 결제 계정의 다른 구글 클라우드 서비스는 후불 그대로다. 선불에서 후불로 되돌리는 것은 지원하지 않는다고 적혀 있다(다만 환불 항목에는 조건을 갖춘 계정은 후불로 올릴 수 있다는 말도 있어 문서끼리 어긋남). 청구서(오프라인) 결제 계정은 선불을 쓸 수 없다.\n" +
      "화면 캡처: assets/captures/S2-22.png. 선불이 필요한 결제 계정을 고른 [결제] 화면, [선불 결제 설정]에 빨간 테두리. 단추는 누르지 않았다.",
  });
  stepSlide({
    ...g, id: "S2-23", cur: 2, shot: "S2-23.png",
    notes:
      old + "[S2-23 선불 전환 3/3: 첫 잔액 채우기] 전환을 확인한 뒤 결제를 마치지 않고 그만두면 연결된 프로젝트의 서비스가 잠깐 끊길 수 있으니 충전까지 한 번에 마친다(문서 내용). 충전 방법은 다음 장(S2-24)부터.\n" +
      "화면 캡처: assets/captures/S2-23.png. 선불 결제 계정의 크레딧 잔액 칸에 빨간 테두리. 잔액·결제 계정 ID는 가림.",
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
    ...g, id: "S2-24", cur: 0, shot: "S2-24.png",
    notes:
      old + "옛 부제(2026-12-10 사용자 요청으로 부제를 자동 충전 끄기 문장으로 바꿈): 충전한 만큼 쓰고, 잔액이 0이 되면 API가 멈춥니다.\n" +
      "[S2-24 선불 충전 1/3: [크레딧 구매하기]] 출처: Google AI Studio 결제 문서(aistudio.google.com/docs/billing, Buy credits·auto-reload), 2026-12-10 확인. [크레딧 구매하기] = Buy credits. [결제] 화면의 크레딧 카드에 있다.\n" +
      "말로: [결제]에서 크레딧을 사 두면 그만큼만 쓴다.\n" +
      "화면 캡처: assets/captures/S2-24.png. [크레딧 구매하기]에 빨간 테두리. 잔액·거래 금액·결제 계정 ID는 가림. 단추는 누르지 않았다.",
  });
  stepSlide({
    ...g, id: "S2-25", cur: 1, shot: "S2-25.png",
    notes:
      old + "[S2-25 선불 충전 2/3: 금액과 결제 수단] 크레딧은 산 날부터 12개월 뒤 사라지고 환불되지 않는다. 한 번에 넣을 수 있는 최대 금액은 5,000달러(문서 내용).\n" +
      "화면 캡처: assets/captures/S2-25.png (2026-12-11 사용자 요청으로 창만 열어 찍음). [크레딧 구매하기]를 눌러 뜨는 '결제하기' 창(결제 수단 + 결제 금액 지정). 금액을 고르지 않았고 [결제하기]는 누르지 않았으며, 페이지를 다시 불러 창을 닫았다. 카드사·끝자리와 금액은 가림.",
  });
  stepSlide({
    ...g, id: "S2-26", cur: 2, shot: "S2-26.png",
    callout: { tone: "orange", label: "잔액이 0이 되면", body: "API가 곧바로 멈추고 `402` 오류가 납니다. 다시 충전하면 풀립니다." },
    notes:
      old + "[S2-26 선불 충전 3/3: 자동 충전 끄기] 선불 계정의 [결제] 화면 크레딧 카드에 '선불', '자동 충전: 사용 중지'처럼 상태가 바로 보인다. 켜고 끄는 것은 [자동 충전 설정](Setup/Manage auto-reload)에서 한다(캡처 때 누르지 않아 안쪽 화면은 확인하지 않음).\n" +
      "말로: 잔액이 0이 되면 그 결제 계정에 묶인 모든 프로젝트에서 제미나이 API가 곧바로 멈추고 402 오류(Payment Required)가 난다. 자동 충전은 잔액이 정한 금액 아래로 내려가면 저절로 다시 채우는 기능인데, 수업이나 연습에는 꺼 두는 편이 안전하다. 끄면 넣어 둔 금액이 확실한 상한이 된다(다음 장들의 월 지출 한도는 실험 기능이라 조금 넘을 수 있음). 꼭 켜야 하면 자동 충전 관리의 월 한도(Monthly Limit)를 걸어 둔다.\n" +
      "참고(문서 내용): 문서는 서비스가 끊기지 않도록 자동 충전을 켜 두라고 권한다. 처음 충전할 때 자동 충전이 켜진 채로 나오는지는 문서에 없다. 사용량 반영이 10분쯤 늦어 잔액이 잠깐 마이너스가 될 수 있고, 그 금액은 다음 충전에서 빠진다.\n" +
      "화면 캡처: assets/captures/S2-26.png. '자동 충전: 사용 중지'와 [자동 충전 설정]에 빨간 테두리. 금액은 가림.",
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
    ...g, id: "S2-27", cur: 0, shot: "S2-27.png",
    notes:
      old + "[S2-27 지출 한도 1/3: [지출] 열기] 앞 장(S2-26)에서 이어: 선불에 자동 충전을 끄면 넣어 둔 금액이 1차 상한이고, 지출 한도는 프로젝트마다 거는 2차 안전장치다. 출처: Google AI Studio 결제 문서(aistudio.google.com/docs/billing), 2026-12-10 확인. 주소: https://aistudio.google.com/spend\n" +
      "말로: 수업에서는 나눠 준 키를 쓰므로 이런 기능이 있다 정도로 짚고 넘어간다.\n" +
      "화면 캡처: assets/captures/S2-27.png. 왼쪽 메뉴 [지출]에 빨간 테두리.",
  });
  stepSlide({
    ...g, id: "S2-28", cur: 1, shot: "S2-28.png",
    notes:
      old + "[S2-28 지출 한도 2/3: [지출 한도 수정]] 단추 이름은 2026-12-10 한글 화면 캡처로 맞췄다(월 지출 한도 '실험용' 칸의 [지출 한도 수정] = Edit spend cap). 화면에도 '10분 지연 시간 동안 초과분이 발생할 수 있습니다. 매월 1일(태평양 표준시)에 재설정됩니다.'라고 적혀 있다.\n" +
      "화면 캡처: assets/captures/S2-28.png. streamlit 프로젝트의 [지출] 화면(월 지출 한도 ₩6 / ₩15,000), [지출 한도 수정]에 빨간 테두리.",
  });
  stepSlide({
    ...g, id: "S2-29", cur: 2, shot: "S2-29.png",
    callout: { tone: "orange", label: "주의", body: "실험 기능입니다. 사용량이 10분쯤 늦게 반영되어 한도를 조금 넘을 수 있습니다." },
    notes:
      old + "[S2-29 지출 한도 3/3: 금액 적고 저장] 말로: 한도는 키마다가 아니라 프로젝트마다 걸리고, 그 프로젝트의 모든 키 사용량이 합쳐진다.\n" +
      "참고(문서 내용): 프로젝트의 소유자·편집자·관리자만 설정할 수 있다. 실험 기능이고, 사용량 반영이 10분쯤 늦어 그사이 한도를 넘을 수 있다(배치 작업처럼 오래 도는 요청은 더 넘을 수 있음). 이와 별도로 결제 계정에는 등급별 월 상한(1등급 250달러, 2등급 2,000달러)이 있어, 거기에 닿으면 다음 달 1일까지 그 계정의 모든 프로젝트가 멈춘다. 청구서(오프라인) 결제 계정에서는 쓸 수 없다.\n" +
      "화면 캡처: assets/captures/S2-29.png (2026-12-11 사용자 요청으로 창만 열어 찍음). [지출 한도 수정]을 눌러 뜨는 창(금액 칸과 저장 단추). 값은 바꾸지 않고 취소로 닫았다.",
  });
}

// ═════════ 구간 오프너 3 ═════════
d.opener(SEC3, 3);

// ═════════ S2-30 개념 해부: 환경 변수란 ═════════
// 2026-12-10 사용자 요청으로 넣은 장: .env를 만들기 전에 환경 변수부터 설명한다.
{
  const s = d.slide("S2-30", "CONTENT", SEC3);
  d.header(s, {
    kicker: "개념 해부 · 환경 변수",
    title: "환경 변수란?",
    subtitle: "프로그램 바깥에 `이름=값`으로 두고, 코드가 이름으로 꺼내 쓰는 설정입니다.",
  });
  const hc = 1.6;
  d.code(s, {
    x: M.L, y: T, w: M.W, h: hc, file: "환경 변수 한 개", numbers: false, plain: true, size: 28, name: "코드 환경 변수 예시",
    lines: ["GEMINI_API_KEY=AQ.Ab8RN6I***************"],
  });
  const y2 = T + hc + G;
  const cw = (M.W - 2 * G) / 3;
  const cards = [
    { label: "이름", tone: "blue", body: ["`GEMINI_API_KEY`", "코드가 값을 찾을 때 부르는 이름"] },
    { label: "값", tone: "violet", body: ["**실제 API 키**", "코드에는 적지 않고 바깥에 둡니다"] },
    { label: "코드에서는", tone: "orange", body: ["**이름만** 적고", "실행할 때 값을 꺼내 씁니다"] },
  ];
  cards.forEach((c, i) => d.card(s, { x: M.L + i * (cw + G), y: y2, w: cw, h: B - y2, size: 23, gap: 18, lh: 1.45, pad: 0.4, ...c }));
  s.addNotes(
    "[S2-30 개념 해부: 환경 변수] 2026-12-10 사용자 요청으로 넣은 장. .env(다음 장 S2-31)를 만들기 전에 환경 변수가 무엇인지부터 설명한다.\n" +
      "말로: 환경 변수는 프로그램 바깥에서 프로그램에 건네는 '이름=값' 설정이다. 코드에는 이름(GEMINI_API_KEY)만 적고, 실행할 때 그 이름으로 값을 꺼내 쓴다. 그래서 키 값을 코드에 직접 적지 않아도 된다. 값을 꺼내는 코드(load_dotenv(), os.getenv())는 2-4 구간 S2-37에서 본다.\n" +
      "화면의 키(AQ.Ab8RN6I***************)는 앞부분만 보이고 나머지를 가린 예시다. 실제 키를 화면에 띄우지 않는다.\n" +
      "다음 장 연결: “이 환경 변수를 적어 두는 파일이 .env입니다.”"
  );
}

// ═════════ S2-31 개념 해부: .env 파일이란 ═════════
{
  const s = d.slide("S2-31", "CONTENT", SEC3);
  d.header(s, {
    kicker: "개념 해부 · .env 파일",
    title: "`.env` 파일이란?",
    subtitle: "API 키 같은 환경 변수를 `이름=값`으로 적어 두는 파일입니다.",
  });
  const lw = 6.9;
  d.placeholder(s, {
    kind: "image", x: M.L, y: T, w: lw, h: H,
    title: "`.env` 파일 아이콘·그림",
    desc: ["코드와 따로 놓인 `.env` 파일", "(예: 열쇠가 든 파일 → 코드가 꺼내 씀)"],
    note: "아이콘이나 그림이 준비되면 이 상자를 지우고 넣습니다",
  });
  const rx = M.L + lw + G;
  d.card(s, {
    x: rx, y: T, w: M.R - rx, h: H, label: "왜 따로 두나요?", tone: "orange", size: 17, gap: 14, lh: 1.45,
    body: [
      "코드에 키를 적으면, 코드를 나누거나 깃허브에 올릴 때 **키도 함께 새어 나갑니다.**",
      "`.env`는 `.gitignore`에 들어 있어 **깃에 올라가지 않습니다.**",
      { t: "`.env.example`은 키 자리만 적힌 견본이라 깃에 올라가 있습니다.", color: K.slate, size: 15 },
    ],
  });
  s.addNotes(
    "옛 부제(말로, 2026-12-10 앞에 환경 변수 장 S2-30을 넣으며 부제를 바꿔 화면에는 없음): API 키처럼 코드에 적으면 안 되는 값을 따로 적어 두는 설정 파일입니다.\n" +
      "[S2-31 개념 해부: .env 파일] .env는 프로그램이 읽을 설정 값을 이름=값 꼴로 적어 두는 글 파일이다. 코드에는 키를 직접 적지 않고, chatbot.py 15~16행처럼 load_dotenv()로 .env를 읽은 뒤 os.getenv(\"GEMINI_API_KEY\")로 이름에 맞는 값을 꺼내 쓴다(자세한 코드 해설은 구간 2-4에서).\n" +
      "왜 따로 두나: 코드에 직접 적으면 공유하거나 깃허브에 올릴 때 키가 새어 나간다. 이 저장소의 .gitignore에 .env가 들어 있어 깃에 올라가지 않는다. .env.example은 키 자리(your_api_key_here)만 적힌 견본이라 저장소에 들어 있고, 다음 장들에서 이것을 복사해 .env를 만든다.\n" +
      "자리 표시(이미지): 왼쪽에 .env 파일을 나타내는 아이콘이나 그림을 넣을 자리. 사용자가 직접 넣는다."
  );
}

// ═════════ S2-32 키 설정 1단계: .env 파일 만들기 ═════════
{
  const s = d.slide("S2-32", "CONTENT", SEC3);
  d.header(s, {
    kicker: "환경 설정 · 키 설정 1/3",
    title: "1단계: `.env` 파일 만들기",
    subtitle: "탐색기 빈 곳 우클릭 → **[새 파일(New File)]** → 파일 이름 `.env` 입력",
  });
  const hk = 0.72;
  d.placeholder(s, {
    kind: "capture", x: M.L, y: T, w: M.W, h: H - hk - 0.2,
    title: "탐색기에 놓인 `.env`",
    desc: "`README.md` 옆에 보이는 `.env`",
  });
  d.callout(s, { tone: "orange", label: "주의", x: M.L, y: B - hk, w: M.W, h: hk, body: "반드시 `README.md`와 **같은 최상위 위치**에 만듭니다." });
  s.addNotes(
    "[S2-32 키 설정 1단계] VS Code 왼쪽 탐색기 빈 곳 우클릭 → [새 파일(New File)] → 파일 이름 .env 입력. .env는 반드시 README.md와 같은 최상위 위치에 만든다(폴더 안에 만들면 앱이 키를 찾지 못한다).\n" +
      "자리 표시(화면 캡처): 기획안에 없던 자리. 탐색기에서 .env가 README.md 옆에 있는 모습. 필요 없으면 지운다."
  );
}

// ═════════ S2-33 키 설정 2단계: 견본 붙여 넣기 ═════════
{
  const s = d.slide("S2-33", "CONTENT", SEC3);
  d.header(s, {
    kicker: "환경 설정 · 키 설정 2/3",
    title: "2단계: 견본 내용 붙여 넣기",
    subtitle: "`.env.example` 내용을 복사해 `.env`에 붙여 넣습니다.",
  });
  // 2026-12-10 사용자가 A안을 골라 나란히 놓던 두 상자를 위아래로 쌓았다(코드를 키우고 단축키를 상자 탭 바에 붙임).
  const hc = 1.5, ga = 0.8;
  const y1 = T + (H - hc * 2 - ga) / 2; // 묶음을 본문 영역 가운데에
  const y2 = y1 + hc + ga;
  const line = ["GEMINI_API_KEY=your_api_key_here"];
  d.code(s, { x: M.L, y: y1, w: M.W, h: hc, file: ".env.example", numbers: false, plain: true, size: 28, lines: line, name: "코드 .env.example" });
  d.code(s, { x: M.L, y: y2, w: M.W, h: hc, file: ".env", numbers: false, plain: true, size: 28, lines: line, name: "코드 .env" });
  // 탭 바 오른쪽 단축키: code()의 right(11.5pt)보다 크게 직접 쓴다.
  const barH = px(40);
  [[y1, "① 복사   Ctrl + A  →  Ctrl + C"], [y2, "② 붙여 넣기   Ctrl + V"]].forEach(([y, label]) => {
    d.txt(s, [{ t: [{ text: label, options: { fontSize: 17, bold: true, color: HEX.onDark } }], align: "right" }], { x: M.L + M.W / 2, y, w: M.W / 2 - px(18), h: barH, valign: "middle", align: "right" });
  });
  d.txt(s, [{ t: "↓", size: 34, bold: true, color: K.slate, align: "center" }], { x: M.L, y: y1 + hc, w: M.W, h: ga, valign: "middle", align: "center" });
  s.addNotes("[S2-33 키 설정 2단계] 탐색기에서 .env.example을 열어 내용 한 줄(GEMINI_API_KEY=your_api_key_here)을 전부 복사(Ctrl + A, Ctrl + C)해 1단계에서 만든 .env에 붙여 넣는다(Ctrl + V).");
}

// ═════════ S2-34 키 설정 3단계: 키 붙여 넣고 저장 ═════════
{
  const s = d.slide("S2-34", "CONTENT", SEC3);
  d.header(s, {
    kicker: "환경 설정 · 키 설정 3/3",
    title: "3단계: 키 붙여 넣고 저장",
    subtitle: "`your_api_key_here`를 지우고 받은 키를 붙여 넣은 뒤 `Ctrl + S`로 저장합니다.",
  });
  const hc = 1.5, ho = 1.75;
  const y1 = T + (H - hc - 0.3 - ho) / 2; // 묶음을 본문 영역 가운데에
  d.code(s, { x: M.L, y: y1, w: M.W, h: hc, file: ".env", numbers: false, plain: true, size: 20, lines: ["GEMINI_API_KEY=AQ.Ab8RN6I***************"], name: "코드 .env" });
  const y2 = y1 + hc + 0.3;
  d.callout(s, {
    tone: "orange", label: "따옴표나 공백 없이", stack: true, x: M.L, y: y2, w: M.W, h: ho, size: 17, gap: 8,
    body: ["`GEMINI_API_KEY=\"받은 키\"` → 따옴표를 넣지 않습니다", "`GEMINI_API_KEY = 받은 키` → `=` 앞뒤에 띄어쓰기를 넣지 않습니다"],
  });
  s.addNotes(
    "[S2-34 키 설정 3단계] your_api_key_here를 지우고 강사가 나눠 준 키를 따옴표나 공백 없이 = 바로 뒤에 붙여 넣은 뒤 Ctrl + S로 저장한다. 슬라이드의 키(AQ.Ab8RN6I***************)는 앞부분만 보이고 나머지를 가린 예시다. 실제 키를 화면에 띄우지 않는다.\n" +
      "강사 준비: 수업 당일에는 강사가 키를 나눠 준다(확정, 직접 발급 방법은 S2-10~S2-15). 전달 수단(확정 필요) = 수강생이 복사해 붙여 넣을 수 있는 방법(손으로 옮겨 적으면 오타가 나기 쉬움). 키 개수 = 키 하나를 모두가 같이 쓰면 요청 한도도 같이 써서 429가 날 수 있음(05 예제는 글 하나에 요청이 두 번 나감)."
  );
}

// ═════════ 구간 오프너 4 ═════════
d.opener(SEC4, 4);

// ═════════ S2-35 전체 구조 조망 ═════════
{
  const s = d.slide("S2-35", "CONTENT", SEC4);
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
      "[S2-35 전체 구조 조망] 구간 2-4의 길잡이. 오프너 바로 뒤에 둔다. 앞으로 볼 순서(줄 이름은 각 장의 헤드라인과 같다): ① 의존성 추가 및 모델 설정(from google import genai, MODEL_NAME, 1~11행, 빌드업 1) ② 환경 변수 설정(load_dotenv() → os.getenv(), 4~5·15~16행, 빌드업 2) ③ 연결 객체 생성(@st.cache_resource를 붙인 get_client(), 13~24행, 빌드업 3) → 개념 비교 session_state vs cache_resource ④ 싱글턴 제미나이 메시지 보내기(single_turn.py) → 챗 세션 생성 및 보관하기(26~27행) → 챗 세션으로 메시지 보내기(36~42행)(빌드업 4) ⑤ 응답 구조 도해 → 대화 다시 그리기(30~33행)(빌드업 5) → 싱글턴 vs 멀티턴 → 원리 해부. 파일에서는 다시 그리기(30~33행)가 보내기(36~42행)보다 위에 있지만, 보내는 법과 답의 모양을 먼저 본다(말로). 실습 전환(말로): app.py는 여기까지 쓰고, 여기부터는 완성 예제 examples/03_chatbot/chatbot.py를 이 순서로 읽는다." +
      "\n03 챗봇 실행 안내(말로, 화면에는 없음): 터미널을 클릭하고 Ctrl + C로 실행 중이던 app.py를 끈 뒤 uv run streamlit run examples/03_chatbot/chatbot.py 를 실행한다. 글을 하나 보내 제미나이의 답이 오는지 확인하고, 앱은 끄지 않고 띄워 둔 채 해설을 진행한다.\n오류가 나면(말로): \"API 키가 설정되지 않았습니다\" → .env가 프로젝트 맨 위(README.md 옆)에 있는지 확인 후 재실행 / 400 INVALID_ARGUMENT (API key not valid) · UnicodeEncodeError → .env의 = 뒤를 모두 지우고 키만 다시 붙여 넣은 뒤 Ctrl + C 후 재실행 / 429 RESOURCE_EXHAUSTED · 503 UNAVAILABLE → 잠시 기다렸다가 다시 보내기 / ConnectError → 인터넷 연결 확인 후 다시 보내기."
  );
}

// ═════════ S2-36 빌드업 1: Gemini SDK 가져오기 ═════════
{
  const s = d.slide("S2-36", "CONTENT", SEC4);
  d.header(s, {
    kicker: "라이브코딩 해설 · 빌드업 1",
    title: "의존성 추가 및 모델 설정",
    subtitle: "SDK는 API 요청을 파이썬 함수로 감싸 둔 꾸러미입니다. (`examples/03_chatbot/chatbot.py` 1~11행)",
  });
  const h1 = H;
  d.code(s, {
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
      "[S2-36 빌드업 1] examples/03_chatbot/chatbot.py 1~11행(줄 번호는 파일과 같다). 2행 from google import genai, 11행 MODEL_NAME에 노란 줄.\n" +
      "말로: SDK(Software Development Kit)는 제미나이 API에 보내는 요청을 파이썬 함수로 감싸 둔 꾸러미다. 주소·요청 형식을 몰라도 함수만 부르면 된다. google-genai는 구글이 만든 공식 파이썬 SDK이고, 이 저장소의 pyproject.toml에 들어 있어 1차시 uv sync 때 이미 설치됐다. 설치 이름(google-genai)과 가져오는 이름(from google import genai)이 다르니 주의.\n" +
      "SDK 기능(genai.Client, chats.create, send_message)은 화면에 미리 늘어놓지 않고, 나올 때 그 장에서 설명한다. MODEL_NAME은 어느 모델과 이야기할지 정하는 이름이다. 4~5행(os, load_dotenv)은 다음 장에서 본다."
  );
}

// ═════════ S2-37 빌드업 2: 환경 변수 불러오기 ═════════
{
  const s = d.slide("S2-37", "CONTENT", SEC4);
  d.header(s, {
    kicker: "라이브코딩 해설 · 빌드업 2",
    title: "환경 변수 설정",
    subtitle: "`load_dotenv()`로 `.env`를 읽어 두고, `os.getenv()`에 이름을 넣어 값을 꺼냅니다. (4~5행, 15~16행)",
  });
  const h1 = H;
  const lw = 6.2;
  const he = 1.05;
  d.code(s, { x: M.L, y: T, w: lw, h: he, file: ".env", size: 14, numbers: false, plain: true, lines: ["GEMINI_API_KEY=AQ.Ab8RN6I***************"], name: "코드 .env" });
  const yc = T + he + 0.18;
  d.code(s, {
    x: M.L, y: yc, w: lw, h: T + h1 - yc, file: "chatbot.py", size: 14, focus: [4, 5], name: "코드 chatbot.py",
    nums: [4, 5, "⋮", 15, 16],
    lines: [
      "import os",
      "from dotenv import load_dotenv",
      "# (13~14행: get_client() 함수 안)",
      "    load_dotenv()",
      '    api_key = os.getenv("GEMINI_API_KEY")',
    ],
  });
  const rx = M.L + lw + G;
  const rw = M.R - rx;
  const gap = 0.13;
  const hsi = (h1 - gap * 2) / 3;
  const items = [
    { main: "`.env` 파일", sub: ["`이름=값` 꼴로 키를 적어 둔 파일", "(구간 2-3에서 만듦)"] },
    { main: "`load_dotenv()`", sub: ["`.env`를 읽어 환경 변수로 올려 둠", "(`python-dotenv` 패키지)"] },
    { main: "`os.getenv(\"GEMINI_API_KEY\")`", sub: ["이름으로 값을 꺼냄", "없으면 `None`"] },
  ];
  items.forEach((it, i) => d.step(s, { no: i + 1, x: rx, y: T + i * (hsi + gap), w: rw, h: hsi, ...it }));
  s.addNotes(
    "핵심(말로, 화면에는 없음): os.getenv()에 넣는 이름은 .env에 적은 이름(GEMINI_API_KEY)과 똑같아야 합니다.\n" +
      "[S2-37 빌드업 2] examples/03_chatbot/chatbot.py 4~5행(가져오기)과 15~16행(get_client() 함수 안). .env 상자의 키는 뒷부분을 가린 예시다.\n" +
      "말로: 환경 변수는 구간 2-3의 S2-30에서 본 '이름=값' 설정이다. load_dotenv()는 python-dotenv 패키지의 함수로, 프로젝트 맨 위의 .env를 읽어 그 줄들을 환경 변수로 올려 둔다. os.getenv(\"GEMINI_API_KEY\")는 그 이름의 값을 문자열로 꺼내고, 이름이 없으면 None을 돌려준다. 그래서 다음 장의 if not api_key: 가 '키 없음'을 알아챌 수 있다.\n" +
      "흔한 실수: .env가 README.md 옆(프로젝트 맨 위)이 아닌 곳에 있거나, 이름 철자가 다르면(GEMINI_API_KEY) None이 된다."
  );
}

// ═════════ S2-38 빌드업 3: @st.cache_resource ═════════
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
  const s = d.slide("S2-38", "CONTENT", SEC4);
  d.header(s, {
    kicker: "라이브코딩 해설 · 빌드업 3",
    title: "연결 객체 생성",
    subtitle: "재실행될 때마다 연결을 새로 만들지 않도록 함수에 붙입니다. (`examples/03_chatbot/chatbot.py` 11~24행)",
  });
  const lw = 6.75;
  d.code(s, { x: M.L, y: T, w: lw, h: H, file: "chatbot.py", start: 11, size: 13.5, focus: [3, 8, 9, 10, 12], lines: CHATBOT.client, name: "코드 chatbot.py" });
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
    "[S2-38 빌드업 3] examples/03_chatbot/chatbot.py 11~24행(줄 번호는 파일과 같다). 가져오기(1~11행)는 빌드업 1, 키 읽기(15~16행)는 빌드업 2에서 봤다.\n" +
      "포인트: @st.cache_resource를 붙이면 재실행될 때마다 연결을 새로 만들지 않는다. 키가 비어 있으면 빨간 경고 상자(st.error)를 띄운 뒤 아래 코드를 멈춘다(st.stop()). 키가 있으면 genai.Client(api_key=api_key)로 연결을 만들어 돌려준다."
  );
}

// ═════════ S2-39 개념 비교: session_state vs cache_resource ═════════
{
  const s = d.slide("S2-39", "CONTENT", SEC4);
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
      "[S2-39 개념 비교] st.session_state: 범위 = 브라우저 탭 하나 / 지워질 때 = 새로고침·탭 닫기 / 담는 것 = 대화 기록, 카운트. @st.cache_resource: 범위 = 앱 전체(모든 탭 공유) / 지워질 때 = 서버 종료 / 담는 것 = API 클라이언트(연결).\n" +
      "말로(도해는 뺐음): 브라우저 탭을 두 개 열면 탭마다 대화가 따로 남는다(session_state). 연결(client)은 모든 탭이 하나를 같이 쓴다(cache_resource). \"대화는 탭마다 따로, 연결은 앱 전체에 하나만.\""
  );
}

// ═════════ S2-40 싱글턴 소개: 에코봇에서 한 줄 바꾸기 ═════════
{
  const s = d.slide("S2-40", "CONTENT", SEC4);
  d.header(s, {
    kicker: "라이브코딩 해설 · 싱글턴",
    title: "제미나이 메시지 보내기",
    subtitle: "방금 입력한 글 하나만 제미나이에게 보내고 답을 받습니다. (`examples/03_chatbot/single_turn.py` 40~43행)",
  });
  const avail = H;
  const ha = 0.32;
  const hc = (avail - ha) / 2;
  d.code(s, {
    x: M.L, y: T, w: M.W, h: hc, file: "echobot.py", right: "에코봇", start: 21, size: 14.5, focus: [2], name: "코드 echobot.py",
    lines: [
      '    with st.chat_message("assistant"):',
      "        response = prompt",
      "        st.markdown(response)",
      '    st.session_state.messages.append({"role": "assistant", "content": response})',
    ],
  });
  d.txt(s, [{ t: "↓  `response = prompt`를 제미나이 호출로 바꾸고, 답 글은 `response.text`로 꺼냄", size: 14, bold: true, color: HEX.steel, align: "center" }], { x: M.L, y: T + hc, w: M.W, h: ha, valign: "middle", boldColor: null, codeBg: K.surface });
  d.code(s, {
    x: M.L, y: T + hc + ha, w: M.W, h: hc, file: "single_turn.py", right: "싱글턴", start: 40, size: 14.5, focus: [2, 3, 4], name: "코드 single_turn.py",
    lines: [
      '    with st.chat_message("assistant"):',
      "        response = client.models.generate_content(model=MODEL_NAME, contents=prompt)",
      "        st.markdown(response.text)",
      '    st.session_state.messages.append({"role": "assistant", "content": response.text})',
    ],
  });
  s.addNotes(
    "[S2-40 싱글턴 소개] 위: examples/02_echobot/echobot.py 21~24행. 아래: examples/03_chatbot/single_turn.py 40~43행(줄 번호는 파일과 같다). single_turn.py는 에코봇 뼈대에 chatbot.py의 연결 준비(1~24행: genai 가져오기, load_dotenv, get_client())를 붙이고 이 자리만 바꾼 파일이다.\n" +
      "말로: 바뀌는 핵심은 response = prompt 한 줄. client.models.generate_content(model=MODEL_NAME, contents=prompt)는 방금 입력한 글 하나를 보내고 답을 받는다. 답은 글자가 아니라 응답 객체라서 글은 response.text로 꺼낸다(42·43행도 그래서 .text가 붙음). messages 리스트 초기화·for 문·사용자 글 append는 에코봇과 똑같다. 화면에는 대화가 쌓이지만 제미나이에게는 가지 않으므로 \"내 이름이 뭐였지?\"에 답하지 못한다. 이렇게 한 번 묻고 한 번 답하는 방식을 싱글턴이라 한다.\n" +
      "핵심(말로): 대화 기록(messages)은 화면에만 남고 제미나이에게는 가지 않는다. 그래서 앞 대화를 기억하지 못한다(싱글턴).\n" +
      "다음 장(빌드업 4): 대화를 기억하게 하려면 messages 대신 chat_session을 쓴다(멀티턴)."
  );
}

// ═════════ S2-41 빌드업 4 (1/2): 챗 세션 생성 및 보관하기 ═════════
{
  const s = d.slide("S2-41", "CONTENT", SEC4);
  d.header(s, {
    kicker: "라이브코딩 해설 · 빌드업 4 (1/2)",
    title: "챗 세션 생성 및 보관하기",
    subtitle: "처음 한 번만 채팅 세션(`chat_session`)을 만들어 세션 상태에 넣어 둡니다. (`chatbot.py` 26~27행)",
  });
  // 코드와 카드 한 묶음을 본문 높이 가운데에 둔다.
  const hc = 1.5;
  const h2 = 1.65;
  const y0 = T + (H - hc - 0.25 - h2) / 2;
  d.code(s, {
    x: M.L, y: y0, w: M.W, h: hc, file: "chatbot.py", start: 26, size: 17, focus: [2], name: "코드 chatbot.py",
    lines: [
      'if "chat_session" not in st.session_state:',
      "    st.session_state.chat_session = client.chats.create(model=MODEL_NAME)",
    ],
  });
  const y2 = y0 + hc + 0.25;
  d.card(s, { x: M.L, y: y2, w: M.W, h: h2, label: "제미나이 챗봇", tone: "blue", size: 17, body: ["`client.chats.create(model=MODEL_NAME)`", { t: "제미나이와 나누는 대화 묶음(채팅 세션)을 만듭니다. 대화 기록은 이 안에 쌓입니다.", color: K.slate, size: 15, gap: 8 }] });
  s.addNotes(
    "[S2-41 빌드업 4 (1/2) 챗 세션 생성 및 보관하기] chatbot.py 26~27행(줄 번호는 파일과 같다). 27행 client.chats.create(model=MODEL_NAME)에 노란 줄.\n" +
      "말로: 에코봇의 messages = [] 자리. 에코봇은 대화를 우리가 리스트에 직접 쌓았지만, 여기서는 채팅 세션이 대화 기록을 들고 있다. if 문으로 처음 한 번만 만들고, 재실행될 때는 세션 상태에 넣어 둔 것을 그대로 쓴다.\n" +
      "포인트: 두 가지 ‘세션’ 구분하기 — st.session_state(Streamlit의 탭 저장소) 안에 chat_session(제미나이와 나누는 대화 묶음)을 보관한다."
  );
}

// ═════════ S2-42 빌드업 4 (2/2): 챗 세션으로 메시지 보내기 ═════════
{
  const s = d.slide("S2-42", "CONTENT", SEC4);
  d.header(s, {
    kicker: "라이브코딩 해설 · 빌드업 4 (2/2)",
    title: "챗 세션으로 메시지 보내기",
    subtitle: "새 글을 채팅 세션의 `send_message`로 보내고 답을 받습니다. (`chatbot.py` 36~42행)",
  });
  const h1 = H;
  d.code(s, {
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
      "[S2-42 빌드업 4 (2/2) 챗 세션으로 메시지 보내기] chatbot.py 36~42행(줄 번호는 파일과 같다). 41행 send_message, 42행 response.text에 노란 줄.\n" +
      "말로: 앞 장 싱글턴(single_turn.py 41행)의 client.models.generate_content(...) 자리가 st.session_state.chat_session.send_message(prompt)로 바뀐다. 채팅 세션은 지금까지의 기록 전체에 새 글을 붙여 보내고, 받은 답도 기록에 쌓는다. 그래서 에코봇·싱글턴처럼 messages에 append 하는 줄이 없다. 답 글은 그대로 response.text로 꺼낸다."
  );
}

// ═════════ S2-43 빌드업 5 (1/2): 응답 구조 (도해) ═════════
{
  const s = d.slide("S2-43", "CONTENT", SEC4);
  d.header(s, {
    kicker: "라이브코딩 해설 · 빌드업 5 (1/2)",
    title: "응답 구조",
    subtitle: "기록 한 줄(`content`)은 역할(`role`)과 조각(`parts`)으로 되어 있습니다.",
  });
  d.placeholder(s, {
    kind: "static", id: "S6 (2차시)", x: M.L, y: T, w: M.W, h: H,
    title: "`response`와 `Content` 파트 트리",
    desc: ["`response` → `candidates` → `content`", "(`role`, `parts` → `text`) · 역할 이름 변환"],
  });
  s.addNotes(
    "[S2-43 빌드업 5 (1/2) 응답 구조] 도해만 보여 주는 장. 앞 장(S2-42)의 response.text에서 이어, 답(response)이 어떻게 생겼는지 본다. get_history()가 돌려주는 기록도 같은 content의 목록이다. 코드는 다음 장(S2-44 대화 다시 그리기)에서 한 줄씩 푼다.\n" +
      "자리 표시 S6(2차시 버전, 정적 도해): response → candidates → content(role, parts → text) 트리 + 역할 이름 변환(\"model\" → \"assistant\", \"user\" → \"user\"). 2차시는 text 중심. 3차시에서 function_call·function_response 갈래까지 확장한다(말로)."
  );
}

// ═════════ S2-44 빌드업 5 (2/2): 대화 다시 그리기 ═════════
{
  const s = d.slide("S2-44", "CONTENT", SEC4);
  d.header(s, {
    kicker: "라이브코딩 해설 · 빌드업 5 (2/2)",
    title: "대화 다시 그리기",
    subtitle: "재실행될 때마다 채팅 세션의 기록을 꺼내 역할에 맞는 말풍선에 다시 그립니다. (`chatbot.py` 30~33행)",
  });
  const hc = 2.25;
  d.code(s, {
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
    "[S2-44 빌드업 5 (2/2) 대화 다시 그리기] chatbot.py 30~33행(줄 번호는 파일과 같다). 30~33행 모두 노란 줄. 아래 카드 세 장이 30행 → 31행 → 32~33행 순서로 한 줄씩 푼다.\n" +
      "기록 꺼내기(30행, 말로): 에코봇의 for message in st.session_state.messages: 자리. 에코봇은 우리가 쌓은 리스트를 돌았지만, 여기서는 채팅 세션이 쌓아 둔 기록(get_history())을 돈다. 파일에서는 이 부분(30~33행)이 보내기(36~42행)보다 위에 있어서, 재실행될 때마다 지난 대화를 먼저 그린 뒤 입력창을 보여 준다.\n" +
      "역할 이름 맞추기(31행): 제미나이는 자신의 역할을 \"model\"이라 부르고 Streamlit 말풍선은 \"assistant\"라 부르므로 \"assistant\" if content.role == \"model\" else \"user\"로 이름을 맞춘다. \"user\"는 그대로.\n" +
      "조각 꺼내기(32~33행): 앞 장(S2-43 응답 구조 도해)에서 본 대로 content.parts는 조각 목록이고 글은 part.text에 있다. 그래서 반복문이 content → part 두 번 돈다. 3차시에서 function_call·function_response 조각이 더해진다(말로)."
  );
}

// ═════════ S2-45 개념 비교: 싱글턴 vs 멀티턴 ═════════
{
  const s = d.slide("S2-45", "CONTENT", SEC4);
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
      "[S2-45 개념 비교: 싱글턴 vs 멀티턴] 싱글턴: 한 번 묻고 한 번 답하고 끝. client.models.generate_content(...)는 방금 입력한 글 하나만 보낸다. 멀티턴: 여러 번 주고받으며 앞 대화를 이어 감. chat_session.send_message(...)는 채팅 세션이 들고 있는 지금까지의 대화 전체에 새 글을 붙여 보낸다.\n" +
      "말로: \"내 이름은 OO야\" → \"내 이름이 뭐였지?\"를 물으면 싱글턴은 모른다고 하고, 멀티턴은 OO 님이라고 답한다. 싱글턴 쪽 화면에도 앞 대화가 말풍선으로 남아 있지만(session_state.messages), 그것은 화면용 기록일 뿐 제미나이에게 보내지 않았다. 왜 그런지는 다음 장(원리 해부)에서 본다.\n" +
      "시연을 한다면(강사만, 1~2분): uv run streamlit run examples/03_chatbot/single_turn.py 로 띄워 위 두 질문을 해 보고, 끝나면 Ctrl + C 후 chatbot.py를 다시 실행한다. single_turn.py는 chatbot.py에서 messages 리스트(에코봇과 같음)를 쓰고 41행만 generate_content로 바꾼 파일이다."
  );
}

// ═════════ S2-46 원리 해부: 모델은 대화를 기억하지 못한다 ═════════
{
  const s = d.slide("S2-46", "CONTENT", SEC4);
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
      "[S2-46 원리 해부] 화면에는 도해(M3)만 둔다. 아래 1턴·2턴 묶음은 말로 짚는다. 1턴(\"내 이름은 OO야\"): 방금 입력한 글 한 줄이 담긴 묶음이 그대로 전송 → 제미나이 ‘저장한 것: 없음’. 2턴(\"내 이름이 뭐였지?\"): 채팅 세션이 앞의 두 줄(\"내 이름은 OO야\", \"반가워요, OO 님\")에 새 글을 붙여 세 줄짜리 묶음을 통째로 전송. 오가는 것은 개수나 번호가 아니라 실제 글이 담긴 묶음으로 보여 준다.\n" +
      "자리 표시 M3(모션 도해 chat-history): 요소 = 사용자 입력, 우리 앱(채팅 세션의 대화 기록), 제미나이(저장한 것: 없음). 1턴: 방금 입력한 글이 그대로 갑니다. 2턴: 지금까지의 대화 전체가 새 글과 함께 갑니다. 결론: 대화를 기억하는 것은 모델이 아니라 채팅 세션입니다.\n" +
      "상자 모양 시안이 있다: motion/chat-history/renders/chat-history.mp4"
  );
}

// ═════════ 구간 오프너 5 ═════════
d.opener(SEC5, 5);

// ═════════ S2-47 2차시 핵심 요약 ═════════
{
  const s = d.slide("S2-47", "DARK", SEC5);
  s.addText("정리 · 2차시 핵심 요약", { placeholder: "kicker" });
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
      objectName: "제목 2차시 핵심 요약",
    }
  );
  s.addNotes(
    "[S2-47 2차시 핵심 요약] 화면에는 두 줄 메시지만 둔다(2026-12-07, 되짚기 카드와 3차시 예고는 뺌). 구간 2-5는 이 장 하나다. 5분 중 남는 시간은 1차시 설치가 길어졌을 때 메우는 여유이자 질문 시간으로 쓴다(강의계획서: 2차시 여유는 마지막 5분).\n" +
      "되짚기(말로): @st.cache_resource로 연결은 한 번만(client를 앱 전체가 같이 씀) / chat_session이 기록 전체를 매번 다시 보냄(대화를 기억하는 것은 채팅 세션) / get_history()로 저장된 대화 다시 그리기(\"model\" → \"assistant\"로 이름 맞추기).\n" +
      "3차시 예고(말로): 이제 대답은 잘하지만 말투가 평범하고 말만 할 줄 압니다. 3차시에는 개성 있는 페르소나를 입히고, 직접 화면 색을 바꾸는 도구를 쥐여 줍니다!"
  );
}

d.save(OUT).then((warnings) => {
  console.log(`저장: ${OUT}`);
  if (warnings.length) {
    console.log(`\n어림 계산 경고 ${warnings.length}건:`);
    warnings.forEach((w) => console.log("  " + w));
  }
}).catch((e) => { console.error(e); process.exit(1); });
