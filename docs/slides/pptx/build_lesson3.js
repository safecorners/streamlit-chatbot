"use strict";
/**
 * 3차시 슬라이드 (S3-01 ~ S3-16) → ../deck/lesson3.pptx
 * 2026-12-06 사용자 요청으로 옛 S3-17(수업 적용 아이디어 공유)과 부록 S3-E1·E2를 뺐다.
 * 2026-12-07 사용자 요청으로 4단계 빌드업을 도해 장(지금 S3-11)과 코드 장(지금 S3-12)으로 나눠 뒤 번호가 하나씩 밀렸다.
 * 2026-12-07 사용자 요청으로 구간 3-1 맨 앞에 S3-02 '시스템 프롬프트란?'을 넣고, 옛 S3-02를 types 가져오기(S3-03)와
 *   시스템 프롬프트 설정(S3-04, config 객체)으로 나눠 뒤 번호가 둘씩 밀렸다.
 * 2026-12-07 사용자 요청으로 S3-05 실습 1(고양이 챗봇 실행)을 지웠다. 실행 안내는 S3-04·S3-06 노트(말로)로 옮겼다.
 * 2026-12-07 사용자 요청으로 전환 브리지(옛 S3-08, 그 뒤 S3-07)도 지웠다. 전환 문장은 S3-06 노트(말로)로 옮겼다.
 * 2026-12-07 사용자 요청으로 실습 4(시간 여유 시, 옛 S3-15)를 지웠다. 개조 아이디어는 S3-14 실습 3 노트(말로)로 옮겼다.
 * 2026-12-07 사용자 요청으로 팔레트 확인(S3-08)·함수 설명(S3-09)·도구 연결(S3-10)을 분명히 나눴다. S3-08에서 함수 본문을 빼고 버튼 코드만 두었고, 킥커를 1단계 팔레트 확인 / 2단계 함수 설명 / 3단계 도구 연결로 맞췄다.
 * 2026-12-10 사용자 요청으로 S3-01 표지의 S1 제작 로드맵 자리 표시를 지웠다(로드맵은 노트에 말로).
 * 2026-12-10 사용자가 권장안 A를 골라 S3-11 헤드라인을 "함수 호출 기록 살펴보기"로, 옛 헤드라인을 부제로, 옛 부제는 노트로 옮겼다.
 * 2026-12-10 사용자가 권장안 A를 골라 S3-12 헤드라인을 "함수 호출 과정 보여 주기"(옛 헤드라인은 부제로), S3-13 헤드라인을 "화면 다시 그리기"(옛 헤드라인은 노트로)로 바꿨다.
 * 2026-12-10 사용자 요청으로 S3-08·S3-14 명령 상자 이름표를 "Ctrl + C 후 실행"에서 "Streamlit 실행"으로 바꿨다. Ctrl + C는 노트(말로)에 있다.
 * 2026-12-10 사용자 요청으로 S3-14 헤드라인을 "내 감정을 알아주는 챗봇"으로, 옛 헤드라인은 부제로, 실행 명령 상자는 맨 아래로 옮겼다.
 * 2026-12-10 사용자 설명에 따라 S3-13 부제를 "함수 호출과 응답은 사용자 입력 없이 진행되므로…"로 바꿨다.
 * 2026-12-10 사용자 요청으로 S3-08의 확인 상자를 지우고 확인은 말로 한다(노트). 3차시 화면에 남은 확인·주의 상자는 없다.
 * 2026-12-10 사용자 요청으로 uv run 명령 상자는 코드 아래에 둔다(코드 설명 → 실행). S3-08을 코드 → 명령 → 확인 순서로 바꿨다.
 * 2026-12-10 사용자 요청으로 S3-10 헤드라인을 "도구(함수) 연결"에서 "함수 연결"로 바꾸고, 킥커도 "3단계 함수 연결"로 맞췄다.
 * 2026-12-10 사용자가 권장안 A를 골라 S3-08 헤드라인을 "함수 직접 불러 보기"로 바꾸고 옛 헤드라인은 부제로 내렸다.
 * 2026-12-10 사용자 요청으로 S3-09 헤드라인을 "인공지능이 함수를 이해하는 방법"으로, S3-10 헤드라인을 "도구(함수) 연결"로 바꾸고 옛 헤드라인은 부제로 내렸다.
 * 2026-12-07 사용자 요청으로 S3-13 부제를 st.rerun()을 쓰는 까닭으로 바꿨다.
 * 2026-12-07 사용자 요청으로 S3-09의 S7 해부도 자리 표시를 빼고 설명 카드 세 장(함수 이름·타입 힌트·docstring)으로 바꿨다.
 * 2026-12-07 사용자 요청으로 S3-08의 확인 상자를 오른쪽에서 코드 아래로 내렸다.
 * 2026-12-07 사용자 요청으로 S3-14 실습 3의 확인 상자를 지웠다. 확인 문장은 노트(말로)로 옮기고 테스트 대화 카드를 키웠다.
 * 내용 기준: ../강의안_기획안.md · 모양 기준: ../DESIGN.md · 공통 도구: ./lib.js
 * 도해는 만들지 않고 자리 표시(점선 상자)만 둔다.
 * 코드 줄 번호는 2026-12-06 기준 examples/ 파일과 같다. 예제를 고치면 같이 고친다.
 *
 * 한 장의 정보량 기준 (2026-12-06 리뷰):
 *   제목 아래 덩어리는 많아야 3개(주 내용 하나 + 보조 하나).
 *   하단 핵심·포인트 띠는 쓰지 않는다(2026-12-07, 2차시 리뷰에서 정한 원칙). 띠 문장은 노트 맨 앞
 *   "핵심(말로, 화면에는 없음): …"으로 옮기고, 빈자리는 내용을 키워 채운다.
 *   수강생이 따라 할 확인·주의 상자는 남긴다. (S3-14 실습 3의 확인 상자는 2026-12-07, S3-08의 확인 상자는 2026-12-10 사용자 요청으로 지움)
 *   수강생이 입력하거나 찾아야 하는 것(명령·경로·줄 번호)은 슬라이드에 남긴다.
 *   강사가 말로 하는 설명, 노란 줄·도해와 겹치는 설명은 발표자 노트로 옮긴다.
 *
 *   node build_lesson3.js
 */
const path = require("path");
const { createDeck } = require("./lib");

const OUT = path.join(__dirname, "..", "deck", "lesson3.pptx");

const d = createDeck({ title: "AI × Streamlit 3차시: 페르소나와 도구를 활용한 AI 에이전트", subject: "3차시 AI × Streamlit: 파이썬으로 완성하는 나만의 챗봇 프로젝트" });
const { pres, K, HEX, TINT, M, R, px, PANEL, MONO } = d;

