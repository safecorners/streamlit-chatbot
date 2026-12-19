"use strict";
/** 0 표지와 전체 로드맵 (0-01 ~ 0-02) */
const { T, B } = require("./area");

const MEDIA = "docs/slides/deck/assets/media/lesson1";

module.exports = (d, SEC) => {
  const { M, PANEL, COVER } = d;

  // ═════════ 0-01 표지 ═════════
  // 2026-12-17 다시 디자인: 챗봇이 고른 팔레트 색(코랄 #FF7F50)이 표지 전체로 번진 모습.
  // 화면 그림은 motion/tools/capture_cover.py 로 찍는다. 차시·시간 배지와 '시작 전 확인'은 노트로 옮겼다.
  {
    const s = d.slide("0-01", "COVER", SEC);
    s.addText(
      [
        { text: "Streamlit", options: { lineSpacing: 76, breakLine: true } },
        { text: "Chatbot", options: { lineSpacing: 76, breakLine: true } },
        { text: "파이썬으로 완성하는", options: { fontSize: 30, charSpacing: -0.7, lineSpacing: 40, paraSpaceBefore: 18, breakLine: true } },
        { text: "나만의 챗봇 프로젝트", options: { fontSize: 30, charSpacing: -0.7, lineSpacing: 40 } },
      ],
      { placeholder: "title" }
    );
    s.addText("화면 한 줄부터 내 감정을 알아주는 AI 에이전트까지", { placeholder: "subtitle" });
    s.addImage({ ...d.asset("cover-app.png"), x: COVER.appX, y: PANEL.y + PANEL.h - COVER.appH, w: COVER.appW, h: COVER.appH });
    s.addNotes(
      "[0-01 표지] 시작 전 확인(말로, 화면에는 없음): 윈도우 노트북 전원 연결, 와이파이 접속.\n" +
        "말로: 3차시 과정, 차시별 40분.\n" +
        "말로: 오른쪽은 오늘 완성할 챗봇이다. “내일 여행 가서 설레!”라고 하니 챗봇이 코랄색을 골라 팔레트를 바꿨다. 표지 바탕도 그 색이다."
    );
  }

  // ═════════ 0-02 전체 로드맵 ═════════
  {
    const s = d.slide("0-02", "CONTENT", SEC);
    d.header(s, { kicker: "전체 로드맵", title: "프로젝트 로드맵" });
    // 2026-12-19 사용자 요청: 제목을 "프로젝트 로드맵"으로, 로드맵을 개발 환경부터 시작하는 6단계로 바꿈(예제 번호 01~05는 칸에서 뺌).
    // 2026-12-19 사용자 요청: 로드맵(S1)만 남김. 완성 챗봇 데모(R1)·미리보기 배지·설명·핵심 문구는 노트(말로)로 옮겼다.
    d.placeholder(s, {
      kind: "static", id: "S1", x: M.L, y: T, w: M.W, h: B - T,
      title: "6단계 프로젝트 로드맵",
      desc: ["[1 개발 환경: 준비하기] → [2 Streamlit 소개] → [3 에코봇: 채팅 화면]", "→ [4 제미나이 챗봇: 두뇌 달기] → [5 페르소나: 성격 입히기] → [6 감정 챗봇: 도구로 행동하기]"],
      note: "현재 위치 표시: 1 개발 환경",
    });
    s.addNotes(
      "[0-02 전체 로드맵] 핵심(말로, 화면에는 없음): 파이썬 함수가 화면이 되고, 기억이 대화가 되고, 도구가 행동이 됩니다.\n" +
        "최종 완성작 미리보기(말로, 2026-12-19 사용자 요청으로 화면에서 뺌): 기분을 말하면 왼쪽 사이드바 팔레트 색이 바뀌는 ‘내 감정을 알아주는 챗봇’. 데모 영상 R1은 필요하면 따로 띄운다.\n" +
        "옛 제목(2026-12-19 사용자 요청으로 바꿈): 오늘 우리가 순서대로 만들 4가지.\n" +
        "자리 표시 S1(정적 도해): 6단계 프로젝트 로드맵. 덱 구간과의 짝: 1 개발 환경 = 구간 1·2, 2 Streamlit 소개 = 구간 3(예제 01 카운터 포함), 3 에코봇 = 구간 4, 4 제미나이 챗봇 = 구간 5·6, 5 페르소나 = 구간 7, 6 감정 챗봇 = 구간 8. 2~6단계는 예제 01~05와 같은 순서. 2단계 이름은 2026-12-19 사용자 요청으로 '카운터: 기억하기'에서 'Streamlit 소개'로 바꿈. 단계별 진행 구조와 현재 위치 표시(현재: 1 개발 환경). 지금 만드는 코드가 최종 결과물의 어느 부품인지 위치 감각을 준다.\n" +
        `녹화 R1(화면에는 없음): 완성 챗봇 데모. 이미 있는 파일 ${MEDIA}/r1-demo.mp4`
    );
  }
};
