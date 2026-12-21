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
    s.addNotes(
      "[1-01 환경 설정 1단계] 설치 단계 번호는 README ‘개발 환경 설정’의 1~5단계와 같다. 설치 과정은 한 가지로만 안내한다(2026-12-15 사용자 결정): 1. VS Code 설치 → 2. Git 설치(git-scm.com) → 3. VS Code에서 원본 저장소 복제.\n" +
        "말로(2026-12-19 화면에서 뺀 단계 설명): ① 위 주소에서 [Download for Windows]로 설치 파일을 받아 기본 선택 사항 그대로 끝까지 설치한다. 관리자 권한은 필요 없다. ② 처음 켜면 오른쪽 아래 한국어 언어 팩 알림을 눌러 설치하고 재시작한다. 알림이 안 뜨면 Ctrl + Shift + P → Configure Display Language → 한국어(ko).\n" +
        "말로(안내): 영어 메뉴 그대로 따라와도 기능은 똑같다(File → Open Folder, Terminal → New Terminal).\n" +
        "화면 캡처: assets/captures/1-01.png. code.visualstudio.com 첫 화면(윈도우 브라우저로 보이게 찍음, 2026-12-19). 위쪽 행사 홍보 띠는 찍을 때 닫았다.\n" +
        "녹화 영상 R3의 VS Code 설치 자리는 이 장에서 뺐다(2026-12-19). 화면에 R3 자리가 남은 곳은 없다."
    );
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
    s.addNotes(
      "[1-02 환경 설정 2단계] Git은 git-scm.com에서 받아 설치한다(2026-12-15 사용자 결정: 설치 과정 일원화).\n" +
        "말로(2026-12-19 화면에서 뺀 단계 설명): ① 위 주소에서 Git for Windows/x64 Setup을 누른다. ② 내려받은 설치 파일을 실행해 기본 선택 사항 그대로 끝까지 설치한다.\n" +
        "말로(필수, 2026-12-19 화면에서 뺀 빨간 상자): 설치가 끝나면 VS Code 창을 완전히 닫았다가(X) 다시 켠다. 왼쪽 [소스 제어(Source Control)]에 [리포지토리 복제(Clone Repository)]가 보이면 준비 끝.\n" +
        "말로: 이미 Git이 설치된 PC는 [소스 제어(Source Control)]에 [리포지토리 복제(Clone Repository)]가 바로 보인다. 이때는 설치를 건너뛰고 다음 장으로 간다. 폴더를 열지 않은 VS Code에서 본다. 이미 다른 폴더를 열어 두었다면 [파일(File)] → [폴더 닫기(Close Folder)]를 먼저 한다.\n" +
        "ARM 노트북이면 x64 대신 Git for Windows/ARM64 Setup을 받는다.\n" +
        "화면 캡처: assets/captures/1-02.png. git-scm.com/install/windows의 Windows 탭(2026-12-19 찍음, 최신 2.56.1). 버전과 날짜는 받을 때마다 다를 수 있다.\n" +
        "윈도우 리허설에서 확인: 관리자 권한 창이 뜨는지, Git 설치에 걸리는 시간. 녹화 R3(Git 설치)도 이때 촬영."
    );
  }

  // ═════════ 1-03 ~ 1-09 프로젝트 복제 (단계마다 한 장) ═════════
  // 2026-12-19 사용자 요청: 옛 1-03(단계 5개 + 녹화 자리 R3)의 단계마다 한 장씩, 1-01·1-02와 같은 짜임(캡처 + 회색 캡션)으로 나눴다.
  // 캡처는 윈도우 VS Code 화면이라 리허설 때 찍는다. 파일이 없으면 자리 표시가 들어간다. 1장 → 5장.
  // 2026-12-21 사용자 요청: 리포지토리 복제 앞에 GitHub 접속(1-03)과 주소 복사(1-04) 두 장을 넣음. 5장 → 7장, 옛 1-03 ~ 1-07은 1-05 ~ 1-09.
  const REPO_URL = "https://github.com/safecorners/streamlit-chatbot";
  const CLONE_URL = REPO_URL + ".git";
  const GITHUB_SHOT = "2026-12-21 로그인하지 않은 GitHub 화면을 윈도우 브라우저로 보이게 찍음. 최근 커밋과 시간은 볼 때마다 다를 수 있음";
  const steps = [
    {
      id: "1-03", n: 1, title: "GitHub 리포지토리 접속",
      subtitle: "`" + REPO_URL + "`",
      caption: REPO_URL,
      shot: GITHUB_SHOT,
      notes:
        "말로: 브라우저에서 위 주소로 들어간다. 채팅방 등에 링크를 올려 두면 주소를 직접 치지 않아도 된다.\n" +
        "말로: GitHub 계정이나 로그인은 필요 없다. 오른쪽 위 [Sign in]·[Sign up]은 누르지 않는다.\n" +
        "말로: 이 페이지가 오늘 받을 프로젝트다. 폴더와 파일 목록이 보이면 제대로 들어온 것이다. 404가 나오면 주소를 잘못 친 것이다.",
    },
    {
      id: "1-04", n: 2, title: "리포지토리 주소 복사",
      subtitle: "초록색 **[Code]** 클릭 → 주소 오른쪽 **복사 단추** 클릭",
      caption: CLONE_URL,
      shot: GITHUB_SHOT + ". 빨간 테두리는 슬라이드에서 그린 도형",
      // 누를 곳: [Code] 단추, 복사 단추. 1-04.png(680×300 자리)에서 잰 값
      marks: [[494 / 680, 133 / 300, 115 / 680, 38 / 300], [443 / 680, 101 / 300, 36 / 680, 31 / 300]],
      notes:
        "말로: 복사 단추를 누르면 체크 표시로 잠깐 바뀐다. 주소가 복사된 것이다. 바로 다음 장에서 VS Code에 붙여 넣는다.\n" +
        "말로: 위쪽 탭의 Code가 아니라 파일 목록 위의 초록색 [Code] 단추다. [HTTPS]가 골라져 있는지 본다.\n" +
        "말로: 아래의 [Download ZIP]은 누르지 않는다. 설치는 복제 한 가지로만 한다.",
    },
    {
      id: "1-05", n: 3, title: "리포지토리 복제",
      subtitle: "왼쪽 **[소스 제어]** → **[리포지토리 복제(Clone Repository)]**를 누르고, 위쪽 입력창에 복사한 주소를 붙여 넣고 Enter",
      caption: CLONE_URL,
      ph: ["[소스 제어] 화면의 [리포지토리 복제] 단추와", "위쪽 입력창에 주소를 넣은 모습"],
      notes:
        "말로: 원본 저장소를 그대로 복제한다. 포크는 하지 않는다.\n" +
        "말로: 앞 장(1-04)에서 복사한 주소(" + CLONE_URL + ")를 Ctrl + V로 붙여 넣는다.\n" +
        "[리포지토리 복제]가 안 보이면 Git 설치 뒤 VS Code를 다시 켜지 않은 것이다(1-02).",
    },
    {
      id: "1-06", n: 4, title: "저장할 폴더 고르기",
      subtitle: "`C:\\projects` 폴더를 만들어 고르고 **[리포지토리 대상으로 선택(Select as Repository Destination)]** 클릭",
      caption: "C:\\projects  →  C:\\projects\\streamlit-chatbot",
      ph: ["위치를 고르는 창에서 C:\\에 projects 폴더를 만들어 고른 모습", "[리포지토리 대상으로 선택] 단추"],
      notes:
        "말로: C:\\projects에 복제하면 그 안에 streamlit-chatbot 폴더가 생긴다.\n" +
        "말로: C:\\Users\\내이름 대신 C:\\projects에 두는 까닭 = 사용자 이름이 한글이거나 공백이 있으면 경로를 제대로 읽지 못하는 도구가 있음. 바탕화면·문서 폴더는 OneDrive가 가상환경 파일 수천 개를 동기화하느라 느려지거나 파일이 잠겨 설치가 실패할 수 있음.\n" +
        "말로: 위치를 고르는 창에서 C:\\로 간 뒤 projects 폴더를 새로 만들어 고른다. 영어 화면의 단추 이름은 Select as Repository Destination.",
    },
    {
      // 2026-12-21 사용자 요청: 맥 VS Code 1.151에서 신뢰 창이 뜨지 않아 신뢰 화면(캡처·캡션)을 빼고 노트로 옮김. 제목 "열고 신뢰하기" → "리포지토리 열기".
      id: "1-07", n: 5, title: "리포지토리 열기",
      subtitle: "**[열기(Open)]** 클릭 → 신뢰를 묻는 창이 뜨면 **신뢰한다(Yes, I trust the authors)** 선택", // 2026-12-21 사용자 요청: 허용 안내를 부제에 다시 넣음
      caption: "리포지토리를 여시겠습니까?  →  열기",
      ph: ["복제가 끝나고 뜨는", "[열기]를 묻는 창"],
      notes:
        "말로: 신뢰를 묻는 창은 안 뜰 수도 있다. 안 뜨면 그대로 다음으로 넘어간다. 위쪽에 제한 모드 띠가 보이면 신뢰로 바꾼다.\n" +
        "확인 필요(윈도우 리허설): 신뢰 창이 뜨는지. 2026-12-21 맥 VS Code 1.151에서는 세 번 복제·열기 모두 신뢰 창 없이 신뢰된 상태로 열렸다(security.workspace.trust.startupPrompt 기본값 never, always로 바꿔도 안 뜸).\n" +
        "맥에서는 [열기]를 묻는 것이 오른쪽 아래 알림이 아니라 화면 가운데 창(열기 / 새 창에서 열기 / 취소)으로 떴다. 윈도우에서 어느 쪽인지 리허설 때 확인.\n" +
        "[열기]를 묻는 알림을 놓쳤으면 [파일(File)] → [폴더 열기(Open Folder)]로 C:\\projects\\streamlit-chatbot을 연다.",
    },
    {
      id: "1-08", n: 6, title: "권장 확장 설치",
      subtitle: "오른쪽 아래 권장 확장 알림이 뜨면 **설치(Install)** 클릭",
      caption: "Python 확장 · 한국어 언어 팩",
      ph: ["오른쪽 아래 권장 확장 설치 알림", "(Python 확장 · 한국어 언어 팩)"],
      notes: "말로: 권장 확장은 Python 확장과 한국어 언어 팩이다(2026-12-21 언어 팩 추가). 첫 실행 때 언어 팩 알림을 놓친 사람도 여기서 설치되고, 처음 설치했으면 다시 시작한다. 알림을 놓쳤으면 왼쪽 [확장(Extensions)]에서 Python을 찾아 설치한다.",
    },
    {
      id: "1-09", n: 7, title: "터미널 열기", // 2026-12-19 사용자 요청: 체크포인트 배지 뺌(복제 장 모두)
      subtitle: "`Ctrl + ¬` 또는 **[터미널(Terminal)]** → **[새 터미널(New Terminal)]**",
      caption: "C:\\projects\\streamlit-chatbot>",
      ph: ["아래쪽에 터미널이 열리고", "왼쪽 탐색기에 README.md와 pyproject.toml이 보이는 모습"],
      notes:
        "전원 확인: 왼쪽 탐색기(Explorer)에 README.md와 pyproject.toml이 바로 보이는지 전원 확인(옛 1-03 초록 상자, 2026-12-19 말로 옮김).\n" +
        "말로: 터미널의 경로가 C:\\projects\\streamlit-chatbot인지 본다. 다음 구간(2-01)에서 이 터미널에 uv를 설치한다.",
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
    s.addNotes(
      `[${st.id} 환경 설정 3단계: 프로젝트 복제 ${st.n}/7] (단계마다 한 장)\n` +
        st.notes + "\n" +
        `화면 캡처: assets/captures/${st.id}.png (${st.shot || "2026-12-21 맥 VS Code 1.151, 새 프로필·기본 흰색 테마 Light 2026·한국어 화면에서 찍어 필요한 부분만 잘라 넣음. 윈도우 리허설 때 바꿀 수 있음"}). 파일이 없으면 자리 표시가 들어간다.`
    );
  });
};