const SEC1 = "3-1 시스템 프롬프트로 페르소나 입히기 (15분)";
const SEC2 = "3-2 Function Calling과 ‘내 감정을 알아주는 챗봇’ (20분)";
const SEC3 = "3-3 정리 및 다음 단계 (5분)";
[SEC1, SEC2, SEC3].forEach((title) => pres.addSection({ title }));

const T = M.bodyT; // 본문 영역 위 (부제가 있을 때)
const T0 = px(152); // 부제 없이 본문을 올려 쓸 때
const B = M.bodyB;
const H = M.bodyH;
const G = 0.25;
const HK = 0.66; // 핵심 띠 높이

// ═════════ S3-01 표지 및 로드맵 ═════════
{
  const s = d.slide("S3-01", "COVER", SEC1);
  d.badge(s, "3차시 · 40분", { x: M.L, y: 1.62, tone: "red" });
  s.addText(
    [
      { text: "AI × Streamlit", options: { lineSpacing: 52, breakLine: true } },
      { text: "파이썬으로 완성하는 ", options: { fontSize: 25, lineSpacing: 36, paraSpaceBefore: 8 } },
      { text: "나만의 챗봇", options: { fontSize: 25, color: K.crimson } },
      { text: " 프로젝트", options: { fontSize: 25 } },
    ],
    { placeholder: "title" }
  );
  s.addText("3차시: 페르소나와 도구를 활용한 AI 에이전트", { placeholder: "lesson" });
  s.addText("말투를 입히고, 화면을 바꾸는 손발을 달아 줍니다", { placeholder: "subtitle" });
  // 2026-12-10 사용자 요청으로 오른쪽 S1 제작 로드맵 자리 표시를 지움
  s.addNotes(
    "[S3-01 3차시 표지 및 로드맵] 차시 대표 메시지(말로): 시스템 프롬프트가 ‘역할과 말투’를 정한다면, 함수 호출은 챗봇에게 ‘손발’을 달아 줍니다.\n" +
      "제작 로드맵(말로, 2026-12-10 사용자 요청으로 S1 자리 표시를 지워 화면에는 없음): [01 카운터] → [02 에코봇] → [03 제미나이 챗봇] → 이번 차시 [04 페르소나] → [05 감정 챗봇: 도구로 행동하기]."
  );
}

// ═════════ 구간 오프너 1 ═════════
d.opener(SEC1, 1);

// ═════════ S3-02 개념 해부: 시스템 프롬프트란 ═════════
{
  const s = d.slide("S3-02", "CONTENT", SEC1);
  d.header(s, {
    kicker: "개념 해부 · 시스템 프롬프트",
    title: "시스템 프롬프트란?",
    subtitle: "챗봇이 대화를 시작하기 전에 받는 첫 지시문입니다. 사용자 화면에는 보이지 않습니다.",
  });
  const cw = (M.W - G) / 2;
  [
    {
      label: "시스템 프롬프트", tone: "violet",
      body: ["챗봇의 **역할과 말투**를 정합니다.", "세션을 만들 때 한 번 넣고, **대화 내내** 적용됩니다.", "말풍선에도, 대화 기록에도 나오지 않습니다."],
      ex: ["“너는 야옹이야.", "고양이처럼 말해야해. 야옹!”"],
    },
    {
      label: "대화 메시지", tone: "blue",
      body: ["사용자와 챗봇이 **주고받는 말**입니다.", "글을 보낼 때마다 **하나씩** 더해집니다.", "말풍선으로 보이고, 대화 기록에 쌓입니다."],
      ex: ["“오늘 기분 어때?”"],
    },
  ].forEach((c, i) => {
    const x = M.L + i * (cw + G);
    const he = 1.35;
    d.card(s, { x, y: T, w: cw, h: H, label: c.label, tone: c.tone, size: 19, gap: 12, lh: 1.45, pad: 0.35, body: c.body });
    d.box(s, { x: x + 0.35, y: T + H - he - 0.35, w: cw - 0.7, h: he, fill: K.surface, line: null, radius: R.md });
    d.txt(s, [{ t: "예시", size: 13, bold: true, color: HEX.steel }, ...c.ex.map((e, j) => ({ t: e, size: 19, gap: j ? 0 : 4 }))], { x: x + 0.55, y: T + H - he - 0.35, w: cw - 1.1, h: he, valign: "middle", lh: 1.4, boldColor: null });
  });
  s.addNotes(
    "핵심(말로, 화면에는 없음): 화면에 보이지 않는 첫 지시문(system_instruction)이 챗봇의 정체성을 만듭니다.\n" +
      "[S3-02 개념 해부: 시스템 프롬프트란] 시스템 프롬프트는 대화를 시작하기 전에 챗봇에게 건네는 역할 지시다. 사용자가 보내는 대화 메시지와 달리 말풍선으로 보이지 않고, get_history() 기록에도 들어가지 않는다. 세션을 만들 때 설정으로 한 번 넣으면 대화 내내 적용된다.\n" +
      "말로: 2차시 챗봇은 시스템 프롬프트 없이 만들어서 평범한 말투로 답했다. 이번에는 같은 챗봇에 시스템 프롬프트 한 줄을 더해 고양이 챗봇을 만든다. 코드는 다음 두 장(S3-03 설정 모듈 가져오기, S3-04 시스템 프롬프트 설정)에서 본다. 잘 쓰는 공식(역할·말투·규칙)은 S3-05에서."
  );
}

// ═════════ S3-03 라이브코딩 해설 · 페르소나 (1/2): 설정 모듈 가져오기 (types) ═════════
{
  const s = d.slide("S3-03", "CONTENT", SEC1);
  d.header(s, {
    kicker: "라이브코딩 해설 · 페르소나 (1/2)",
    title: "설정 모듈 가져오기",
    subtitle: "설정을 담는 틀(클래스)이 모여 있는 `types`를 가져옵니다. (`examples/04_persona/persona.py` 1~3행)",
  });
  const hc = 2.1;
  d.code(s, {
    x: M.L, y: T, w: M.W, h: hc, file: "examples/04_persona/persona.py", right: "03_chatbot에서 더한 줄", start: 1, size: 20, lh: 1.6, focus: [3], name: "코드 persona.py",
    lines: ["import streamlit as st", "from google import genai", "from google.genai import types"],
  });
  const y2 = T + hc + 0.25;
  const h2 = B - y2;
  const cw = (M.W - G) / 2;
  d.card(s, {
    x: M.L, y: y2, w: cw, h: h2, label: "2행 · genai", tone: "blue", size: 19, gap: 12, lh: 1.45, pad: 0.35,
    body: ["제미나이와 **연결**하는 도구입니다.", { t: "2차시에서 `genai.Client`로 연결 객체를 만들었습니다.", color: K.slate, size: 17 }],
  });
  d.card(s, {
    x: M.L + cw + G, y: y2, w: cw, h: h2, label: "3행 · types", tone: "violet", size: 19, gap: 12, lh: 1.45, pad: 0.35,
    body: ["제미나이에 보낼 **설정을 담는 틀**이 모여 있습니다.", { t: "이번에 쓰는 틀: `types.GenerateContentConfig` (다음 장)", color: K.slate, size: 17 }],
  });
  s.addNotes(
    "[S3-03 라이브코딩 해설 · 페르소나 (1/2)] examples/04_persona/persona.py 1~3행(줄 번호는 파일과 같다). 03_chatbot과 달라진 곳은 3행 from google.genai import types 한 줄(노란 줄).\n" +
      "말로: google.genai 안의 types에는 제미나이에 보낼 설정이나 내용을 담는 틀(클래스)이 모여 있다. 이번 차시에서 쓰는 것은 대화 설정을 담는 types.GenerateContentConfig(다음 장)와, 구간 3-2에서 쓰는 types.AutomaticFunctionCallingConfig다. 2행 genai는 2차시에서 genai.Client로 연결 객체를 만들 때 썼다."
  );
}

