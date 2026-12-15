# 스트림릿 챗봇 만들기

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=flat-square&logo=streamlit&logoColor=white)
![Gemini API](https://img.shields.io/badge/Gemini_API-8E75B2?style=flat-square&logo=google&logoColor=white)

내 기분을 말하면 어울리는 색을 골라 주는 챗봇을 Streamlit과 제미나이 API로 만듭니다. 화면 하나 띄우는 것부터 시작해 예제를 순서대로 따라가며 완성합니다.

## 만들 것

- [ ] 에코봇 만들기
- [ ] Gemini API 연동하기
- [ ] 나만의 챗봇 만들기
- [ ] 내 감정을 알아주는 챗봇 만들기

## 순서

1. [개발 환경 설정](#개발-환경-설정-how-to-run) 및 [Streamlit 시작하기](#streamlit-시작하기)
2. [카운터 예제 세션 스테이트](#01-카운터-세션-스테이트)
3. [에코봇 예제 메시지 컨테이너 만들기](#02-에코봇-메시지-컨테이너)
4. [제미나이 API 연동하기](#03-챗봇-제미나이-api-연동)
5. [페르소나 만들기](#04-페르소나-시스템-프롬프트)
6. [내 감정을 알아주는 챗봇 만들기](#05-내-감정을-알아주는-챗봇-함수-호출function-calling)

## 예제

`examples/` 폴더에 번호 순서대로 들어 있습니다.

| 번호 | 예제 | 배우는 것 |
|---|---|---|
| 01 | [counter](examples/01_counter/) | 세션 스테이트 |
| 02 | [echobot](examples/02_echobot/) | 채팅 화면 (`st.chat_message`, `st.chat_input`) |
| 03 | [chatbot](examples/03_chatbot/) | 제미나이 API 연동 |
| 04 | [persona](examples/04_persona/) | 시스템 프롬프트로 페르소나 입히기 |
| 05 | [function_tools](examples/05_function_tools/) | 함수 도구로 팔레트 색 바꾸기 |

### 확장 예제 (E)

E는 확장(Expand)입니다. 본 예제에 기능을 더한 예제입니다.

| 번호 | 예제 | 바탕 예제 | 배우는 것 |
|---|---|---|---|
| E1 | [stream](examples/E1_stream/) | 03 | 스트리밍 응답 (`st.write_stream`) |
| E2 | [system_prompt](examples/E2_system_prompt/) | 04 | 시스템 프롬프트를 파일로 분리 |
| E3 | [pixel](examples/E3_pixel/) | 05 | 시리얼 통신으로 네오픽셀 색 바꾸기 (아두이노 필요) |

예제는 [개발 환경 설정](#개발-환경-설정-how-to-run)을 마친 뒤 아래처럼 실행합니다.

```
uv run streamlit run examples/02_echobot/echobot.py
```

## 폴더 구조

```
streamlit-chatbot/
├── app.py              # 첫 Streamlit 앱 (실행 확인용)
├── examples/           # 수업 예제 (번호 순서대로)
│   ├── 01_counter/
│   ├── 02_echobot/
│   ├── 03_chatbot/
│   ├── 04_persona/
│   ├── 05_function_tools/
│   ├── E1_stream/
│   ├── E2_system_prompt/
│   └── E3_pixel/
├── README.md           # 지금 보는 안내 문서
├── pyproject.toml      # 프로젝트 정보와 의존성 목록
├── uv.lock             # 설치할 라이브러리의 정확한 버전
├── .python-version     # 쓸 파이썬 버전 (3.12)
├── requirements.txt    # pip용 백업 목록
├── .vscode/            # VS Code 설정 (가상환경, 추천 확장)
├── .venv/              # uv sync가 만듦 (저장소에는 없음)
├── .env.example        # API 키 설정 견본
├── .env                # 03에서 직접 만듦 (.gitignore에 있어 깃에 안 올라감)
└── .gitignore          # 깃에 올리지 않을 파일 목록 (.env, .venv 등)
```

## 개발 환경 설정 (How to Run)

윈도우 기준입니다. 명령은 모두 VS Code 터미널에 입력합니다. 단계마다 확인까지 끝내고 다음으로 넘어갑니다.

### 1. VS Code 설치

1. [VS Code 내려받기](https://code.visualstudio.com/)에서 윈도우용 설치 파일을 받아 실행합니다. 사용권 계약에 동의한 뒤, 나머지 선택 사항은 그대로 두고 끝까지 진행합니다. 관리자 권한은 필요 없습니다.
2. VS Code는 처음에 영어 화면으로 열립니다. 한국어 언어 팩을 설치하겠느냐는 알림이 나오면 설치하고 다시 시작합니다.
3. 알림이 나오지 않으면 Ctrl + Shift + P를 누르고 `Configure Display Language`를 입력해 한국어를 고릅니다. 다시 시작하라고 하면 다시 시작합니다.

확인: 위쪽 메뉴가 [파일(File)], [편집(Edit)]처럼 한글로 보이면 됩니다.

아래 설명의 메뉴 이름은 한글(영어)로 함께 적었습니다. 영어 화면 그대로 따라가도 됩니다.

### 2. 프로젝트 내려받기

아래 세 방법 중 하나로 받습니다. 잘 모르겠으면 **방법 1**을 씁니다.

| 방법 | 필요한 것 | 이럴 때 고릅니다 |
|---|---|---|
| 1. 원본 저장소 복제 | Git | 기본 방법 |
| 2. 포크 후 복제 | Git, GitHub 계정 | 내가 고친 코드를 내 GitHub에 올리고 싶을 때 |
| 3. ZIP으로 받기 | 없음 | Git을 설치할 수 없을 때 |

어느 방법이든 `C:\projects` 아래에 둡니다.

- 사용자 폴더(`C:\Users\내이름`) 대신 `C:\projects`에 둡니다. 사용자 이름이 한글이거나 공백이 들어 있으면 경로를 제대로 읽지 못하는 도구가 있습니다.
- 바탕화면이나 문서 폴더에는 두지 않습니다. 이 폴더들은 OneDrive와 동기화되는 경우가 많은데, 가상환경(`.venv`)의 파일 수천 개를 동기화하느라 느려지거나 파일이 잠겨 설치가 실패할 수 있습니다.

**방법 1. 원본 저장소 복제**

1. VS Code에서 Ctrl + Shift + P를 누르고 `Git: Clone`을 입력해 고릅니다. 한국어 화면이면 "Git: 복제"로 나옵니다.
2. Git이 설치되어 있지 않으면 Git을 설치하라는 안내가 나옵니다. 안내를 따라 Git을 내려받아 설치하고, 선택 사항은 그대로 둔 채 끝까지 진행합니다. 설치가 끝나면 **VS Code를 완전히 껐다 다시 켜고** 1부터 다시 합니다.
3. 저장소 주소 `https://github.com/safecorners/streamlit-chatbot.git`을 붙여 넣고 Enter를 누릅니다.
4. 저장할 위치를 고르는 창이 열리면 `C:\`로 가서 `projects` 폴더를 만들거나 고르고, [리포지토리 대상으로 선택(Select as Repository Destination)]을 누릅니다. `C:\projects\streamlit-chatbot` 폴더가 생깁니다.
5. 복제가 끝나고 열겠느냐고 물으면 [열기(Open)]를 누릅니다.

저장소 내용이 바뀌면 VS Code 왼쪽 [소스 제어(Source Control)]에서 끌어오기(Pull)를 하면 새 내용을 받습니다.

<details>
<summary>터미널로 받기</summary>

Git이 설치되어 있다면 VS Code 상단 메뉴에서 [터미널(Terminal)] → [새 터미널(New Terminal)]을 눌러 입력해도 됩니다. 받을 폴더를 끝에 적으면 `C:\projects` 폴더가 없어도 함께 만들어집니다.

```powershell
git clone https://github.com/safecorners/streamlit-chatbot.git C:\projects\streamlit-chatbot
```

</details>

**방법 2. 포크 후 복제**

1. GitHub에 로그인하고 [GitHub 저장소](https://github.com/safecorners/streamlit-chatbot) 오른쪽 위의 **Fork**를 누른 뒤 **Create fork**를 누릅니다. 내 계정에 `streamlit-chatbot` 저장소가 생깁니다.
2. 내 저장소 페이지에서 초록색 **Code** 버튼을 누르고 주소를 복사합니다.
3. 방법 1을 그대로 따라 하되, 3에서 원본 주소 대신 복사한 내 저장소 주소를 붙여 넣습니다.

- 원본 저장소 내용이 바뀌면 내 저장소 페이지에서 **Sync fork** → **Update branch**를 누른 뒤, VS Code에서 끌어오기(Pull)를 합니다.
- 고친 코드를 처음 커밋할 때는 이름과 이메일을 한 번 정해야 합니다. 터미널에 `git config --global user.name "내 이름"`과 `git config --global user.email "내 이메일"`을 입력합니다.
- API 키를 넣는 `.env` 파일은 `.gitignore`에 들어 있어서 커밋해도 GitHub에 올라가지 않습니다.

**방법 3. ZIP으로 받기**

1. [GitHub 저장소](https://github.com/safecorners/streamlit-chatbot)에서 초록색 **Code** 버튼을 누르고 **Download ZIP**을 누릅니다.
2. 받은 `streamlit-chatbot-main.zip`을 마우스 오른쪽 버튼으로 누르고 **모두 압축 풀기**를 고릅니다.
3. 압축 풀기 창에서 대상 폴더를 `C:\projects`로 바꾸고 **압축 풀기**를 누릅니다. `C:\projects\streamlit-chatbot-main` 폴더가 생깁니다.

- 대상 폴더를 바꾸지 않고 풀면 `streamlit-chatbot-main` 폴더 안에 같은 이름의 폴더가 하나 더 생깁니다. 이때는 `README.md`와 `pyproject.toml`이 보이는 안쪽 폴더를 엽니다.

**VS Code로 열기**

방법 1·2는 복제가 끝나면 바로 열립니다. 방법 3은 VS Code에서 [파일(File)] → [폴더 열기(Open Folder)]로 내려받은 프로젝트 폴더를 엽니다.

- 폴더를 처음 열면 이 폴더의 작성자를 신뢰하는지 묻습니다. 신뢰한다(Yes, I trust the authors)를 고릅니다. 묻는 창 대신 위쪽에 제한 모드(Restricted Mode) 띠가 보이면 띠에서 폴더를 신뢰하도록 바꿉니다. 신뢰하지 않으면 터미널이 열리지 않거나 Python 확장이 꺼집니다.
- 권장 확장을 설치하겠느냐는 알림이 나오면 설치합니다. Python 확장이 설치됩니다.

단축키 Ctrl + `를 누르거나 상단 메뉴에서 [터미널(Terminal)] → [새 터미널(New Terminal)]을 눌러 터미널을 엽니다. 아래 명령은 모두 이 터미널에 입력합니다.

확인: VS Code 왼쪽 탐색기(Explorer)에 `README.md`와 `pyproject.toml`이 바로 보이면 됩니다.

### 3. 파이썬과 uv 설치

**uv란?**

[uv](https://docs.astral.sh/uv/)는 파이썬 설치와 라이브러리(의존성) 관리를 한 번에 해 주는 도구입니다.

- 이 프로젝트에 맞는 파이썬 버전(`.python-version`의 3.12)을 설치합니다.
- 프로젝트 폴더 안에 가상환경(`.venv`)을 만들고, `uv.lock`에 적힌 버전 그대로 라이브러리를 설치합니다. 그래서 누구의 노트북에서든 같은 환경이 됩니다.
- 실행할 때는 `uv run streamlit run app.py`처럼 명령 앞에 `uv run`을 붙입니다. 가상환경을 따로 켜지 않아도 `.venv`의 파이썬으로 실행합니다.

**uv 설치**

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

설치가 끝나면 **VS Code를 완전히 껐다 다시 켭니다.** 새 터미널만 열면 uv를 찾지 못합니다.

확인: 버전 번호가 나오면 됩니다.

```powershell
uv --version
```

**파이썬 설치**

프로젝트 폴더에서 실행하면 이 프로젝트에 맞는 파이썬 3.12를 설치합니다.

```powershell
uv python install
```

확인: `Installed Python 3.12.x`가 나오면 됩니다.

### 4. 의존성 설치

```powershell
uv sync
```

`.venv` 폴더가 생기고, `uv.lock`에 적힌 버전 그대로 라이브러리가 설치됩니다.

**실행 확인**

```powershell
uv run streamlit run app.py
```

확인: 브라우저에 "안녕하세요." 화면이 뜨고, 버튼을 누르면 풍선이 날아갑니다. 앱을 끌 때는 터미널에서 Ctrl + C를 누릅니다.

앞으로 예제를 실행할 때도 `streamlit run` 앞에 `uv run`을 붙입니다. 다른 예제를 실행할 때는 먼저 Ctrl + C로 지금 앱을 끕니다. 끄지 않고 실행하면 `http://localhost:8502`처럼 주소가 다른 앱이 하나 더 뜹니다.

**VS Code에서 가상환경 확인**

실행에는 영향이 없습니다. `uv run`이 `.venv`의 파이썬으로 실행하기 때문입니다. 편집기에서 코드에 밑줄이 생기지 않고 자동 완성이 되게 하려는 확인입니다.

VS Code가 `.venv`의 파이썬을 자동으로 고릅니다. `app.py`를 열고 오른쪽 아래 상태 표시줄에 `('.venv': venv)`가 보이는지 확인합니다. 이 표시는 파이썬 파일을 열었을 때만 나옵니다. 안 보이면 직접 고릅니다.

1. Ctrl + Shift + P를 누르고 `Python: Select Interpreter`를 입력합니다. 한국어 화면이면 "Python: 인터프리터 선택"으로 나옵니다.
2. 목록에서 `.venv`가 들어간 항목을 고릅니다.

### 자주 나는 오류

| 증상 | 원인 | 해결 |
|---|---|---|
| VS Code 메뉴가 영어로 나옴 | 한국어 언어 팩이 설치되지 않음 | Ctrl + Shift + P → `Configure Display Language` → 한국어 고르기 (영어 화면 그대로 써도 됨) |
| 터미널이 열리지 않거나 창 위쪽에 제한 모드(Restricted Mode) 띠가 보임 | 폴더를 신뢰하지 않음 | 위쪽 띠에서 폴더를 신뢰하도록 바꾸기 |
| `uv`를 찾을 수 없다고 나옴 | VS Code가 uv 설치 전의 설정을 그대로 씀 | VS Code를 완전히 껐다 다시 켜기 |
| uv 설치 명령이 막히거나 다운로드 오류가 남 | 보안 프로그램, 망 차단 | [윈도우 uv 설치 안내](https://pydevtools.com/handbook/how-to/how-to-install-uv-on-windows/)의 "Fix a failed install" 보기 |
| `No pyproject.toml found`가 나옴 | 프로젝트 폴더가 아닌 곳에서 실행함 (압축을 푼 바깥 폴더를 연 경우가 많음) | VS Code에서 [파일(File)] → [폴더 열기(Open Folder)]로 `README.md`와 `pyproject.toml`이 보이는 폴더를 열고 그 터미널에서 실행 |
| `uv sync` 중 인증서(certificate) 오류 | 학교·회사 망의 보안 장비 | `uv sync --system-certs` |
| `streamlit`을 찾을 수 없다고 나옴 | 앞에 `uv run`을 빠뜨림 | `uv run streamlit run app.py`처럼 앞에 `uv run`을 붙여 실행 |
| 첫 실행 때 터미널이 이메일을 물어봄 | Streamlit 첫 실행 안내 | 빈칸 그대로 Enter |
| 브라우저가 자동으로 열리지 않음 | 기본 브라우저 설정 | 터미널에 나온 `http://localhost:8501`을 직접 열기 |

## 단계별로 만들기

위 순서대로 따라갑니다.

### Streamlit 시작하기

[Streamlit](https://streamlit.io/)은 데이터를 인터랙티브 앱과 대시보드로 바꿔 주는 파이썬 프레임워크입니다. AI 채팅 앱을 만드는 데도 잘 맞습니다. 화면과 로직을 모두 파이썬으로 쓰고, `st.title`, `st.button` 같은 함수를 부르면 그대로 화면이 됩니다.

[app.py](app.py):

```python
import streamlit as st

st.title("Streamlit")

st.text("안녕하세요.")

if st.button("저를 눌러주세요!"):
    st.balloons()
```

**코드를 고쳤을 때**

앱을 켜 둔 채 `app.py`의 글자를 바꾸고 Ctrl + S로 저장합니다. 브라우저 오른쪽 위에 `Rerun`과 `Always rerun` 버튼이 나옵니다.

- `Rerun`: 지금 한 번 다시 실행해 바뀐 코드를 반영합니다.
- `Always rerun`: 앞으로 저장할 때마다 자동으로 다시 실행합니다.

### 01 카운터: 세션 스테이트

[01 카운터](examples/01_counter/)에는 파일이 두 개 있습니다. 값이 지워지는 카운터를 먼저 실행해 보고, 그다음 `st.session_state`로 고칩니다.

#### 반응형과 재실행

버튼을 누르거나 글을 입력하면 Streamlit은 **스크립트 전체를 위에서부터 다시 실행**합니다. 그래서 일반 변수는 실행될 때마다 처음 값으로 돌아갑니다.

[01 inmemory_counter.py](examples/01_counter/inmemory_counter.py)는 버튼을 눌러도 카운트가 1에서 멈춥니다. 누를 때마다 `count = 0`부터 다시 실행되기 때문입니다.

```python
count = 0

if st.button("더하기"):
    count += 1

st.write("카운트:", count)
```

**실행 흐름**

버튼을 한 번 누르면 다음 순서로 실행됩니다.

1. 스크립트가 처음부터 다시 실행됩니다.
2. `count = 0`이 다시 실행되어 `count`가 0이 됩니다.
3. `st.button`은 방금 눌린 이 실행에서만 `True`를 돌려줍니다. 그래서 `count`가 1이 됩니다.
4. 1을 출력합니다. 다시 눌러도 같은 일이 되풀이되어 늘 1입니다.

[app.py](app.py)의 풍선이 버튼을 누를 때만 날아가는 것도 같은 이유입니다.

**실행 확인**

```powershell
uv run streamlit run examples/01_counter/inmemory_counter.py
```

확인: 버튼을 여러 번 눌러도 카운트가 1에서 멈추면 됩니다.

#### st.session_state

`st.session_state`는 재실행해도 값이 남아 있는 저장소입니다. 처음 한 번만 값을 만들고, 그다음부터는 저장된 값을 꺼내 씁니다.

[01 session_counter.py](examples/01_counter/session_counter.py):

```python
if "count" not in st.session_state:
    st.session_state.count = 0

if st.button("더하기"):
    st.session_state.count += 1

st.write("카운트:", st.session_state.count)
```

**실행 확인**

```powershell
uv run streamlit run examples/01_counter/session_counter.py
```

확인: 버튼을 누를 때마다 카운트가 1씩 늘어나면 됩니다.

**값이 지워지는 때**

브라우저 탭 하나가 앱에 접속해 있는 동안을 세션이라고 합니다. `st.session_state`는 세션마다 하나씩 있고, 세션이 끝나면 함께 사라집니다.

- 브라우저를 새로고침하면 새 세션이 시작됩니다. 그래서 카운트가 0으로 돌아갑니다.
- 새 탭에서 같은 주소를 열면 0부터 따로 셉니다. 먼저 열어 둔 탭의 카운트는 그대로입니다.

[02 에코봇](examples/02_echobot/echobot.py)도 같은 방법으로 대화 기록(`messages`)을 저장합니다.

### 02 에코봇: 메시지 컨테이너

[02 에코봇](examples/02_echobot/echobot.py)은 입력한 말을 그대로 따라 하는 챗봇입니다. 제미나이를 연결하기 전에 채팅 화면부터 만듭니다.

```python
import streamlit as st

st.title("에코봇")

st.caption("내 말을 따라하는 따라쟁이입니다.")

if "messages" not in st.session_state:
    st.session_state.messages = []


for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])


if prompt := st.chat_input("따라쟁이에게 물어보기"):
    st.session_state.messages.append({"role": "user", "content": prompt})
    with st.chat_message("user"):
        st.markdown(prompt)

    with st.chat_message("assistant"):
        response = prompt
        st.markdown(response)
    st.session_state.messages.append({"role": "assistant", "content": response})
```

**말풍선: `st.chat_message`**

`st.chat_message`는 말풍선 하나에 해당하는 메시지 컨테이너입니다. `"user"`를 넣으면 사용자 아이콘이, `"assistant"`를 넣으면 챗봇 아이콘이 붙습니다. `with` 블록 안에서 출력한 내용은 그 말풍선 안에 들어갑니다.

**입력창: `st.chat_input`**

`st.chat_input`은 화면 아래에 고정된 입력창입니다. 평소에는 `None`을 돌려줍니다. 글을 입력하고 Enter를 누르면 스크립트가 다시 실행되고, 그 실행에서만 입력한 글을 돌려줍니다.

`if prompt := st.chat_input(...)`의 `:=`는 왈러스 연산자입니다. 입력한 글을 `prompt`에 넣으면서 바로 조건으로 검사합니다. 그래서 입력이 있을 때만 `if` 안쪽이 실행됩니다.

**대화 기록: `messages`**

`st.session_state.messages`는 메시지를 차례대로 담는 리스트입니다. 메시지 하나는 누가 말했는지(`role`)와 내용(`content`)을 담은 사전(dict)입니다.

```python
[
    {"role": "user", "content": "안녕"},
    {"role": "assistant", "content": "안녕"},
]
```

재실행되면 화면이 처음부터 다시 그려지므로 앞서 나눈 대화도 화면에서 사라집니다. 그래서 스크립트 앞부분에서 `messages`를 돌면서 지금까지의 대화를 매번 다시 출력합니다.

**실행 흐름**

글을 하나 입력하면 다음 순서로 실행됩니다.

1. `messages`에 저장된 대화를 모두 출력합니다.
2. `st.chat_input`이 입력한 글을 돌려줍니다.
3. 입력한 글을 `user` 말풍선에 표시하고 `messages`에 저장합니다.
4. 같은 글을 `assistant` 말풍선에 답으로 표시하고 `messages`에 저장합니다.

**실행 확인**

```powershell
uv run streamlit run examples/02_echobot/echobot.py
```

확인: 입력한 글이 그대로 답으로 나오고, 여러 번 입력해도 앞의 대화가 남아 있으면 됩니다.

**03 챗봇에서 달라지는 점**

03 챗봇에서는 `response = prompt` 자리를 제미나이 호출이 대신합니다. 대화 기록도 `messages` 대신 제미나이 채팅 세션이 저장하므로, 화면에 다시 그릴 때는 `chat_session.get_history()`를 씁니다.

### 03 챗봇: 제미나이 API 연동

[03 챗봇](examples/03_chatbot/chatbot.py)에서 제미나이 API에 연결합니다.

**제미나이 API란?**

- API: 제미나이 모델은 내 노트북이 아니라 구글 서버에서 실행됩니다. 우리 코드는 인터넷으로 글을 보내고 답을 받습니다. 이렇게 프로그램끼리 주고받는 창구가 API입니다. 그래서 03부터는 인터넷이 연결되어 있어야 합니다.
- API 키: 누가 보낸 요청인지 알려 주는 비밀번호입니다. 키를 아는 사람은 누구나 내 이름으로 제미나이를 쓸 수 있습니다.
- SDK: API를 파이썬 함수로 부를 수 있게 해 주는 라이브러리입니다. 이 프로젝트는 `google-genai`를 씁니다.

#### 1. AI Studio에서 키 발급 받기

[Google AI Studio](https://aistudio.google.com/apikey)에서 키를 발급받습니다.

#### 2. API 키 설정

VS Code에서 `.env` 파일을 만들고 키를 넣습니다.

1. VS Code 왼쪽 탐색기(Explorer)에서 파일 목록 아래 빈 곳을 마우스 오른쪽 버튼으로 누르고 [새 파일(New File)]을 고릅니다. 이름에 `.env`를 입력하고 Enter를 누릅니다.
2. `.env.example`을 열고 Ctrl + A, Ctrl + C로 내용을 모두 복사합니다. `.env`로 돌아와 Ctrl + V로 붙여 넣습니다.
3. `your_api_key_here`를 지우고 그 자리에 발급받은 키를 붙여 넣습니다. 따옴표나 띄어쓰기 없이 바로 씁니다. Ctrl + S로 저장합니다.
4. 키를 넣거나 바꾼 뒤에는 터미널에서 Ctrl + C로 앱을 끄고 다시 실행합니다.

키를 코드에 직접 적으면 코드를 공유하거나 깃허브에 올릴 때 키도 함께 새어 나갑니다. 그래서 키는 `.env`에 따로 둡니다. `.env`는 `.gitignore`에 들어 있어서 깃에 올라가지 않습니다.

```powershell
uv run streamlit run examples/03_chatbot/chatbot.py
```

확인: "API 키가 설정되지 않았습니다" 없이 화면 아래에 입력창이 보이면 됩니다. 키가 맞는지는 뒤의 실행 확인에서 글을 보내 보면 알 수 있습니다.

"API 키가 설정되지 않았습니다"가 뜨면 `.env`가 `README.md`와 같은 위치(프로젝트 맨 위)에 있는지 확인합니다.

#### 3. API 연동

**연결은 한 번만: `@st.cache_resource`**

재실행될 때마다 제미나이 클라이언트를 새로 만들면 낭비입니다. `@st.cache_resource`를 붙인 함수는 처음 한 번만 실행되고, 그다음부터는 만들어 둔 `client`(연결 정보)를 그대로 돌려줍니다.

```python
@st.cache_resource
def get_client():
    load_dotenv()
    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        st.error("API 키가 설정되지 않았습니다.")
        st.stop()

    return genai.Client(api_key=api_key)

client = get_client()
```

- `load_dotenv()`는 `.env` 파일의 내용을 환경 변수로 읽어 들입니다. `os.getenv("GEMINI_API_KEY")`는 그중 `GEMINI_API_KEY`의 값을 꺼냅니다.
- 키가 없으면 `st.error`로 빨간 안내 상자를 보여 주고, `st.stop()`으로 그 아래 코드를 실행하지 않고 멈춥니다.

`st.session_state`와 `@st.cache_resource`는 둘 다 재실행해도 값이 남지만 쓰임이 다릅니다.

| | `st.session_state` | `@st.cache_resource` |
|---|---|---|
| 범위 | 브라우저 탭 하나 | 앱 전체 (모든 탭이 같이 씀) |
| 지워지는 때 | 새로고침하거나 탭을 닫을 때 | 앱을 끌 때 |
| 넣는 것 | 카운트, 대화 기록 | 클라이언트(연결) |

대화는 탭마다 달라야 하므로 `st.session_state`에 두고, 연결은 모두가 같이 써도 되므로 `@st.cache_resource`에 둡니다.

**대화 기록은 `st.session_state`에**

채팅 세션(`chat_session`)은 지금까지 주고받은 대화를 기억합니다. 이것을 `st.session_state`에 넣어 두면 재실행되어도 대화가 이어집니다. 메시지를 보낼 때는 `send_message`를 씁니다.

```python
if "chat_session" not in st.session_state:
    st.session_state.chat_session = client.chats.create(model=MODEL_NAME)

response = st.session_state.chat_session.send_message(prompt)
st.markdown(response.text)
```

- `MODEL_NAME`은 어떤 제미나이 모델을 쓸지 정하는 이름입니다. 예제 위쪽에 `MODEL_NAME = "gemini-3.5-flash-lite"`로 적어 두었습니다.
- "세션"이라는 말이 두 번 나오는데 서로 다른 것입니다. `st.session_state`는 Streamlit이 브라우저 탭마다 따로 주는 저장소이고, `chat_session`은 제미나이와 나누는 대화 한 묶음입니다. 대화 묶음을 저장소에 넣어 둔 것입니다.

**모델은 대화를 기억하지 못한다**

제미나이 모델은 앞에서 나눈 대화를 기억하지 못합니다. 요청을 받을 때마다 그 요청에 들어 있는 글만 보고 답합니다. 대화가 이어지는 것처럼 보이는 이유는 채팅 세션이 `send_message`를 부를 때마다 지금까지의 대화 기록 전체를 새 글과 함께 보내기 때문입니다.

```mermaid
sequenceDiagram
    participant U as 사용자
    participant A as 우리 앱(채팅 세션)
    participant G as 제미나이
    U->>A: 내 이름은 OO야
    A->>G: ① 내 이름은 OO야
    G-->>A: ② 반가워요, OO 님
    Note over A: 기록에 ①과 ②를 보관
    U->>A: 내 이름이 뭐였지?
    A->>G: ① 내 이름은 OO야<br/>② 반가워요, OO 님<br/>③ 내 이름이 뭐였지?
    G-->>A: OO 님이에요
    Note over G: 제미나이는 아무것도 저장하지 않음
```

- 01 카운터에서 일반 변수가 `count = 0`으로 돌아가던 것과 같은 구조입니다. 그때 `st.session_state`가 값을 기억해 준 것처럼, 여기서는 채팅 세션이 대화를 기억해 줍니다.
- 대화가 길어질수록 한 번에 보내는 글도 늘어납니다.

#### 4. 응답(response) 구조

`send_message`가 돌려주는 `response`는 여러 겹으로 되어 있습니다.

```mermaid
flowchart LR
    R["response"] --> C["candidates<br/>후보 답변 목록"]
    C --> CT["content"]
    CT --> RO["role<br/>user 또는 model"]
    CT --> P["parts<br/>파트 목록"]
    P --> P1["text<br/>글자"]
    P --> P2["inline_data<br/>이미지 같은 데이터"]
    P --> P3["file_data<br/>업로드한 파일"]
    P --> P4["function_call<br/>함수 호출 요청"]
    P --> P5["function_response<br/>함수 실행 결과"]
```

- 파트마다 위 종류 중 하나가 들어 있습니다. 이 밖에도 `executable_code`, `thought` 같은 종류가 더 있습니다.
- 03·04 예제에는 `text` 파트만 나옵니다. `function_call`과 `function_response`는 05 예제에서 나옵니다.
- `response.text`는 첫 번째 후보(`candidates[0]`)의 `text` 파트만 이어 붙인 지름길입니다.

**채팅 기록은 Content 리스트**

`chat_session.get_history()`는 지금까지의 대화를 `Content` 리스트로 돌려줍니다. 사용자가 보낸 글은 `role`이 `user`, 제미나이의 답은 `model`입니다. 03~05 예제는 이 리스트를 돌면서 대화를 화면에 다시 그립니다.

```python
for content in st.session_state.chat_session.get_history():
    with st.chat_message("assistant" if content.role == "model" else "user"):
        for part in content.parts:
            st.markdown(part.text)
```

말풍선의 이름을 바꿔 주는 부분이 있습니다. 챗봇을 Streamlit은 `assistant`라고 부르고 제미나이는 `model`이라고 부르기 때문입니다. `"assistant" if content.role == "model" else "user"`는 `role`이 `model`이면 `"assistant"`를, 아니면 `"user"`를 고르는 조건 표현식입니다.

#### 5. 실행 확인

```powershell
uv run streamlit run examples/03_chatbot/chatbot.py
```

확인: 아무 말이나 걸었을 때 제미나이의 답이 나오면 됩니다. 이어서 "내 이름은 OO야"라고 알려 준 뒤 "내 이름이 뭐였지?"라고 물었을 때 이름을 맞히면 대화가 이어지고 있는 것입니다.

**자주 나는 오류**

글을 보낸 뒤 화면에 빨간 오류 상자가 나오면 첫 줄을 봅니다.

| 증상 | 원인 | 해결 |
|---|---|---|
| `400 INVALID_ARGUMENT`, `API key not valid` | 키가 틀림 (`.env`의 `your_api_key_here`를 지우지 않았거나, 키를 일부만 복사했거나, 다른 글자가 붙음) | `=` 뒤를 모두 지우고 키를 다시 복사해 넣은 뒤 앱을 껐다 다시 실행 |
| `UnicodeEncodeError: 'ascii' codec can't encode` | 키에 한글이 섞임 | `=` 뒤를 모두 지우고 키를 다시 복사해 넣은 뒤 앱을 껐다 다시 실행 |
| `429 RESOURCE_EXHAUSTED` | 정해진 시간 안에 보낼 수 있는 요청 수를 넘음 | 잠시 기다렸다가 다시 보내기 |
| `503 UNAVAILABLE` | 구글 서버에 요청이 몰림 | 잠시 기다렸다가 다시 보내기 |
| `ConnectError` | 인터넷이 끊김 | 인터넷 연결을 확인하고 다시 보내기 |

### 04 페르소나: 시스템 프롬프트

페르소나는 챗봇의 역할, 성격, 말투입니다. 페르소나는 시스템 프롬프트로 정합니다. 시스템 프롬프트는 대화 전체에 적용되는 지시이고, 사용자 화면에는 보이지 않습니다.

[04 고양이 챗봇](examples/04_persona/persona.py)은 03 챗봇과 거의 같습니다. 채팅 세션을 만들 때 시스템 프롬프트를 넣는 부분만 다릅니다.

```python
from google.genai import types

if "chat_session" not in st.session_state:
    st.session_state.chat_session = client.chats.create(
        model=MODEL_NAME,
        config=types.GenerateContentConfig(
            system_instruction="너는 야옹이야. 고양이처럼 말해야해. 야옹!"
        )
    )
```

**설정 묶음: `config`와 `system_instruction`**

`config`는 모델 설정을 묶어 넘기는 자리이고, `types.GenerateContentConfig`로 만듭니다. 그 안의 `system_instruction`에 시스템 프롬프트를 적습니다. 채팅 세션을 만들 때 한 번 넣으면 그 뒤로 `send_message`를 부를 때마다 계속 적용됩니다.

**기록에 나오지 않는 이유**

시스템 프롬프트는 대화 내용이 아니라 채팅 세션의 설정입니다. 그래서 `get_history()`가 돌려주는 기록에 들어가지 않고, 기록을 다시 그리는 화면에도 나오지 않습니다.

**실행 확인**

```powershell
uv run streamlit run examples/04_persona/persona.py
```

확인: 아무 말이나 걸었을 때 고양이 말투로 답하면 됩니다.

**나만의 캐릭터로 바꾸기**

`system_instruction`의 문자열을 바꾸면 다른 캐릭터가 됩니다. 시스템 프롬프트에는 다음 세 가지를 담으면 좋습니다.

- 역할: 챗봇이 누구인지 정합니다.
- 말투: 어떤 말투로 답할지 정합니다.
- 규칙: 꼭 지킬 것이나 하지 말아야 할 것을 정합니다.

```python
system_instruction="너는 초등학생에게 과학을 알려 주는 로봇 선생님이야. 문장 끝마다 '삐빅'을 붙여. 답은 세 문장 이내로 짧게 해."
```

시스템 프롬프트를 바꾸고 파일을 저장한 뒤에는 **브라우저를 새로고침**합니다. 채팅 세션이 `st.session_state`에 남아 있어서, 파일만 저장하면 예전 시스템 프롬프트로 만든 세션을 계속 씁니다. 새로고침하면 앞의 대화는 지워지고, 바꾼 시스템 프롬프트로 새 세션이 만들어집니다.

**05 예제로 이어지는 점**

05 예제도 같은 `config` 자리에 `system_instruction`을 쓰고, 여기에 도구 목록(`tools`)을 더합니다.

### 05 내 감정을 알아주는 챗봇: 함수 호출(function calling)

[05 내 감정을 알아주는 챗봇](examples/05_function_tools/function_tools.py)은 제미나이에게 `change_color` 함수를 도구로 쥐여 줍니다. 제미나이는 함수를 직접 실행하지 않습니다. "이 함수를 이 값으로 불러 달라"고 **요청**하고, 실행은 우리 코드(SDK)가 합니다.

```mermaid
sequenceDiagram
    participant U as 사용자
    participant A as 우리 앱(SDK)
    participant G as 제미나이
    U->>A: 오늘 좀 우울해
    A->>G: 메시지와 도구 목록(change_color)
    G-->>A: function_call - change_color(어울리는 색)
    A->>A: change_color 실행, 팔레트 색 변경
    A->>G: function_response - 변경 성공
    G-->>A: text - 고른 색과 그 이유
    A->>U: 답변 표시, 사이드바 색이 바뀜
```

먼저 제미나이 없이 함수부터 만들고, 그다음 그 함수를 제미나이에게 쥐여 줍니다.

**팔레트: 버튼으로 함수 부르기**

[05 palette.py](examples/05_function_tools/palette.py)는 버튼을 누르면 `change_color` 함수가 사이드바의 색을 바꿉니다. 제미나이는 아직 쓰지 않습니다.

```python
if "box_color" not in st.session_state:
    st.session_state.box_color = "#FFFFFF"

def change_color(hex_code: str) -> dict:
    """
    이 함수는 사이드바에 있는 컬러 박스의 색상을 변경합니다.

    Args:
        hex_code (str): 색상의 HEX 코드 (예: "#87CEEB")
    """
    st.session_state.box_color = hex_code

    return {
        "status": "success",
        "message": f"{hex_code}으로 색상이 변경되었습니다."
    }


if st.button("하늘색"):
    result = change_color("#87CEEB")
    st.json(result)
```

- `change_color`는 받은 색을 `st.session_state.box_color`에 저장하고, 결과를 사전(dict)으로 돌려줍니다.
- 버튼을 누르면 `change_color`를 부르고, 돌려받은 값을 `st.json`으로 보여 줍니다. `st.json`은 사전을 보기 좋게 펼쳐 줍니다.
- `with st.sidebar:` 안에서 출력한 내용은 화면 왼쪽 사이드바에 들어갑니다.
- 색 상자는 Streamlit에 알맞은 요소가 없어서 HTML로 그렸습니다. 이 부분은 그대로 두면 됩니다. HTML 안의 `{st.session_state.box_color}` 자리에 저장된 색이 들어갑니다.

```powershell
uv run streamlit run examples/05_function_tools/palette.py
```

확인: 버튼을 누르면 사이드바의 색이 바뀌고, 함수가 돌려준 값이 버튼 아래에 나오면 됩니다.

**도구 쥐여 주기: `tools`**

[05 내 감정을 알아주는 챗봇](examples/05_function_tools/function_tools.py)은 04 챗봇에 팔레트의 `change_color`와 사이드바를 그대로 옮기고 버튼을 뺀 것입니다. 이제 버튼을 누르는 사람 대신 제미나이가 함수를 불러 달라고 요청합니다.

```python
if "chat_session" not in st.session_state:
    st.session_state.chat_session = client.chats.create(
        model=MODEL_NAME,
        config=types.GenerateContentConfig(
            system_instruction="당신은 색상 전문가입니다. 사용자가 색이나 기분, 분위기를 말하면 가장 잘 어울리는 색 하나를 골라 반드시 `change_color` 도구를 호출해서 팔레트 색상을 바꿔주세요. 색을 바꾼 뒤에는 그 색을 고른 이유를 짧게 설명해주세요.",
            tools=[change_color],
            automatic_function_calling=types.AutomaticFunctionCallingConfig(
                disable = False,
                maximum_remote_calls=10
            )
        )
    )
```

- `tools=[change_color]`처럼 함수를 그대로 넘깁니다. SDK가 함수 이름, 타입 힌트(`hex_code: str`), docstring(함수 바로 아래 `"""`로 감싼 설명)을 읽어 도구 설명서를 만들고 제미나이에게 보냅니다.
- 제미나이는 이 설명서만 보고 함수를 언제, 어떤 값으로 부를지 정합니다. 그래서 docstring은 주석이 아니라 제미나이가 읽는 글입니다. 타입 힌트가 없으면 오류가 납니다.
- 함수가 돌려준 사전은 `function_response`의 `result`에 담겨 제미나이에게 돌아갑니다. 제미나이는 이것을 읽고 답을 씁니다.
- `automatic_function_calling`을 켜 두었습니다. 그래서 `send_message` 한 번 안에서 SDK가 함수 실행과 결과 전달까지 알아서 합니다. `maximum_remote_calls=10`은 그 안에서 제미나이에게 요청을 보내는 횟수의 한도입니다.
- 시스템 프롬프트에는 "반드시 `change_color` 도구를 호출해서"라고 적었습니다. 도구를 부를지는 제미나이가 판단하므로, 언제 불러야 하는지 시스템 프롬프트로 알려 줍니다.

**기록 그리기: 파트 종류마다 `if`**

```python
for content in st.session_state.chat_session.get_history():
    with st.chat_message("assistant" if content.role == "model" else "user"):
        for part in content.parts:
            if part.text:
                st.markdown(part.text)
            if part.function_call:
                with st.status(f"{part.function_call.name} 함수 호출 요청"):
                    st.json(part.function_call.args)
            if part.function_response:
                with st.status(f"{part.function_response.name} 함수 실행 완료"):
                    st.json(part.function_response.response)
```

- 03·04 예제의 기록에는 `text` 파트만 있었습니다. 05 예제에는 `function_call`과 `function_response` 파트도 있어서, 파트마다 어떤 종류인지 `if`로 확인하고 그립니다. 파트 종류는 위 [응답(response) 구조](#4-응답response-구조) 그림에 있습니다.
- 글을 한 번 보내면 `get_history()`에 Content 4개가 쌓입니다: 사용자 글(`user`) → `function_call`(`model`) → `function_response`(`user`) → 답변 글(`model`).
- `st.status`는 눌러서 펼치는 상자입니다. 함수 호출 요청과 실행 결과를 이 상자에 담습니다.
- "함수 실행 완료" 상자는 사용자 말풍선에 나옵니다. `function_response`의 `role`이 `user`이기 때문입니다. 제미나이가 만들지 않은 내용은 모두 `user` 쪽에 놓입니다.

**바로 다시 그리기: `st.rerun()`**

```python
if prompt := st.chat_input("챗봇에게 물어보기"):
    with st.chat_message("user"):
        st.markdown(prompt)

    with st.chat_message("assistant"):
        response = st.session_state.chat_session.send_message(prompt)
        st.markdown(response.text)

    st.rerun()
```

`st.rerun()`은 스크립트를 그 자리에서 멈추고 처음부터 다시 실행합니다. 글을 보낸 실행에서는 답변 글(`response.text`)만 그립니다. 바로 다시 실행하면 기록을 그리는 반복문이 함수 호출 상자까지 그립니다. 이 줄이 없으면 상자는 다음 글을 보낼 때에야 나옵니다.

**실행 확인**

```powershell
uv run streamlit run examples/05_function_tools/function_tools.py
```

확인: "오늘 좀 우울해"처럼 기분을 말하면 사이드바의 색이 바뀌고, 대화에 "change_color 함수 호출 요청"과 "change_color 함수 실행 완료" 상자가 나오면 됩니다.

도구를 부를지는 제미나이가 판단합니다. 가끔 함수를 부르지 않고 색을 바꿨다고만 답할 때가 있습니다. 상자가 없으면 함수는 실행되지 않은 것입니다.

**AI 에이전트**

모델이 상황을 보고 어떤 도구를 쓸지 **스스로 판단**하고, 코드가 그 도구를 **실행**하고, 모델이 결과를 보고 다시 답합니다. 이 흐름이 AI 에이전트의 핵심 원리입니다. 도구가 많아지고 이 과정을 여러 번 되풀이하면 더 복잡한 일을 해내는 에이전트가 됩니다.

## 참고 링크

- [How to install uv on Windows](https://pydevtools.com/handbook/how-to/how-to-install-uv-on-windows/) (pydevtools, 영어): 윈도우에서 uv를 설치하는 방법과 설치가 안 될 때의 해결법(실행 정책 오류, uv를 찾지 못할 때, 백신이 막을 때)
