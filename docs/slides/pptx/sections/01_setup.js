"use strict";
/** 1 개발 환경 설정 (1-01 ~ 1-09) */
const { makeSiteShot } = require("./shot");

module.exports = (d, SEC) => {
  const siteShot = makeSiteShot(d);

  // ═════════ 1-01 VS Code 설치 ═════════
  // 2026-12-19 사용자 요청: 제목 "VS Code 설치", 부제는 다운로드 링크. 다운로드 주소 상자·단계 설명·녹화 자리(R3)를 빼고
  // VS Code 사이트 화면 캡처와 회색 캡션(사이트 주소)을 넣었다. 뺀 내용은 노트(말로)로 옮겼다.
  {
    const s = d.slide("1-01", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 1단계: VS Code 설치",
      title: "VS Code 설치",
      subtitle: "`https://code.visualstudio.com/`",
    });
    siteShot(s, "1-01.png", "https://code.visualstudio.com/");
  }

  // ═════════ 1-02 Git 설치 ═════════
  // 2026-12-15 사용자 결정: 설치 과정 일원화. Git은 git-scm.com 한 곳에서만 받는다(옛 '경로 2 · VS Code'와 ZIP 대안은 뺌).
  // 2026-12-19 사용자 요청: 1-01과 같은 짜임으로. 제목 "Git 설치", 부제는 다운로드 링크, 사이트 화면 캡처 + 회색 캡션.
  // 다운로드 주소 상자·단계 설명·필수 상자(VS Code 다시 켜기)는 노트(말로)로 옮겼다.
  {
    const s = d.slide("1-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 2단계: Git 설치",
      title: "Git 설치",
      subtitle: "`https://git-scm.com/install/windows`",
    });
    siteShot(s, "1-02.png", "https://git-scm.com/install/windows");
  }

  // ═════════ 1-03 ~ 1-09 프로젝트 복제 (단계마다 한 장) ═════════
  // 2026-12-19 사용자 요청: 옛 1-03(단계 5개 + 녹화 자리 R3)의 단계마다 한 장씩, 1-01·1-02와 같은 짜임(캡처 + 회색 캡션)으로 나눴다.
  // 1-05 ~ 1-09 캡처는 윈도우 VS Code 화면이다(2026-12-23 리허설 영상에서 뽑음). 파일이 없으면 자리 표시가 들어간다. 1장 → 5장.
  // 2026-12-21 사용자 요청: 리포지토리 복제 앞에 GitHub 접속(1-03)과 주소 복사(1-04) 두 장을 넣음. 5장 → 7장, 옛 1-03 ~ 1-07은 1-05 ~ 1-09.
  const REPO_URL = "https://github.com/safecorners/streamlit-chatbot";
  const CLONE_URL = REPO_URL + ".git";
  const steps = [
    {
      id: "1-03", n: 1, title: "GitHub 리포지토리 접속",
      subtitle: "`" + REPO_URL + "`",
      caption: REPO_URL,
    },
    {
      id: "1-04", n: 2, title: "리포지토리 주소 복사",
      subtitle: "초록색 **[Code]** 클릭 → 주소 오른쪽 **복사 단추** 클릭",
      caption: CLONE_URL,
      // 누를 곳: [Code] 단추, 복사 단추. 1-04.png(680×300 자리)에서 잰 값
      marks: [[494 / 680, 133 / 300, 115 / 680, 38 / 300], [443 / 680, 101 / 300, 36 / 680, 31 / 300]],
    },
    {
      id: "1-05", n: 3, title: "리포지토리 복제",
      subtitle: "왼쪽 **[소스 제어]** → **[리포지토리 복제(Clone Repository)]**를 누르고, 위쪽 입력창에 복사한 주소를 붙여 넣고 Enter",
      caption: CLONE_URL,
      ph: ["[소스 제어] 화면의 [리포지토리 복제] 단추와", "위쪽 입력창에 주소를 넣은 모습"],
    },
    {
      id: "1-06", n: 4, title: "저장할 폴더 고르기",
      subtitle: "`C:\\projects` 폴더를 만들어 고르고 **[리포지토리 대상으로 선택(Select as Repository Destination)]** 클릭",
      caption: "C:\\projects  →  C:\\projects\\streamlit-chatbot",
      ph: ["위치를 고르는 창에서 C:\\에 projects 폴더를 만들어 고른 모습", "[리포지토리 대상으로 선택] 단추"],
    },
    {
      // 2026-12-21 사용자 요청: 맥 VS Code 1.151에서 신뢰 창이 뜨지 않아 신뢰 화면(캡처·캡션)을 빼고 노트로 옮김. 제목 "열고 신뢰하기" → "리포지토리 열기".
      id: "1-07", n: 5, title: "리포지토리 열기",
      subtitle: "**[열기(Open)]** 클릭 → 신뢰를 묻는 창이 뜨면 **신뢰한다(Yes, I trust the authors)** 선택", // 2026-12-21 사용자 요청: 허용 안내를 부제에 다시 넣음
      caption: "리포지토리를 여시겠습니까?  →  열기",
      ph: ["복제가 끝나고 뜨는", "[열기]를 묻는 창"],
    },
    {
      id: "1-08", n: 6, title: "권장 확장 설치",
      subtitle: "오른쪽 아래 권장 확장 알림이 뜨면 **설치(Install)** 클릭",
      caption: "Python 확장 · 한국어 언어 팩",
      ph: ["오른쪽 아래 권장 확장 설치 알림", "(Python 확장 · 한국어 언어 팩)"],
    },
    {
      id: "1-09", n: 7, title: "터미널 열기", // 2026-12-19 사용자 요청: 체크포인트 배지 뺌(복제 장 모두)
      subtitle: "`Ctrl + ¬` 또는 **[터미널(Terminal)]** → **[새 터미널(New Terminal)]**",
      caption: "C:\\projects\\streamlit-chatbot>",
      ph: ["아래쪽에 터미널이 열리고", "왼쪽 탐색기에 README.md와 pyproject.toml이 보이는 모습"],
    },
  ];
  steps.forEach((st) => {
    const s = d.slide(st.id, "CONTENT", SEC);
    d.header(s, {
      kicker: `환경 설정 · 3단계: 프로젝트 복제 (${st.n}/7)`,
      title: st.title,
      subtitle: st.subtitle,
      ...(st.checkpoint ? { checkpoint: st.checkpoint } : {}),
    });
    siteShot(s, `${st.id}.png`, st.caption, st.ph, st.marks);
  });
};