// ═════════ S3-04 라이브코딩 해설 · 페르소나 (2/2): config 객체 ═════════
{
  const s = d.slide("S3-04", "CONTENT", SEC1);
  d.header(s, {
    kicker: "라이브코딩 해설 · 페르소나 (2/2)",
    title: "시스템 프롬프트 설정",
    subtitle: "챗 세션을 만들 때 `config` 객체에 시스템 프롬프트를 담아 넘깁니다. (27~33행)",
  });
  const hc = 3.15;
  d.code(s, {
    x: M.L, y: T, w: M.W, h: hc, file: "examples/04_persona/persona.py", right: "03_chatbot에서 더한 줄", size: 16.5, lh: 1.5, focus: [4, 5, 6], name: "코드 persona.py",
    start: 27,
    lines: [
      'if "chat_session" not in st.session_state:',
      "    st.session_state.chat_session = client.chats.create(",
      "        model=MODEL_NAME,",
      "        config=types.GenerateContentConfig(",
      '            system_instruction="너는 야옹이야. 고양이처럼 말해야해. 야옹!"',
      "        )",
      "    )",
    ],
  });
  const y2 = T + hc + 0.22;
  const h2 = B - y2;
  const cw = (M.W - G) / 2;
  d.card(s, {
    x: M.L, y: y2, w: cw, h: h2, label: "30행 · config", tone: "blue", size: 19, gap: 8, lh: 1.4, pad: 0.3,
    body: ["세션 **설정을 담는 객체**입니다."],
  });
  d.card(s, {
    x: M.L + cw + G, y: y2, w: cw, h: h2, label: "31행 · system_instruction", tone: "violet", size: 19, gap: 8, lh: 1.4, pad: 0.3,
    body: ["**시스템 프롬프트 문장**을 넣습니다."],
  });
  s.addNotes(
    "[S3-04 라이브코딩 해설 · 페르소나 (2/2)] examples/04_persona/persona.py 27~33행(줄 번호는 파일과 같다). 03_chatbot과 달라진 곳(노란 줄): 30~32행 config=types.GenerateContentConfig(system_instruction=...).\n" +
      "말로: 03 챗봇은 client.chats.create(model=MODEL_NAME) 한 줄이었다(chatbot.py 27행). 여기에 config를 더하느라 여러 줄로 나눴다. config는 types.GenerateContentConfig로 만든 설정 객체이고, 그 안의 system_instruction에 시스템 프롬프트 문장을 넣는다. 세션을 만들 때 한 번만 넘기므로 시스템 프롬프트는 대화 메시지가 아니라 세션의 설정이다. 그래서 get_history()에 들어가지 않고 사용자 화면에도 노출되지 않는다.\n" +
      "구간 3-2에서 같은 config 안에 tools를 더한다(S3-10에서 코드로 본다).\n" +
      "실행(말로, 옛 S3-05 실습 1 장을 지워 화면에는 없음): 터미널 클릭 → Ctrl + C로 03 챗봇 종료 → uv run streamlit run examples/04_persona/persona.py → 고양이에게 말 걸기. 고양이 말투(\"야옹!\")로 대답하는지 확인."
  );
}

// ═════════ S3-05 시스템 프롬프트 3요소 ═════════
{
  const s = d.slide("S3-05", "CONTENT", SEC1);
  d.header(s, { kicker: "시스템 프롬프트 공식", title: "좋은 시스템 프롬프트를 만드는 3요소: 역할 · 말투 · 규칙" });
  const hc = B - T0;
  const cw = (M.W - G * 2) / 3;
  const cards = [
    { label: "역할", tone: "blue", what: "챗봇이 누구인지", ex: ["“너는 초등학생에게", "과학을 알려 주는", "로봇 선생님이야.”"] },
    { label: "말투", tone: "violet", what: "어떻게 말할지", ex: ["“문장 끝마다", "‘삐빅’을 붙여.”"] },
    { label: "규칙", tone: "orange", what: "지킬 것과 피할 것", ex: ["“답은 세 문장 이내로", "짧게 해.”"] },
  ];
  cards.forEach((c, i) => {
    const x = M.L + i * (cw + G);
    const tone = TINT[c.tone];
    d.box(s, { x, y: T0, w: cw, h: hc });
    s.addText([{ text: String(i + 1), options: { fontSize: 20, bold: true, color: tone.fg } }], { shape: d.shapes.round, rectRadius: R.lg, x: x + 0.35, y: T0 + 0.4, w: px(50), h: px(50), fill: { color: tone.bg }, line: { type: "none" }, margin: 0, align: "center", valign: "middle" });
    d.txt(s, [{ t: c.label, size: 30, bold: true, color: K.ink }], { x: x + 0.35 + px(50) + 0.2, y: T0 + 0.4, w: cw - 1.3, h: px(50), valign: "middle", lh: 1.15 });
    d.txt(s, [{ t: c.what, size: 20, bold: true, color: tone.fg }], { x: x + 0.35, y: T0 + 1.25, w: cw - 0.7, h: 0.45, valign: "middle", boldColor: null });
    d.box(s, { x: x + 0.35, y: T0 + 1.95, w: cw - 0.7, h: hc - 1.95 - 0.35, fill: K.surface, line: null, radius: R.md });
    d.txt(s, [{ t: "예시", size: 13, bold: true, color: HEX.steel }, ...c.ex.map((t, j) => ({ t, size: 22, gap: j ? 0 : 8 }))], { x: x + 0.55, y: T0 + 2.15, w: cw - 1.1, h: hc - 2.15 - 0.55, lh: 1.45, boldColor: null });
  });
  s.addNotes("[S3-05 3요소 공식] 역할: 챗봇이 누구인지(\"너는 초등학생에게 과학을 알려 주는 로봇 선생님이야.\"). 말투: 어떻게 말할지(\"문장 끝마다 ‘삐빅’을 붙여.\"). 규칙: 지킬 것과 피할 것(\"답은 세 문장 이내로 짧게 해.\"). 세 가지를 한 문장씩 적어 이어 붙이면 캐릭터가 또렷해진다.\n캐릭터 변신 예시 아이디어(말로): 조선시대 선비 고민 상담소, 단호한 운동 코치, 탐정 추리 봇 등.");
}

