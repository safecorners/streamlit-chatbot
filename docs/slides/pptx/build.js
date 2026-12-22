"use strict";
/**
 * 강의 슬라이드 전체 → ../deck/streamlit-chatbot.pptx
 * 내용 기준: ../강의안_기획안.md · 모양 기준: ../DESIGN.md · 공통 도구: ./lib.js · 슬라이드: ./sections/*.js · 발표자 노트: ./notes.js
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
 *   하단 핵심·포인트 띠는 쓰지 않는다. 띠 문장은 노트의 멘트로 옮기고, 빈자리는 내용을 키워 채운다.
 *   수강생이 입력하거나 찾아야 하는 것(명령·경로·줄 번호)은 슬라이드에 남긴다.
 *   강사가 말로 하는 설명, 노란 줄·도해와 겹치는 설명은 발표자 노트(notes.js)로 옮긴다.
 */
const { execFileSync } = require("child_process");
const path = require("path");
const { createDeck } = require("./lib");
const { noteText } = require("./notes");
const addGoals = require("./sections/goals");

const OUT = path.join(__dirname, "..", "deck", "streamlit-chatbot.pptx");

// lesson: 차시가 시작하는 구간. 오프너 앞에 그 차시의 학습 목표 장을 둔다(sections/goals.js, 2026-12-23).
// title: PowerPoint 구간 이름이자 구간 파일 이름(끝의 괄호는 파일 이름에서 빠짐). 오프너 노트는 notes.js의 "구간 n 오프너".
const SECTIONS = [
  { file: "00_cover", title: "0 표지와 전체 로드맵", opener: false },
  { file: "01_setup", title: "1 개발 환경 설정 (구간 2와 합쳐 25분)", lesson: 1 },
  { file: "02_uv_run", title: "2 uv 명령어와 Streamlit 실행 (구간 1과 합쳐 25분)" },
  { file: "03_streamlit_basics", title: "3 Streamlit 기본 개념 (15분)" },
  { file: "04_echobot", title: "4 에코봇 (10분)", lesson: 2 },
  { file: "05_api_key", title: "5 API 개념과 키 설정 (5분)" },
  { file: "06_chatbot", title: "6 제미나이 챗봇 (25분)" },
  { file: "07_persona", title: "7 페르소나로 익히는 시스템 프롬프트 (15분)", lesson: 3 },
  { file: "08_function_tools", title: "8 Function tools (25분)" },
  { file: "A_api_issue", title: "부록 A 제미나이 API 발급 (수업 뒤 참고용)" },
  { file: "B_setup_errors", title: "부록 B 설치 오류 표 (오류가 났을 때)" },
];

const d = createDeck({ title: "AI × Streamlit: 파이썬으로 완성하는 나만의 챗봇 프로젝트", subject: "3차시 AI × Streamlit: 파이썬으로 완성하는 나만의 챗봇 프로젝트", noteText });
SECTIONS.forEach(({ title }) => d.pres.addSection({ title }));

SECTIONS.forEach((sec, i) => {
  if (sec.lesson) addGoals(d, sec.title, sec.lesson);
  if (sec.opener !== false) d.opener(sec.title, i);
  require(`./sections/${sec.file}`)(d, sec.title);
});

d.save(OUT).then((warnings) => {
  console.log(`저장: ${OUT}`);
  // 차시별 pptx와 발표자 노트 HTML도 만든다(build_lessons.py). 슬라이드를 그림으로 그리느라 몇 초 더 걸린다.
  try {
    process.stdout.write(execFileSync("python3", [path.join(__dirname, "build_lessons.py"), OUT], { encoding: "utf8" }));
  } catch (e) {
    warnings.push(`차시별 파일을 만들지 못함: ${String(e.stderr || e.message).trim().split("\n").pop()}`);
  }
  if (warnings.length) {
    console.log(`\n어림 계산 경고 ${warnings.length}건:`);
    warnings.forEach((w) => console.log("  " + w));
  }
}).catch((e) => { console.error(e); process.exit(1); });
