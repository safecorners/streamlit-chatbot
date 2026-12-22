"use strict";
/** 7 페르소나로 익히는 시스템 프롬프트 (7-01 ~ 7-05) */
const { T } = require("./area");
const { makeFigures } = require("./figures");
const { makeLayouts } = require("./layouts");

module.exports = (d, SEC) => {
  const { HEX, TINT } = d;
  const { COLOR, line, paper } = makeFigures(d);
  const { twoSides, threeSides, codeWithNotes } = makeLayouts(d); // 구간 6과 같은 모양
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
    // 2026-12-23 사용자 결정(시안 B): 시스템 프롬프트도 글을 보낼 때마다 함께 가므로 "처음에 한 번"을 "설정은 한 번 / 전송은 매번"으로.
    const bubble = (cx, y, c, fill) => s.addShape("wedgeRoundRectCallout", { x: cx - 0.58, y: y + 0.1, w: 1.16, h: 0.76, fill: { color: fill }, line: { color: c, width: 3 } });
    twoSides(s, [
      {
        tone: TINT.violet, color: COLOR.api, big: ["설정은 한 번", "전송은 매번"], name: [{ text: "시스템 프롬프트" }], what: "“너는 야옹이야. 고양이처럼 말해야해.”", until: "화면에 보이지 않습니다",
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
  }

  // ═════════ 7-04 시스템 프롬프트 3요소 ═════════
  {
    const s = d.slide("7-04", "CONTENT", SEC);
    d.header(s, { kicker: "개념 해부 · 시스템 프롬프트 3요소", title: "좋은 시스템 프롬프트의 3요소" });
    // 2026-12-21 사용자 결정: 흰 카드 세 장을 7-01과 같은 큰 글자 상자 세 장으로.
    threeSides(s, [
      { big: "역할", tone: TINT.blue, color: COLOR.laptop, name: "챗봇이 누구인지", lines: ["“너는 초등학생에게", "과학을 알려 주는", "로봇 선생님이야.”"] },
      { big: "말투", tone: TINT.violet, color: COLOR.api, name: "어떻게 말할지", lines: ["“문장 끝마다", "‘삐빅’을 붙여.”"] },
      { big: "규칙", tone: TINT.orange, color: COLOR.key, name: "지킬 것과 피할 것", lines: ["“답은 세 문장 이내로", "짧게 해.”"] },
    ]);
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
  }
};