// ═════════ S3-06 실습 2: 나만의 캐릭터 ═════════
{
  const s = d.slide("S3-06", "CONTENT", SEC1);
  d.header(s, {
    kicker: "실행·일부 수정 · 실습 2",
    title: "페르소나 바꿔 보기",
    subtitle: "31행 `system_instruction`의 문장만 바꾸고 `Ctrl + S`로 저장한 뒤, 브라우저에서 반드시 `F5`로 새로고침합니다.",
  });
  d.code(s, {
    x: M.L, y: T, w: M.W, h: H, file: "examples/04_persona/persona.py", right: "예시 · 가위바위보 고양이로 바꾼 모습", size: 15.5, lh: 2.5, focus: [5], name: "코드 persona.py",
    start: 27,
    lines: [
      'if "chat_session" not in st.session_state:',
      "    st.session_state.chat_session = client.chats.create(",
      "        model=MODEL_NAME,",
      "        config=types.GenerateContentConfig(",
      '            system_instruction="너는 야옹이야. 고양이처럼 말해야해. 가위바위보에서 가위는 못 내."',
      "        )",
      "    )",
    ],
  });
  s.addNotes(
    "[S3-06 실습 2] 수정 위치: examples/04_persona/persona.py 31행 system_instruction의 문장 하나만 바꾼다(2026-12-07 사용자 요청: 제목·캡션·입력창 문구는 고치지 않음). 코드 상자는 27~33행.\n" +
      "화면의 31행은 고친 뒤의 예시(가위바위보 고양이)다. 파일 원래 31행: system_instruction=\"너는 야옹이야. 고양이처럼 말해야해. 야옹!\". 예시 프롬프트는 examples/E2_system_prompt/system_prompt.md(3행 \"너는 야옹이야. 고양이처럼 말해야해. 야옹!\", 7행 \"가위바위보를 할 때 가위를 낼 수 없습니다.\")를 한 줄로 줄인 것이다. 고양이 발로는 가위를 못 낸다는 규칙 한 줄로 캐릭터가 또렷해진다(말로). 긴 프롬프트를 파일로 나누는 방법은 확장 예제 E2(S3-16)에서.\n" +
      "고양이 챗봇이 꺼져 있으면(말로): Ctrl + C 후 uv run streamlit run examples/04_persona/persona.py로 다시 켠다.\n" +
      "새로고침이 필요한 이유(말로): st.session_state에 예전 시스템 프롬프트로 만든 chat_session이 남아 있기 때문에, 새로고침으로 새 세션을 만들어야 바뀐 캐릭터가 적용된다."
 +
      "\n전환(말로, 옛 S3-07 전환 브리지 장을 지워 화면에는 없음): “사용자가 ‘오늘 좀 우울해’라고 말하면, 위로의 말과 함께 왼쪽 화면의 무드 팔레트 색상을 직접 바꿔 줄 수는 없을까요?” 말만 하던 챗봇에게 ‘손발’을 달아 주려면, 방금 쓴 GenerateContentConfig 안에 system_instruction 옆으로 도구(tools)를 추가한다(tools=[change_color])."
  );
}

// ═════════ 구간 오프너 2 ═════════
d.opener(SEC2, 2);

// ═════════ S3-07 원리 해부: Function Calling ═════════
{
  const s = d.slide("S3-07", "CONTENT", SEC2);
  d.header(s, { kicker: "원리 해부 · 함수 호출", title: "함수 호출(Function Calling) — 실행은 누가 할까?" });
  d.placeholder(s, {
    kind: "motion", id: "M4", x: M.L, y: T0, w: M.W, h: B - T0,
    title: "제미나이가 팔레트 색을 바꾸는 왕복 흐름",
    name: "`function-calling`",
    desc: ["사용자 글 + 도구 설명서 → 제미나이의 호출 요청 `change_color(\"#87CEEB\")`", "→ 우리 앱이 실행해 색 변경 → 결과(`function_response`) 전달 → 제미나이의 최종 답변"],
    note: "1막: 제미나이는 함수를 직접 실행하지 않고 ‘호출 요청’만 보냅니다. · 2막: 실행은 우리 코드가 맡고, 결과를 받아 제미나이가 답을 마무리합니다.",
  });
  s.addNotes(
    "핵심(말로, 화면에는 없음): 제미나이는 내 함수를 직접 실행하지 못합니다. ‘이 함수를 이 값으로 불러 달라’고 요청할 뿐입니다.\n" +
      "[S3-07 원리 해부] 진행 순서(모션과 함께 말로): ① 사용자: \"오늘 좀 우울해\" 입력 → 앱이 메시지와 도구 설명(change_color)을 제미나이에게 전달 ② 제미나이: 직접 실행하지 않고 function_call: change_color(\"#87CEEB\") 호출 요청 반환 ③ 우리 앱(SDK): change_color 함수를 실행해 사이드바 색을 바꾸고, 함수가 돌려준 사전({\"status\": \"success\", \"message\": \"#87CEEB으로 색상이 변경되었습니다.\"})을 function_response에 담아 전달 ④ 제미나이: 실행 결과를 읽고 색을 고른 이유를 자연어로 답변. 오가는 것은 이름표가 아니라 실제 내용(도구 설명서, 호출 값, 돌려준 사전)으로 보여 준다.\n" +
      "자리 표시 M4(모션 도해 function-calling): 요소 = 사용자 입력, 사이드바 팔레트 영역, 우리 앱(SDK와 change_color 함수), 제미나이. 동작 = ① 사용자 글(\"오늘 좀 우울해\")과 도구 설명서(함수 이름 change_color, hex_code: str, docstring)가 한 묶음으로 전달 → ② 제미나이가 function_call(이름 change_color, 값 {\"hex_code\": \"#87CEEB\"})을 돌려줌 → ③ 우리 앱이 change_color(\"#87CEEB\")를 실행해 팔레트 색 변경 → ④ 함수가 돌려준 사전이 function_response에 담겨 제미나이로 전달 → ⑤ 제미나이가 최종 답변(text) 반환. 1막: 제미나이는 함수를 직접 실행하지 않고 ‘호출 요청’만 보냅니다. 2막: 실행은 우리 코드가 맡고, 결과를 받아 제미나이가 답을 마무리합니다."
  );
}

