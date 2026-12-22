"use strict";
/**
 * 차시별 학습 목표 장(2026-12-23 사용자 결정: 시안 3개 중 A '번호 세 줄').
 * 차시가 시작하는 구간(1 · 4 · 7)의 오프너 바로 앞에 한 장씩 둔다. build.js가 SECTIONS의 lesson 값으로 부른다.
 * 오프너처럼 슬라이드 번호는 없고, 노트는 notes.js의 "n차시 학습 목표"에 있다. 목표마다 다루는 장은 기획안 3절에 적었다.
 * 화면에 차시를 쓰지 않는 원칙(2026-12-16)의 예외다.
 */
const { T0, B } = require("./area");

const LESSONS = {
  1: {
    title: "파이썬 Streamlit 웹 앱 기초",
    goals: [
      "`uv`로 프로젝트 실행 환경을 구성하고, 첫 Streamlit 웹 앱을 브라우저에서 ==실행할 수 있다.==",
      "버튼을 눌러도 일반 변수가 `1`에서 멈추는 까닭을 ‘스크립트 전체 다시 실행’ 원리로 ==설명할 수 있다.==",
      "`st.session_state`를 적용해 다시 실행한 뒤에도 숫자가 누적되는 버튼 카운터를 직접 ==작성할 수 있다.==",
    ],
  },
  2: {
    title: "Gemini API 연동 챗봇 제작",
    goals: [
      "채팅 컴포넌트와 `st.session_state`를 활용해 이전 대화가 유지되는 에코봇을 직접 ==작성할 수 있다.==",
      "`.env` 환경 변수로 API 키를 안전하게 설정하고, Gemini API 연동 챗봇을 ==실행할 수 있다.==",
      "싱글턴과 멀티턴의 메시지 전송 방식을 비교해 `chat_session`이 대화를 이어 가는 원리를 ==설명할 수 있다.==",
    ],
  },
  3: {
    title: "페르소나와 도구를 활용한 AI 에이전트",
    goals: [
      "역할·말투·규칙을 담은 시스템 프롬프트(`system_instruction`)를 수정해 챗봇의 캐릭터와 응답 방식을 ==바꿀 수 있다.==",
      "도구 설명서 3요소(이름·타입 힌트·독스트링)와 `tools` 연결을 바탕으로 모델의 판단과 앱의 실행을 구분해 ==설명할 수 있다.==",
      "감정 챗봇을 실행해 도구를 호출한 답과 호출하지 않은 답을 호출 과정 상자(`st.status`)로 구별하고 ==검증할 수 있다.==",
    ],
  },
};

module.exports = (d, SEC, lesson) => {
  const { M, HEX, R } = d;
  const { title, goals } = LESSONS[lesson];
  const s = d.slide(`${lesson}차시 학습 목표`, "CONTENT", SEC);
  d.header(s, { kicker: `${lesson}차시 · 학습 목표`, title });
  const gap = 0.2, h = (B - T0 - gap * 2) / 3, chip = 0.72;
  goals.forEach((goal, i) => {
    const y = T0 + i * (h + gap), at = { x: M.L + 0.4, y: y + (h - chip) / 2, w: chip, h: chip };
    d.box(s, { x: M.L, y, w: M.W, h, fill: HEX.surface, line: null, radius: R.lg });
    d.box(s, { ...at, fill: HEX.crimson, line: null, radius: R.lg });
    d.txt(s, String(i + 1), { ...at, size: 26, bold: true, color: HEX.canvas, valign: "middle", align: "center", lh: 1.2, wrap: false });
    d.txt(s, goal, { x: M.L + 1.5, y, w: M.W - 2.0, h, size: 23, valign: "middle", lh: 1.5, codeBg: HEX.canvas });
  });
};
