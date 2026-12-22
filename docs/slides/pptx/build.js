"use strict";
/**
 * 강의 슬라이드 전체 → ../deck/streamlit-chatbot.pptx
 * 내용 기준: ../강의안_기획안.md · 모양 기준: ../DESIGN.md · 공통 도구: ./lib.js · 슬라이드: ./sections/*.js
 *
 *   node build.js
 *
 * 2026-12-15 사용자 결정: 차시별 덱 3개를 내용별 구간 8개와 부록 2개로 묶어 덱 하나로 합쳤다. 슬라이드 내용은 그대로다.
 *   슬라이드 번호는 "구간-순서"(예: 6-01)다. 옛 번호(S2-35)와의 대응표는 기획안 6절에 있다.
 *   그 전 변경 이력은 git에 있는 build_lesson1~3.js 머리말(커밋 c99d6df)에 있다.
 *   40분마다 끊기는 곳은 구간 3과 4 사이(1차시 → 2차시), 구간 6과 7 사이(2차시 → 3차시)다.
 *
 * 도해는 만들지 않고 자리 표시(점선 상자)만 둔다.
 * 코드 줄 번호는 2026-12-06 기준 examples/ 파일과 같다. 예제를 고치면 같이 고친다.
 * 실행 명령 상자는 화면 맨 아래에 두고 이름표는 "Streamlit 실행"으로 한다(2026-12-10 사용자 요청, 설치 명령은 제외).
 *
 * 한 장의 정보량 기준 (2026-12-06 리뷰):
 *   제목 아래 덩어리는 많아야 3개(주 내용 하나 + 보조 하나).
 *   하단 핵심·포인트 띠는 쓰지 않는다. 띠 문장은 노트 맨 앞 "핵심(말로, 화면에는 없음): …"으로 옮기고, 빈자리는 내용을 키워 채운다.
 *   수강생이 입력하거나 찾아야 하는 것(명령·경로·줄 번호)은 슬라이드에 남긴다.
 *   강사가 말로 하는 설명, 노란 줄·도해와 겹치는 설명은 발표자 노트로 옮긴다.
 */
const path = require("path");
const { createDeck } = require("./lib");

const OUT = path.join(__dirname, "..", "deck", "streamlit-chatbot.pptx");

const ROADMAP = "(말로, 2026-12-10 사용자 요청으로 S1 자리 표시를 지워 화면에는 없음)";