// ═════════ S3-08 palette.py 실행 ═════════
{
  const s = d.slide("S3-08", "CONTENT", SEC2);
  d.header(s, { kicker: "실행·일부 수정 · 1단계 팔레트 확인", title: "함수 직접 불러 보기", subtitle: "버튼을 눌러 팔레트 색이 바뀌는지 확인합니다." });
  // 2026-12-10 사용자 요청: 코드 설명 → 실행 명령 순서(명령 상자는 코드 아래). 확인 상자는 지우고 말로 한다.
  const ht = 0.9;
  const h2 = B - T - ht - 0.2;
  d.code(s, {
    x: M.L, y: T, w: M.W, h: h2, file: "palette.py", start: 23, size: 18, lh: 1.75, focus: [2, 6], name: "코드 palette.py",
    lines: [
      'if st.button("하늘색"):',
      '    result = change_color("#87CEEB")',
      "    st.json(result)",
      "",
      'if st.button("분홍색"):',
      '    result = change_color("#FFC0CB")',
      "    st.json(result)",
    ],
  });
  const yt = T + h2 + 0.2;
  d.terminal(s, { x: M.L, y: yt, w: M.W, h: ht, label: "Streamlit 실행", makes: "버튼으로 색 바꾸는 화면", cmds: ["uv run streamlit run examples/05_function_tools/palette.py"] });
  s.addNotes(
    "핵심(말로, 화면에는 없음): 제미나이를 연결하기 전에, 색을 바꾸는 함수가 버튼으로는 잘 도는지부터 확인합니다.\n" +
      "말로(화면에는 없음): Ctrl + C로 이전 앱을 끈 뒤 실행합니다.\n" +
      "[S3-08 1단계 팔레트 확인] Ctrl + C 후 uv run streamlit run examples/05_function_tools/palette.py. 수록 코드는 버튼 부분 23~29행(줄 번호는 파일과 같다). 2026-12-07 사용자 요청으로 팔레트 확인·함수 설명·도구 연결을 장마다 나누면서, 이 장에 있던 change_color 함수 본문(8행, 15~20행)은 빼고 다음 장(S3-09 2단계 함수 설명)에서만 본다. palette.py 8~20행의 change_color는 function_tools.py 31~43행과 같은 함수다. 파일에는 사이드바 그리기(31행~)도 있다.\n" +
      "준비 줄(말로): 5~6행에서 처음 한 번만 st.session_state.box_color를 흰색(\"#FFFFFF\")으로 만들어 둔다.\n" +
      "확인(말로, 2026-12-10 사용자 요청으로 확인 상자를 지워 화면에는 없음): \"하늘색·분홍색 버튼을 누르면 왼쪽 사이드바 상자 색이 바뀌나요? 함수가 돌려준 사전이 st.json으로 보이나요?\""
  );
}

// ═════════ S3-09 함수 설명 ═════════
{
  const s = d.slide("S3-09", "CONTENT", SEC2);
  d.header(s, { kicker: "라이브코딩 해설 · 2단계 함수 설명", title: "인공지능이 함수를 이해하는 방법" });
  const h1 = B - T0;
  const lw = 7.4;
  d.code(s, {
    x: M.L, y: T0, w: lw, h: h1, file: "function_tools.py", start: 31, size: 15, lh: 1.6, focus: [1, 2, 3, 4, 5, 6, 7], name: "코드 function_tools.py",
    lines: [
      "def change_color(hex_code: str) -> dict:",
      '    """',
      "    이 함수는 사이드바에 있는 컬러 박스의 색상을 변경합니다.",
      "",
      "    Args:",
      '        hex_code (str): 색상의 HEX 코드 (예: "#87CEEB")',
      '    """',
      "    st.session_state.box_color = hex_code",
      "",
      "    return {",
      '        "status": "success",',
      '        "message": f"{hex_code}으로 색상이 변경되었습니다."',
      "    }",
    ],
  });
  // 2026-12-07 사용자 요청으로 S7 해부도 자리 표시를 빼고 설명 카드 세 장으로 바꿈
  const rx = M.L + lw + G;
  const cg = 0.2;
  const ch = (h1 - cg * 2) / 3;
  [
    { label: "31행 · 함수 이름", tone: "blue", main: "`change_color` = **도구 이름**", sub: "제미나이가 이 이름으로 호출을 요청합니다." },
    { label: "31행 · 타입 힌트", tone: "violet", main: "`hex_code: str` = **입력 형식**", sub: "어떤 값을 넣어야 하는지 알려 줍니다." },
    { label: "32~37행 · docstring", tone: "green", main: "`\"\"\"…\"\"\"` = **사용 설명서**", sub: "언제 쓰는 도구인지 알려 줍니다." },
  ].forEach((c, i) => {
    d.card(s, {
      x: rx, y: T0 + i * (ch + cg), w: M.R - rx, h: ch, label: c.label, tone: c.tone, size: 18, gap: 6, lh: 1.3, pad: 0.22,
      body: [c.main, { t: c.sub, color: K.slate, size: 15 }],
    });
  });
  s.addNotes(
    "핵심(말로, 화면에는 없음): 함수가 곧 모델이 읽는 설명서입니다(2026-12-10까지의 헤드라인). 함수의 타입 힌트와 docstring은 사람용 주석이 아니라 모델이 읽는 사용 설명서입니다.\n" +
      "[S3-09 2단계 함수 설명] function_tools.py 31~43행. SDK가 함수 이름, 타입 힌트(hex_code: str), docstring(\"\"\"...\"\"\")을 읽어 제미나이에게 설명서로 보낸다.\n" +
      "주의(말로): 타입 힌트를 빼면 오류가 난다.\n" +
      "설명 카드 세 장(2026-12-07 사용자 요청으로 S7 해부도 자리 표시를 빼고 바꿈): ① 31행 함수 이름 change_color = 도구 이름, ② 31행 타입 힌트 hex_code: str = 입력 형식, ③ 32~37행 docstring = 사용 설명서. 주석인 줄 알았던 docstring과 타입 힌트가 실제로는 제미나이에게 전달되는 도구 명세라는 점을 말로 강조한다."
  );
}

