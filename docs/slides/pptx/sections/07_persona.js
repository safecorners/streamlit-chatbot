"use strict";
/** 7 페르소나로 익히는 시스템 프롬프트 (7-01 ~ 7-05) */
const { T, T0, B, H, G } = require("./area");

module.exports = (d, SEC) => {
  const { K, HEX, TINT, M, R, px } = d;

  // ═════════ 7-01 개념 해부: 시스템 프롬프트란 ═════════
  {
    const s = d.slide("7-01", "CONTENT", SEC);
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
        "[7-01 개념 해부: 시스템 프롬프트란] 시스템 프롬프트는 대화를 시작하기 전에 챗봇에게 건네는 역할 지시다. 사용자가 보내는 대화 메시지와 달리 말풍선으로 보이지 않고, get_history() 기록에도 들어가지 않는다. 세션을 만들 때 설정으로 한 번 넣으면 대화 내내 적용된다.\n" +
        "말로: 2차시 챗봇은 시스템 프롬프트 없이 만들어서 평범한 말투로 답했다. 이번에는 같은 챗봇에 시스템 프롬프트 한 줄을 더해 고양이 챗봇을 만든다. 코드는 다음 두 장(7-02 설정 모듈 가져오기, 7-03 시스템 프롬프트 설정)에서 본다. 잘 쓰는 공식(역할·말투·규칙)은 7-04에서."
    );
  }

  // ═════════ 7-02 라이브코딩 해설 · 페르소나 (1/2): 설정 모듈 가져오기 (types) ═════════
  {
    const s = d.slide("7-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 페르소나 (1/2)",
      title: "설정 모듈 가져오기",
      subtitle: "설정을 담는 틀(클래스)이 모여 있는 `types`를 가져옵니다. (`examples/04_persona/persona.py` 1~3행)",
    });
    const hc = 2.1;
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: hc, file: "examples/04_persona/persona.py", right: "03_chatbot에서 더한 줄", start: 1, size: 20, lh: 1.6, focus: [3], name: "코드 persona.py",
      lines: ["import streamlit as st", "from google import genai", "from google.genai import types"],
    });
    const y2 = T + hc + 0.25;
    const h2 = B - y2;
    const cw = (M.W - G) / 2;
    d.card(s, {
      x: M.L, y: y2, w: cw, h: h2, label: "2행 · genai", tone: "blue", size: 19, gap: 12, lh: 1.45, pad: 0.35,
      body: ["제미나이와 **연결**하는 도구입니다.", { t: "제미나이 챗봇에서 `genai.Client`로 연결 객체를 만들었습니다.", color: K.slate, size: 17 }],
    });
    d.card(s, {
      x: M.L + cw + G, y: y2, w: cw, h: h2, label: "3행 · types", tone: "violet", size: 19, gap: 12, lh: 1.45, pad: 0.35,
      body: ["제미나이에 보낼 **설정을 담는 틀**이 모여 있습니다.", { t: "이번에 쓰는 틀: `types.GenerateContentConfig` (다음 장)", color: K.slate, size: 17 }],
    });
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
      subtitle: "챗 세션을 만들 때 `config` 객체에 시스템 프롬프트를 담아 넘깁니다. (27~33행)",
    });
    const hc = 3.15;
    d.code(s, { light: true,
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
      "[7-03 라이브코딩 해설 · 페르소나 (2/2)] examples/04_persona/persona.py 27~33행(줄 번호는 파일과 같다). 03_chatbot과 달라진 곳(노란 줄): 30~32행 config=types.GenerateContentConfig(system_instruction=...).\n" +
        "말로: 03 챗봇은 client.chats.create(model=MODEL_NAME) 한 줄이었다(chatbot.py 27행). 여기에 config를 더하느라 여러 줄로 나눴다. config는 types.GenerateContentConfig로 만든 설정 객체이고, 그 안의 system_instruction에 시스템 프롬프트 문장을 넣는다. 세션을 만들 때 한 번만 넘기므로 시스템 프롬프트는 대화 메시지가 아니라 세션의 설정이다. 그래서 get_history()에 들어가지 않고 사용자 화면에도 노출되지 않는다.\n" +
        "구간 8에서 같은 config 안에 tools를 더한다(8-04에서 코드로 본다).\n" +
        "실행(말로, 옛 S3-05 실습 1 장을 지워 화면에는 없음): 터미널 클릭 → Ctrl + C로 03 챗봇 종료 → uv run streamlit run examples/04_persona/persona.py → 고양이에게 말 걸기. 고양이 말투(\"야옹!\")로 대답하는지 확인."
    );
  }

  // ═════════ 7-04 시스템 프롬프트 3요소 ═════════
  {
    const s = d.slide("7-04", "CONTENT", SEC);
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
    s.addNotes("[7-04 3요소 공식] 역할: 챗봇이 누구인지(\"너는 초등학생에게 과학을 알려 주는 로봇 선생님이야.\"). 말투: 어떻게 말할지(\"문장 끝마다 ‘삐빅’을 붙여.\"). 규칙: 지킬 것과 피할 것(\"답은 세 문장 이내로 짧게 해.\"). 세 가지를 한 문장씩 적어 이어 붙이면 캐릭터가 또렷해진다.\n캐릭터 변신 예시 아이디어(말로): 조선시대 선비 고민 상담소, 단호한 운동 코치, 탐정 추리 봇 등.");
  }

  // ═════════ 7-05 실습 2: 나만의 캐릭터 ═════════
  {
    const s = d.slide("7-05", "CONTENT", SEC);
    d.header(s, {
      kicker: "실행·일부 수정 · 실습 2",
      title: "페르소나 바꿔 보기",
      subtitle: "31행 `system_instruction`의 문장만 바꾸고 `Ctrl + S`로 저장한 뒤, 브라우저에서 반드시 `F5`로 새로고침합니다.",
    });
    d.code(s, { light: true,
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
      "[7-05 실습 2] 수정 위치: examples/04_persona/persona.py 31행 system_instruction의 문장 하나만 바꾼다(2026-12-07 사용자 요청: 제목·캡션·입력창 문구는 고치지 않음). 코드 상자는 27~33행.\n" +
        "화면의 31행은 고친 뒤의 예시(가위바위보 고양이)다. 파일 원래 31행: system_instruction=\"너는 야옹이야. 고양이처럼 말해야해. 야옹!\". 예시 프롬프트는 examples/E2_system_prompt/system_prompt.md(3행 \"너는 야옹이야. 고양이처럼 말해야해. 야옹!\", 7행 \"가위바위보를 할 때 가위를 낼 수 없습니다.\")를 한 줄로 줄인 것이다. 고양이 발로는 가위를 못 낸다는 규칙 한 줄로 캐릭터가 또렷해진다(말로). 긴 프롬프트를 파일로 나누는 방법은 확장 예제 E2(8-10)에서.\n" +
        "고양이 챗봇이 꺼져 있으면(말로): Ctrl + C 후 uv run streamlit run examples/04_persona/persona.py로 다시 켠다.\n" +
        "새로고침이 필요한 이유(말로): st.session_state에 예전 시스템 프롬프트로 만든 chat_session이 남아 있기 때문에, 새로고침으로 새 세션을 만들어야 바뀐 캐릭터가 적용된다."
   +
        "\n전환(말로, 옛 S3-07 전환 브리지 장을 지워 화면에는 없음): “사용자가 ‘오늘 좀 우울해’라고 말하면, 위로의 말과 함께 왼쪽 화면의 무드 팔레트 색상을 직접 바꿔 줄 수는 없을까요?” 말만 하던 챗봇에게 ‘손발’을 달아 주려면, 방금 쓴 GenerateContentConfig 안에 system_instruction 옆으로 도구(tools)를 추가한다(tools=[change_color])."
    );
  }
};
