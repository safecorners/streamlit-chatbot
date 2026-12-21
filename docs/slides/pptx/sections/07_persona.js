"use strict";
/** 7 페르소나로 익히는 시스템 프롬프트 (7-01 ~ 7-05) */
const { T, T0, B, G } = require("./area");
const { makeFigures } = require("./figures");
const { makeLayouts } = require("./layouts");

module.exports = (d, SEC) => {
  const { HEX, TINT, M, R } = d;
  const { COLOR, label, line, paper } = makeFigures(d);
  const { twoSides, codeWithNotes } = makeLayouts(d); // 구간 6과 같은 모양
  const FILE = "persona.py";
  const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

  // ═════════ 7-01 개념 해부: 시스템 프롬프트란 ═════════
  {
    const s = d.slide("7-01", "CONTENT", SEC);
    d.header(s, {
      kicker: "개념 해부 · 시스템 프롬프트",
      title: "시스템 프롬프트란?",
      subtitle: "챗봇이 대화를 시작하기 전에 받는 첫 지시문입니다.",
    });
    // 2026-12-21 사용자 결정: 세 문장씩 적던 카드 두 장을 6-09와 같은 큰 글자 두 장으로. 뺀 문장은 노트로.
    const bubble = (cx, y, c, fill) => s.addShape("wedgeRoundRectCallout", { x: cx - 0.58, y: y + 0.1, w: 1.16, h: 0.76, fill: { color: fill }, line: { color: c, width: 3 } });
    twoSides(s, [
      {
        tone: TINT.violet, color: COLOR.api, big: "처음에 한 번", name: [{ text: "시스템 프롬프트" }], what: "“너는 야옹이야. 고양이처럼 말해야해.”", until: "화면에 보이지 않습니다",
        // 지시문이 적힌 종이
        draw: (cx, y, c) => {
          paper(s, cx - 0.5, y, 1, 1.05, c);
          [0.4, 0.6, 0.8].forEach((dy) => line(s, cx - 0.28, y + dy, cx + 0.28, y + dy, c, 3));
        },
      },
      {
        tone: TINT.blue, color: COLOR.laptop, big: "말할 때마다", name: [{ text: "대화 메시지" }], what: "“오늘 기분 어때?”", until: "말풍선으로 보입니다",
        // 빈 말풍선 = 지난 대화, 진한 말풍선 = 새 글
        draw: (cx, y, c) => [[-1.4, HEX.canvas], [0, HEX.canvas], [1.4, c]].forEach(([dx, fill]) => bubble(cx + dx, y, c, fill)),
      },
    ], { top: T });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 화면에 보이지 않는 첫 지시문(system_instruction)이 챗봇의 정체성을 만듭니다.\n" +
        "[7-01 개념 해부: 시스템 프롬프트란] 시스템 프롬프트는 대화를 시작하기 전에 챗봇에게 건네는 역할 지시다. 사용자가 보내는 대화 메시지와 달리 말풍선으로 보이지 않고, get_history() 기록에도 들어가지 않는다. 세션을 만들 때 설정으로 한 번 넣으면 대화 내내 적용된다.\n" +
        "견주기(말로, 2026-12-21 화면의 카드에서 옮김). 시스템 프롬프트: 챗봇의 역할과 말투를 정한다 / 세션을 만들 때 한 번 넣고 대화 내내 적용된다 / 말풍선에도, 대화 기록에도 나오지 않는다. 대화 메시지: 사용자와 챗봇이 주고받는 말이다 / 글을 보낼 때마다 하나씩 더해진다 / 말풍선으로 보이고, 대화 기록에 쌓인다. 그림: 빈 말풍선은 지난 대화, 진한 말풍선은 새 글.\n" +
        "말로: 2차시 챗봇은 시스템 프롬프트 없이 만들어서 평범한 말투로 답했다. 이번에는 같은 챗봇에 시스템 프롬프트 한 줄을 더해 고양이 챗봇을 만든다. 코드는 다음 두 장(7-02 설정 모듈 가져오기, 7-03 시스템 프롬프트 설정)에서 본다. 잘 쓰는 공식(역할·말투·규칙)은 7-04에서."
    );
  }

  // ═════════ 7-02 라이브코딩 해설 · 페르소나 (1/2): 설정 모듈 가져오기 (types) ═════════
  {
    const s = d.slide("7-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 페르소나 (1/2)",
      title: "설정 모듈 가져오기",
    });
    // 2026-12-21 사용자 결정: 부제와 카드 두 장을 빼고 구간 6처럼 코드 + 회색 목록 상자로.
    codeWithNotes(s, range(1, 3), ["import streamlit as st", "from google import genai", "from google.genai import types"], [
      "`genai` : 제미나이와 연결하는 도구입니다.",
      "`types` : 제미나이에 보낼 설정을 담는 틀이 모여 있습니다.",
    ], { file: FILE, right: "chatbot.py에서 더한 줄", hc: 2.75, focus: [3] });
    s.addNotes(
      "[7-02 라이브코딩 해설 · 페르소나 (1/2)] examples/04_persona/persona.py 1~3행(줄 번호는 파일과 같다). 03_chatbot과 달라진 곳은 3행 from google.genai import types 한 줄(노란 줄).\n" +
        "말로: google.genai 안의 types에는 제미나이에 보낼 설정이나 내용을 담는 틀(클래스)이 모여 있다. 이번 차시에서 쓰는 것은 대화 설정을 담는 types.GenerateContentConfig(다음 장)와, 구간 8에서 쓰는 types.AutomaticFunctionCallingConfig다. 2행 genai는 2차시에서 genai.Client로 연결 객체를 만들 때 썼다."
    );
  }

  // ═════════ 7-03 라이브코딩 해설 · 페르소나 (2/2): config 객체 ═════════
  {
    const s = d.slide("7-03", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 페르소나 (2/2)",
      title: "시스템 프롬프트 설정",
    });
    // 2026-12-21 사용자 결정: 7-02와 같은 모양으로.
    codeWithNotes(s, range(27, 33), [
      'if "chat_session" not in st.session_state:',
      "    st.session_state.chat_session = client.chats.create(",
      "        model=MODEL_NAME,",
      "        config=types.GenerateContentConfig(",
      '            system_instruction="너는 야옹이야. 고양이처럼 말해야해. 야옹!"',
      "        )",
      "    )",
    ], [
      "`types.GenerateContentConfig()` : 챗 세션의 설정을 담는 객체를 만듭니다.",
      "`system_instruction` : 시스템 프롬프트 문장을 넣습니다.",
    ], { file: FILE, right: "chatbot.py에서 더한 줄", hc: 3.55, size: 19, focus: [4, 5, 6], gap: 8 });
    s.addNotes(
      "[7-03 라이브코딩 해설 · 페르소나 (2/2)] examples/04_persona/persona.py 27~33행(줄 번호는 파일과 같다). 03_chatbot과 달라진 곳(노란 줄): 30~32행 config=types.GenerateContentConfig(system_instruction=...).\n" +
        "말로: 챗 세션을 만들 때 config 객체에 시스템 프롬프트를 담아 넘긴다. 03 챗봇은 client.chats.create(model=MODEL_NAME) 한 줄이었다(chatbot.py 27행). 여기에 config를 더하느라 여러 줄로 나눴다. config는 types.GenerateContentConfig로 만든 설정 객체이고, 그 안의 system_instruction에 시스템 프롬프트 문장을 넣는다. 세션을 만들 때 한 번만 넘기므로 시스템 프롬프트는 대화 메시지가 아니라 세션의 설정이다. 그래서 get_history()에 들어가지 않고 사용자 화면에도 노출되지 않는다.\n" +
        "구간 8에서 같은 config 안에 tools를 더한다(8-04에서 코드로 본다).\n" +
        "실행(말로, 옛 S3-05 실습 1 장을 지워 화면에는 없음): 터미널 클릭 → Ctrl + C로 03 챗봇 종료 → uv run streamlit run examples/04_persona/persona.py → 고양이에게 말 걸기. 고양이 말투(\"야옹!\")로 대답하는지 확인."
    );
  }

  // ═════════ 7-04 시스템 프롬프트 3요소 ═════════
  {
    const s = d.slide("7-04", "CONTENT", SEC);
    d.header(s, { kicker: "개념 해부 · 시스템 프롬프트 3요소", title: "좋은 시스템 프롬프트의 3요소" });
    // 2026-12-21 사용자 결정: 흰 카드 세 장을 7-01과 같은 큰 글자 상자 세 장으로.
    const cw = (M.W - G * 2) / 3;
    [
      { big: "역할", tone: TINT.blue, color: COLOR.laptop, what: "챗봇이 누구인지", ex: ["“너는 초등학생에게", "과학을 알려 주는", "로봇 선생님이야.”"] },
      { big: "말투", tone: TINT.violet, color: COLOR.api, what: "어떻게 말할지", ex: ["“문장 끝마다", "‘삐빅’을 붙여.”"] },
      { big: "규칙", tone: TINT.orange, color: COLOR.key, what: "지킬 것과 피할 것", ex: ["“답은 세 문장 이내로", "짧게 해.”"] },
    ].forEach(({ big, tone, color, what, ex }, i) => {
      const x = M.L + i * (cw + G), cx = x + cw / 2, y = T0 + 0.45;
      d.box(s, { x, y: T0, w: cw, h: B - T0, fill: tone.bg, line: null, radius: R.lg });
      label(s, big, x, y, cw, 1, { size: 48, bold: true, color: tone.fg });
      label(s, what, x, y + 1.05, cw, 0.5, { size: 22, bold: true, color });
      line(s, cx - 1.4, y + 1.9, cx + 1.4, y + 1.9, color, 1.25);
      ex.forEach((t, j) => label(s, t, x, y + 2.2 + j * 0.52, cw, 0.52, { size: 22 }));
    });
    s.addNotes("[7-04 3요소 공식] 역할: 챗봇이 누구인지(\"너는 초등학생에게 과학을 알려 주는 로봇 선생님이야.\"). 말투: 어떻게 말할지(\"문장 끝마다 ‘삐빅’을 붙여.\"). 규칙: 지킬 것과 피할 것(\"답은 세 문장 이내로 짧게 해.\"). 세 가지를 한 문장씩 적어 이어 붙이면 캐릭터가 또렷해진다.\n캐릭터 변신 예시 아이디어(말로): 조선시대 선비 고민 상담소, 단호한 운동 코치, 탐정 추리 봇 등.");
  }

  // ═════════ 7-05 실습: 나만의 캐릭터 ═════════
  {
    const s = d.slide("7-05", "CONTENT", SEC);
    d.header(s, {
      kicker: "실행·일부 수정 · 실습",
      title: "페르소나 바꿔 보기",
    });
    // 2026-12-21 사용자 결정: 부제의 저장·새로고침 안내를 코드 아래 회색 목록 상자로.
    codeWithNotes(s, range(27, 33), [
      'if "chat_session" not in st.session_state:',
      "    st.session_state.chat_session = client.chats.create(",
      "        model=MODEL_NAME,",
      "        config=types.GenerateContentConfig(",
      '            system_instruction="너는 야옹이야. 고양이처럼 말해야해. 가위바위보에서 가위는 못 내."',
      "        )",
      "    )",
    ], [
      "`system_instruction` : 31행의 문장만 바꾸고 `Ctrl + S`로 저장합니다.",
      "`F5` : 새로고침해야 바뀐 캐릭터가 나옵니다.",
    ], { file: FILE, right: "예시 · 가위바위보 고양이", hc: 3.35, size: 15.5, lh: 1.75, focus: [5], gap: 8 });
    s.addNotes(
      "[7-05 실습] 수정 위치: examples/04_persona/persona.py 31행 system_instruction의 문장 하나만 바꾼다(2026-12-07 사용자 요청: 제목·캡션·입력창 문구는 고치지 않음). 코드 상자는 27~33행.\n" +
        "화면의 31행은 고친 뒤의 예시(가위바위보 고양이)다. 파일 원래 31행: system_instruction=\"너는 야옹이야. 고양이처럼 말해야해. 야옹!\". 예시 프롬프트는 examples/E2_system_prompt/system_prompt.md(3행 \"너는 야옹이야. 고양이처럼 말해야해. 야옹!\", 7행 \"가위바위보를 할 때 가위를 낼 수 없습니다.\")를 한 줄로 줄인 것이다. 고양이 발로는 가위를 못 낸다는 규칙 한 줄로 캐릭터가 또렷해진다(말로). 긴 프롬프트를 파일로 나누는 방법은 확장 예제 E2(8-10)에서.\n" +
        "고양이 챗봇이 꺼져 있으면(말로): Ctrl + C 후 uv run streamlit run examples/04_persona/persona.py로 다시 켠다.\n" +
        "새로고침이 필요한 이유(말로): st.session_state에 예전 시스템 프롬프트로 만든 chat_session이 남아 있기 때문에, 새로고침으로 새 세션을 만들어야 바뀐 캐릭터가 적용된다."
   +
        "\n전환(말로, 옛 S3-07 전환 브리지 장을 지워 화면에는 없음): “사용자가 ‘오늘 좀 우울해’라고 말하면, 위로의 말과 함께 왼쪽 화면의 무드 팔레트 색상을 직접 바꿔 줄 수는 없을까요?” 말만 하던 챗봇에게 ‘손발’을 달아 주려면, 방금 쓴 GenerateContentConfig 안에 system_instruction 옆으로 도구(tools)를 추가한다(tools=[change_color])."
    );
  }
};