// ═════════ S3-10 config에 tools 연결 ═════════
{
  const s = d.slide("S3-10", "CONTENT", SEC2);
  d.header(s, { kicker: "라이브코딩 해설 · 3단계 함수 연결", title: "함수 연결", subtitle: "`config`에 `tools=[change_color]`를 연결합니다." });
  d.code(s, {
    x: M.L, y: T, w: M.W, h: H, file: "function_tools.py", start: 46, size: 17, lh: 1.45, focus: [6, 7, 8, 9, 10], name: "코드 function_tools.py",
    lines: [
      'if "chat_session" not in st.session_state:',
      "    st.session_state.chat_session = client.chats.create(",
      "        model=MODEL_NAME,",
      "        config=types.GenerateContentConfig(",
      '            system_instruction="당신은 색상 전문가입니다. …",',
      "            tools=[change_color],",
      "            automatic_function_calling=types.AutomaticFunctionCallingConfig(",
      "                disable = False,",
      "                maximum_remote_calls=10",
      "            )",
      "        )",
      "    )",
    ],
  });
  s.addNotes(
    "핵심(말로, 화면에는 없음): automatic_function_calling을 켜 두면 send_message 한 번 안에서 SDK가 함수 실행과 결과 재전달까지 마칩니다.\n" +
      "[S3-10 3단계 함수 연결] function_tools.py 46~57행. 50행 system_instruction은 한 줄이 매우 길어 슬라이드 코드에서는 줄였다. 전체 문장: \"당신은 색상 전문가입니다. 사용자가 색이나 기분, 분위기를 말하면 가장 잘 어울리는 색 하나를 골라 반드시 `change_color` 도구를 호출해서 팔레트 색상을 바꿔주세요. 색을 바꾼 뒤에는 그 색을 고른 이유를 짧게 설명해주세요.\" (S3-14 노트의 개조 아이디어에서 다시 다룬다)\n" +
      "기획안의 S7(해부도 + config 조립도)은 2026-12-07 사용자 요청으로 S3-09에서 빼 설명 카드로 바꿨으므로, 3차시에는 S7 그림이 없다."
  );
}

// ═════════ S3-11 4단계 빌드업 (1/2): 대화 기록 구조 (도해) ═════════
{
  const s = d.slide("S3-11", "CONTENT", SEC2);
  d.header(s, {
    kicker: "라이브코딩 해설 · 4단계 빌드업 (1/2)",
    title: "함수 호출 기록 살펴보기",
    subtitle: "함수 호출도 대화 기록에 쌓입니다.",
  });
  const h2 = 1.55;
  const y2 = B - h2;
  d.placeholder(s, {
    kind: "static", id: "S6 (3차시)", x: M.L, y: T, w: M.W, h: y2 - 0.22 - T,
    title: "`parts` 트리 확장",
    desc: ["`content` → `role` · `parts`", "`parts` → `text` 옆에 `function_call` · `function_response` 갈래가 더해진 모습"],
  });
  d.box(s, { x: M.L, y: y2, w: M.W, h: h2, fill: K.surface, line: null, radius: R.xl });
  d.badge(s, "질문 한 번에 쌓이는 기록 4개", { x: M.L + 0.25, y: y2 + 0.2, tone: "blue", fill: HEX.canvas });
  const chips = [["user", "질문"], ["model", "호출 요청"], ["user", "실행 결과"], ["model", "최종 답변"]];
  const aw = 0.42;
  const cw = (M.W - 0.5 - aw * 3) / 4;
  const cy = y2 + 0.2 + px(28) + 0.15;
  const ch = y2 + h2 - 0.2 - cy;
  chips.forEach((c, i) => {
    const x = M.L + 0.25 + i * (cw + aw);
    d.box(s, { x, y: cy, w: cw, h: ch, fill: HEX.canvas, line: HEX.hairline, radius: R.lg });
    d.txt(s, [{ t: [{ text: c[0], options: { fontSize: 17, fontFace: MONO, bold: true, color: c[0] === "model" ? TINT.violet.fg : TINT.blue.fg } }, { text: `  ${c[1]}`, options: { fontSize: 17, color: HEX.headingInk } }], align: "center" }], { x, y: cy, w: cw, h: ch, valign: "middle" });
    if (i < 3) d.txt(s, [{ t: "→", size: 20, bold: true, color: HEX.steel, align: "center" }], { x: x + cw, y: cy, w: aw, h: ch, valign: "middle", lh: 1.1 });
  });
  s.addNotes(
    "핵심(말로, 2026-12-10 사용자가 권장안 A를 골라 부제를 바꿔 화면에는 없음): 조각(parts)에 text 말고도 function_call·function_response가 들어옵니다.\n" +
      "[S3-11 4단계 빌드업 (1/2) 대화 기록 구조] 도해와 기록 흐름만 보여 주는 장. 2차시 응답 구조(S2-43)에서 본 content → parts 트리에 function_call·function_response 갈래가 더해진다. 코드는 다음 장(S3-12)에서 본다.\n" +
      "기록 4개(말로): 질문 한 번에 user 질문 → model 호출 요청(function_call) → user 실행 결과(function_response) → model 최종 답변(text)이 쌓인다. 실행 결과가 user 역할로 들어가는 것은 우리 앱이 제미나이에게 보낸 것이기 때문.\n" +
      "자리 표시 S6(3차시 버전, 정적 도해): Content 하위 role(model ↔ \"assistant\", user ↔ \"user\")과 parts 갈래(text, function_call, function_response, inline_data 등)의 계층 구조. 2차시의 text 중심 트리에서 function_call·function_response까지 확장. 왜 3차시에서 if part.function_call: 분기만 더하면 되는지 연결."
  );
}

// ═════════ S3-12 4단계 빌드업 (2/2): st.status로 표시 ═════════
{
  const s = d.slide("S3-12", "CONTENT", SEC2);
  d.header(s, { kicker: "라이브코딩 해설 · 4단계 빌드업 (2/2)", title: "함수 호출 과정 보여 주기", subtitle: "대화 기록에 함수 호출·실행 상자(`st.status`)를 표시합니다." });
  d.code(s, {
    x: M.L, y: T, w: M.W, h: H, file: "function_tools.py", start: 60, size: 17, lh: 1.5, focus: [6, 7, 8, 9, 10, 11], name: "코드 function_tools.py",
    lines: [
      "for content in st.session_state.chat_session.get_history():",
      '    with st.chat_message("assistant" if content.role == "model" else "user"):',
      "        for part in content.parts:",
      "            if part.text:",
      "                st.markdown(part.text)",
      "            if part.function_call:",
      '                with st.status(f"{part.function_call.name} 함수 호출 요청"):',
      "                    st.json(part.function_call.args)",
      "            if part.function_response:",
      '                with st.status(f"{part.function_response.name} 함수 실행 완료"):',
      "                    st.json(part.function_response.response)",
    ],
  });
  s.addNotes(
    "[S3-12 4단계 빌드업 (2/2)] function_tools.py 60~70행. 03 챗봇의 대화 다시 그리기(30~33행)에 조각 종류마다 분기를 더했다(노란 줄 65~70행). 앞 장(S3-11)의 갈래 그대로: text는 말풍선 글, function_call은 \"함수 호출 요청\" 상자, function_response는 \"함수 실행 완료\" 상자.\n" +
      "st.status(말로): 접고 펼치는 상자를 그린다. 눌러서 펼치면 st.json으로 호출 값(args)과 함수가 돌려준 사전(response)이 보인다."
  );
}