// title: PowerPoint 구간 이름이자 구간 파일 이름(끝의 괄호는 파일 이름에서 빠짐). notes: 오프너 노트에 덧붙일 말.
const SECTIONS = [
  { file: "00_cover", title: "0 표지와 전체 로드맵", opener: false },
  {
    file: "01_setup",
    title: "1 개발 환경 설정 (구간 2와 합쳐 25분)",
    // 2026-12-23 사용자 요청: 120분 보수교육에서 환경 설정을 줄여 진행하는 까닭을 말로 넣음.
    notes:
      "1차시 시작(구간 1~3, 40분).\n" +
      "말로(120분 보수교육 안내):\n" +
      "이 교안은 원래 학생 대상 다차시 수업용으로 만들었습니다. 실제 학생 수업에서는 지금 보시는 것처럼 개발 환경 구축부터 차근차근 진행했습니다.\n" +
      "오늘은 120분 보수교육이라, 핵심을 빠르게 체험해 보실 수 있도록 압축해서 준비했습니다. 프로젝트는 ZIP 파일로 받고, 설정은 미리 만들어 둔 config.toml로, API 키는 임시 유료 키로 대신합니다.\n" +
      "학생 수업에 적용하실 때는 환경 구축에도 시간을 따로 두고, 차시를 넉넉히 나누시길 권합니다.",
  },
  { file: "02_uv_run", title: "2 uv 명령어와 Streamlit 실행 (구간 1과 합쳐 25분)" },
  { file: "03_streamlit_basics", title: "3 Streamlit 기본 개념 (15분)", notes: "이 구간이 끝나면 1차시가 끝난다." },
  {
    file: "04_echobot",
    title: "4 에코봇 (10분)",
    notes:
      "2차시 시작(구간 4~6, 40분): Gemini API 연동 챗봇 제작.\n" +
      "2차시 표지(옛 S2-01)에 있던 말: 따라 말하는 에코봇에서 대화를 이어 가는 제미나이 챗봇까지.\n" +
      `제작 로드맵${ROADMAP}: [1 개발 환경: 준비하기] → [2 Streamlit 소개] → [3 에코봇: 채팅 화면] → [4 제미나이 챗봇: 두뇌 달기] → [5 페르소나: 성격 입히기] → [6 감정 챗봇: 도구로 행동하기]의 단계별 진행 구조와 현재 위치 표시(현재: 3 에코봇 → 4 제미나이 챗봇).`,
  },
  {
    file: "05_api_key",
    title: "5 API 개념과 키 설정 (5분)",
    // 2026-12-23 사용자 요청: 만 18세 약관·지어낸 감정 안내 한 줄, 키가 든 .env 파일을 그대로 나눠 주는 방식.
    notes:
      "안내(말로): Gemini API는 약관상 만 18세 이상만 쓸 수 있고 18세 미만이 쓸 앱에도 넣을 수 없습니다. 챗봇에는 실제 내 감정이나 개인정보 대신 지어낸 감정을 적어 주세요.\n" +
      "키 설정(말로): 오늘은 키가 들어 있는 .env 파일을 그대로 나눠 드립니다. 받은 파일을 프로젝트 맨 위, README.md 옆에 넣으면 끝입니다. 5-05 ~ 5-07은 .env를 직접 만드는 방법이라 화면으로만 봅니다.\n" +
      "키를 직접 발급하는 방법은 부록 A에 있다(말로 짚기).",
  },
  { file: "06_chatbot", title: "6 제미나이 챗봇 (25분)", notes: "25분 = 해설 20분 + 정리 5분. 이 구간이 끝나면 2차시가 끝난다." },
  {
    file: "07_persona",
    title: "7 페르소나로 익히는 시스템 프롬프트 (15분)",
    notes:
      "3차시 시작(구간 7~8, 40분): 페르소나와 도구를 활용한 AI 에이전트.\n" +
      "3차시 표지(옛 S3-01)에 있던 말: 말투를 입히고, 화면을 바꾸는 손발을 달아 줍니다.\n" +
      "차시 대표 메시지(말로): 시스템 프롬프트가 ‘역할과 말투’를 정한다면, 함수 호출은 챗봇에게 ‘손발’을 달아 줍니다.\n" +
      `제작 로드맵${ROADMAP}: [1 개발 환경] → [2 Streamlit 소개] → [3 에코봇] → [4 제미나이 챗봇] → 이번 차시 [5 페르소나] → [6 감정 챗봇: 도구로 행동하기].`,
  },
  { file: "08_function_tools", title: "8 Function tools (25분)", notes: "25분 = 함수 호출 20분 + 정리 및 다음 단계 5분. 이 장은 30초.\n다음 장으로 이어 주는 말: 제미나이에게 색 바꾸기를 맡기기 전에, 우리가 버튼으로 색을 바꾸는 앱부터 만져 보겠습니다." },
  { file: "A_api_issue", title: "부록 A 제미나이 API 발급 (수업 뒤 참고용)" },
  { file: "B_setup_errors", title: "부록 B 설치 오류 표 (오류가 났을 때)" },
];

const d = createDeck({ title: "AI × Streamlit: 파이썬으로 완성하는 나만의 챗봇 프로젝트", subject: "3차시 AI × Streamlit: 파이썬으로 완성하는 나만의 챗봇 프로젝트" });
SECTIONS.forEach(({ title }) => d.pres.addSection({ title }));

SECTIONS.forEach((sec, i) => {
  if (sec.opener !== false) {
    const [, num, name, time] = sec.title.match(/^(\d|부록 [A-Z])\s+(.*?)\s*\(([^()]+)\)$/);
    const base = `[구간 ${num} 오프너] ${name} (${time})`;
    d.opener(sec.title, i, { notes: sec.notes ? `${base}\n${sec.notes}` : base });
  }
  require(`./sections/${sec.file}`)(d, sec.title);
});

d.save(OUT).then((warnings) => {
  console.log(`저장: ${OUT}`);
  if (warnings.length) {
    console.log(`\n어림 계산 경고 ${warnings.length}건:`);
    warnings.forEach((w) => console.log("  " + w));
  }
}).catch((e) => { console.error(e); process.exit(1); });