// ═════════ S3-13 st.rerun ═════════
{
  const s = d.slide("S3-13", "CONTENT", SEC2);
  d.header(s, {
    kicker: "라이브코딩 해설 · 5단계 빌드업",
    title: "화면 다시 그리기",
    subtitle: "함수 호출과 응답은 사용자 입력 없이 진행되므로, 그 과정을 보이려면 `st.rerun()`으로 직접 다시 그립니다.",
  });
  d.code(s, {
    x: M.L, y: T, w: M.W, h: H, file: "function_tools.py", start: 73, size: 19, lh: 1.6, focus: [9], name: "코드 function_tools.py",
    lines: [
      'if prompt := st.chat_input("챗봇에게 물어보기"):',
      '    with st.chat_message("user"):',
      "        st.markdown(prompt)",
      "",
      '    with st.chat_message("assistant"):',
      "        response = st.session_state.chat_session.send_message(prompt)",
      "        st.markdown(response.text)",
      "",
      "    st.rerun()",
    ],
  });
  s.addNotes(
    "핵심(말로, 화면에는 없음): 처음부터 다시 실행하면, 위쪽 get_history() 반복문이 함수 호출 상자까지 바로 그려 줍니다.\n" +
      "rerun을 쓰는 까닭(말로, 2026-12-10 사용자 설명): Streamlit은 사용자의 상호작용(버튼, 입력 등)이 있을 때 화면을 처음부터 다시 그린다. 그런데 함수를 호출하고 응답하는 과정은 사용자 상호작용 없이 진행되므로 다시 그리는 계기에 들어가지 않는다. 그래서 호출과 응답 과정을 화면에 보이려면 st.rerun()을 명시적으로 불러야 한다.\n" +
      "옛 헤드라인(말로, 2026-12-10 사용자가 권장안 A \"화면 다시 그리기\"를 골라 화면에는 없음): 응답 직후 st.rerun()으로 화면을 바로 갱신합니다.\n" +
      "옛 부제(말로, 화면에는 없음): 2026-12-07판 \"함수 호출 상자는 위쪽 get_history() 반복문이 그리므로, 처음부터 다시 실행해야 바로 보입니다.\", 처음판 \"입력 블록 맨 끝에 한 줄을 더합니다.\"\n" +
      "[S3-13 5단계 빌드업] function_tools.py 73~81행. st.rerun()으로 즉시 처음부터 다시 실행해, 위쪽 get_history() 반복문이 함수 호출 상자까지 바로 그려 준다.\n" +
      "이 줄이 없으면(말로): 함수 호출 상자는 다음 글을 보낼 때에야 나온다.\n" +
      "참고(말로): 사이드바 색은 이 줄과 상관없이 바뀐다. 사이드바를 그리는 코드(83행~)가 입력 블록 아래에 있어서, change_color가 바꾼 색을 같은 실행에서 바로 읽기 때문."
  );
}

// ═════════ S3-14 실습 3 ═════════
{
  const s = d.slide("S3-14", "CONTENT", SEC2);
  d.header(s, {
    kicker: "실행·일부 수정 · 실습 3",
    title: "내 감정을 알아주는 챗봇",
    subtitle: "‘내 감정을 알아주는 챗봇’을 실행하고 시험합니다.",
  });
  // 2026-12-10 사용자 요청: 실행 명령 상자를 맨 아래로. 옛 부제 "Ctrl + C로 이전 앱을 끈 뒤 실행합니다."는 말로(노트). 명령 상자 이름표는 "Streamlit 실행"
  const ht = 1.0;
  const y2 = T;
  d.txt(s, [{ t: "테스트 대화", size: 12, bold: true, color: HEX.steel }], { x: M.L, y: y2, w: 2, h: 0.3, valign: "middle", boldColor: HEX.steel });
  const qy = y2 + 0.36;
  const hq = B - qy - 0.25 - ht; // 2026-12-07 확인 상자를 지워 카드를 키움
  const qw = (M.W - G * 2) / 3;
  [["“오늘 좀 우울해”"], ["“내일 여행 가서 설레!”"], ["“비 오는 날 창가 같은", "색으로 바꿔 줘”"]].forEach((q, i) => {
    const x = M.L + i * (qw + G);
    d.box(s, { x, y: qy, w: qw, h: hq, fill: TINT.blue.bg, line: null, radius: R.lg });
    d.txt(s, q.map((t) => ({ t, size: 26, bold: true, color: K.ink, align: "center" })), { x: x + 0.2, y: qy, w: qw - 0.4, h: hq, valign: "middle", lh: 1.4 });
  });
  d.terminal(s, { x: M.L, y: B - ht, w: M.W, h: ht, label: "Streamlit 실행", makes: "팔레트가 있는 챗봇", cmds: ["uv run streamlit run examples/05_function_tools/function_tools.py"] });
  s.addNotes(
    "말로(화면에는 없음): Ctrl + C로 이전 앱을 끈 뒤 실행합니다.\n" +
      "[S3-14 실습 3] Ctrl + C 후 uv run streamlit run examples/05_function_tools/function_tools.py. 테스트 대화: \"오늘 좀 우울해\", \"내일 여행 가서 설레!\", \"비 오는 날 창가 같은 색으로 바꿔 줘\".\n" +
      "확인(말로, 2026-12-07 사용자 요청으로 확인 상자를 지워 화면에는 없음): \"왼쪽 팔레트 색이 바뀌나요? 대화창에 함수 호출 요청 · 함수 실행 완료 상자가 보이나요? (눌러서 JSON 확인)\" — 왼쪽 사이드바 팔레트 색 변화 + 대화창의 change_color 함수 호출 요청 / 함수 실행 완료 상자를 클릭해 JSON 데이터 직접 확인.\n" +
      "즉시 대처(말로, 막힌 사람에게): 색이 안 바뀌고 상자도 없음 → 제미나이가 함수를 부르지 않고 바꿨다고만 답한 것. 상자가 없으면 함수는 실행되지 않은 것이므로 한 번 더 말해 보기. 429 RESOURCE_EXHAUSTED / 503 UNAVAILABLE → 잠시 기다렸다가 다시 보내기(이 예제는 글 하나에 요청이 두 번 나감)." +
      "\n시간이 남으면(말로, 옛 S3-15 실습 4 장을 2026-12-07 사용자 요청으로 지워 화면에는 없음): function_tools.py를 고쳐 Ctrl + S → 반드시 F5. 아이디어 A(역할 바꾸기): 50행 system_instruction을 고쳐 ‘계절 감성 라디오 DJ(색 변경 + 어울리는 음악 추천)’, ‘퍼스널 컬러 스타일리스트’, ‘명상 가이드’ 등으로. 아이디어 B(화면 바꾸기): 29행 시작 색(\"#FFFFFF\"), 84행 사이드바 헤더(\"팔레트\" → \"감정 무드등\"), 88행 상자 높이(150px → 220px). 주의: 50행의 \"반드시 change_color 도구를 호출해서\" 문장을 지우면 제미나이가 도구를 부르지 않아 색이 안 바뀔 수 있다. 50행은 한 줄이 매우 길어 Alt + Z로 줄 바꿈을 켜면 전체가 보인다([보기(View)] → [자동 줄 바꿈(Word Wrap)]). 윈도우 실기기에서 단축키·메뉴 이름 확인 필요."
  );
}

// ═════════ 구간 오프너 3 ═════════
d.opener(SEC3, 3);

// ═════════ S3-15 원리 갈무리와 전체 회고 ═════════
{
  const s = d.slide("S3-15", "CONTENT", SEC3);
  d.header(s, { kicker: "원리 갈무리 · 전체 회고", title: "챗봇을 넘어 ‘AI 에이전트’로" });
  const y2 = T0 + 0.1;
  d.txt(s, [{ t: "AI 에이전트의 3박자", size: 12, bold: true, color: HEX.steel }], { x: M.L, y: y2, w: 3, h: 0.3, valign: "middle", boldColor: HEX.steel });
  const cy = y2 + 0.4;
  const ch = B - cy;
  const aw = 0.55;
  const cw = (M.W - aw * 2) / 3;
  [
    { title: "스스로 판단", who: "모델", tone: "violet" },
    { title: "도구 실행", who: "코드", tone: "blue" },
    { title: "결과 확인 후 응답", who: "모델", tone: "violet" },
  ].forEach((c, i) => {
    const x = M.L + i * (cw + aw);
    const tone = TINT[c.tone];
    d.box(s, { x, y: cy, w: cw, h: ch, fill: tone.bg, line: null, radius: R.xl });
    d.txt(s, [{ t: c.title, size: 30, bold: true, color: K.ink, align: "center" }, { t: c.who, size: 22, bold: true, color: tone.fg, align: "center", gap: 10 }], { x, y: cy, w: cw, h: ch, valign: "middle", boldColor: null, lh: 1.35 });
    if (i < 2) d.txt(s, [{ t: "→", size: 28, bold: true, color: HEX.steel, align: "center" }], { x: x + cw, y: cy, w: aw, h: ch, valign: "middle", lh: 1.1 });
  });
  s.addNotes(
    "핵심(말로, 화면에는 없음): 어떤 도구를 쓸지 판단은 모델이, 실제 실행은 코드가 맡습니다.\n" +
      "[S3-15 원리 갈무리와 전체 회고] AI 에이전트의 3박자: 스스로 판단(모델) → 도구 실행(코드) → 결과 확인 후 응답(모델).\n" +
      "핵심 카피 뒷문장(말로): 도구가 많아지고 이 과정이 되풀이되면 더 복잡한 일을 해내는 에이전트가 됩니다.\n" +
      "전체 흐름(말로): 01 카운터(st.session_state) → 02 에코봇(chat_message, chat_input) → 03·04 제미나이·페르소나(@st.cache_resource, chat_session, system_instruction) → 05 감정 챗봇(tools=[change_color]).\n" +
      "기획안에는 이 장에 정적 도해 S1(4단계 전체 완성 흐름)이 있으나 정보량 때문에 뺐다. S3-01 표지의 S1 자리도 2026-12-10에 지웠으므로 3차시 화면에는 S1 그림이 없다. 필요하면 1차시 전체 로드맵 장(S1-02)의 S1 그림을 띄운다."
  );
}

// ═════════ S3-16 저장소 확장 예제 ═════════
{
  const s = d.slide("S3-16", "CONTENT", SEC3);
  d.header(s, { kicker: "다음 단계 · 저장소 확장 예제", title: "확장 예제" });
  const cw = (M.W - G * 2) / 3;
  const hc = B - T0;
  const cards = [
    { id: "E1", path: "examples/E1_stream", title: "스트리밍 응답", body: "타자 치듯 글자가 실시간으로 나옵니다", tone: "blue" },
    { id: "E2", path: "examples/E2_system_prompt", title: "시스템 프롬프트 파일 분리", body: "긴 시스템 프롬프트를 마크다운 파일로 나눠 관리합니다", tone: "violet" },
    { id: "E3", path: "examples/E3_pixel", title: "아두이노 네오픽셀", body: "시리얼 통신으로 실제 네오픽셀 조명 색을 바꿉니다", tone: "orange" },
  ];
  cards.forEach((c, i) => {
    const x = M.L + i * (cw + G);
    const tone = TINT[c.tone];
    d.box(s, { x, y: T0, w: cw, h: hc });
    d.txt(s, [{ t: [{ text: c.id, options: { fontSize: 44, bold: true, color: tone.fg } }], lh: 1.1 }], { x: x + 0.35, y: T0 + 0.35, w: 1.8, h: 0.8, valign: "middle" });
    d.txt(s, [{ t: [{ text: c.path, options: { fontSize: 14, fontFace: MONO, color: HEX.slate } }] }], { x: x + 0.35, y: T0 + 1.25, w: cw - 0.7, h: 0.34, valign: "middle", wrap: false });
    d.txt(s, [{ t: c.title, size: 21, bold: true, color: K.ink }, { t: c.body, size: 19, gap: 14 }], { x: x + 0.35, y: T0 + 1.95, w: cw - 0.7, h: hc - 1.95 - 0.35, lh: 1.45 });
  });
  s.addNotes("[S3-16 다음 단계] 수업이 끝난 뒤에도 같은 저장소에서 바로 실행해 볼 수 있다. examples/E1_stream(타자 치듯 글자가 실시간으로 나오는 스트리밍 응답, st.write_stream), examples/E2_system_prompt(긴 시스템 프롬프트를 마크다운 파일로 분리해 관리하기), examples/E3_pixel(시리얼 통신으로 실제 아두이노 네오픽셀 조명 색 바꾸기, change_color가 실제 조명을 바꿈).");
}

d.save(OUT).then((warnings) => {
  console.log(`저장: ${OUT}`);
  if (warnings.length) {
    console.log(`\n어림 계산 경고 ${warnings.length}건:`);
    warnings.forEach((w) => console.log("  " + w));
  }
}).catch((e) => { console.error(e); process.exit(1); });
