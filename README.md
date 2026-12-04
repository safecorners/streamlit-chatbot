# 🤖 스트림릿 챗봇 만들기

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=flat-square&logo=streamlit&logoColor=white)
![Gemini API](https://img.shields.io/badge/Gemini_API-8E75B2?style=flat-square&logo=google&logoColor=white)

## 🤔 무엇을 만드나요?

- [ ] 에코봇 만들기
- [ ] Gemini API 연동하기
- [ ] 나만의 챗봇 만들기
- [ ] 내 감정을 알아주는 챗봇 만들기

## 순서

1. 파이썬 설치 및 환경설정
2. 프로젝트 의존성 추가
3. Streamlit 시작하기
4. 카운터 예제 세션 스테이트
5. 에코봇 예제 메시지 컨테이너 만들기
6. 제미나이 API 설정하기
7. 제미나이 API 연동하기
8. 페르소나 만들기
9. 내 감정을 알아주는 챗봇 만들기

## 🗂️ 폴더 구조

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
├── .venv/              # uv sync가 만들어요 (저장소에는 없음)
├── .env.example        # API 키 설정 견본
├── .env                # 03에서 직접 만들어요 (.gitignore에 있어 깃에 안 올라가요)
└── .gitignore          # 깃에 올리지 않을 파일 목록 (.env, .venv 등)
```

## 📂 예제

`examples/` 폴더의 번호 순서대로 따라가요.

| 번호 | 예제 | 배우는 것 |
|---|---|---|
| 01 | [counter](examples/01_counter/) | 세션 스테이트 |
| 02 | [echobot](examples/02_echobot/) | 채팅 화면 (`st.chat_message`, `st.chat_input`) |
| 03 | [chatbot](examples/03_chatbot/) | 제미나이 API 연동 |
| 04 | [persona](examples/04_persona/) | 시스템 프롬프트로 페르소나 입히기 |
| 05 | [function_tools](examples/05_function_tools/) | 함수 도구로 팔레트 색 바꾸기 |

### 확장 예제 (E)

E는 확장(Expand)이에요. 본 예제에 기능을 더한 예제예요.

| 번호 | 예제 | 바탕 예제 | 배우는 것 |
|---|---|---|---|
| E1 | [stream](examples/E1_stream/) | 03 | 스트리밍 응답 (`st.write_stream`) |
| E2 | [system_prompt](examples/E2_system_prompt/) | 04 | 시스템 프롬프트를 파일로 분리 |
| E3 | [pixel](examples/E3_pixel/) | 05 | 시리얼 통신으로 네오픽셀 색 바꾸기 (아두이노 필요) |

예제 실행:

```
uv run streamlit run examples/03_chatbot/chatbot.py
```

## ⚡ 개발 환경 설정 (How to Run)

### uv란?

[uv](https://docs.astral.sh/uv/)는 파이썬 설치와 라이브러리(의존성) 관리를 한 번에 해 주는 도구예요.

- 이 프로젝트에 맞는 파이썬 버전(`.python-version`의 3.12)을 설치해요.
- 프로젝트 폴더 안에 가상환경(`.venv`)을 만들고, `uv.lock`에 적힌 버전 그대로 라이브러리를 설치해요. 그래서 누구의 노트북에서든 같은 환경이 돼요.
- 실행할 때는 명령 앞에 `uv run`을 붙여요. 가상환경을 따로 켜지 않아도 `.venv`의 파이썬으로 실행돼요.

```powershell
uv run streamlit run app.py
```

윈도우 기준이에요. 명령은 모두 VS Code 터미널에 입력해요. 단계마다 확인까지 끝내고 다음으로 넘어가요.

### 1. 프로젝트 내려받기

**ZIP으로 받기**

1. [GitHub 저장소](https://github.com/safecorners/streamlit-chatbot)에서 초록색 **Code** 버튼을 누르고 **Download ZIP**을 눌러요.
2. 받은 `streamlit-chatbot-main.zip`을 마우스 오른쪽 버튼으로 누르고 **모두 압축 풀기**를 골라요.
3. 압축 풀기 창에서 대상 폴더를 `C:\Users\내이름`으로 바꾸고 **압축 풀기**를 눌러요. `C:\Users\내이름\streamlit-chatbot-main` 폴더가 생겨요.

- 대상 폴더를 바꾸지 않고 풀면 `streamlit-chatbot-main` 폴더 안에 같은 이름의 폴더가 하나 더 생겨요. 이때는 `README.md`와 `pyproject.toml`이 보이는 안쪽 폴더를 열어요.
- 바탕화면이나 문서 폴더에는 두지 않아요. 이 폴더들은 OneDrive와 동기화되는 경우가 많은데, 가상환경(`.venv`)의 파일 수천 개를 동기화하느라 느려지거나 파일이 잠겨 설치가 실패할 수 있어요.

<details>
<summary>Git이 설치되어 있다면: git clone으로 받기</summary>

VS Code를 열고 상단 메뉴에서 [터미널] → [새 터미널]을 눌러 입력해요. 아직 폴더를 열지 않았으니 `cd ~`로 내 사용자 폴더로 먼저 가요.

```powershell
cd ~
git clone https://github.com/safecorners/streamlit-chatbot.git
```

`C:\Users\내이름\streamlit-chatbot` 폴더가 생겨요. 저장소 내용이 바뀌면 이 폴더에서 `git pull`로 새 내용을 받을 수 있어요.

</details>

**VS Code로 열기**

VS Code에서 [파일] → [폴더 열기]로 내려받은 프로젝트 폴더를 열고, 단축키 Ctrl + `를 누르거나 상단 메뉴에서 [터미널] → [새 터미널]을 눌러 터미널을 열어요. 아래 명령은 모두 이 터미널에 입력해요.

확인: VS Code 왼쪽 탐색기에 `README.md`와 `pyproject.toml`이 바로 보이면 돼요.

### 2. 파이썬과 uv 설치

**uv 설치**

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

설치가 끝나면 **VS Code를 완전히 껐다 다시 켜요.** 새 터미널만 열면 uv를 찾지 못해요.

확인: 버전 번호가 나오면 돼요.

```powershell
uv --version
```

**파이썬 설치**

프로젝트 폴더에서 실행하면 이 프로젝트에 맞는 파이썬 3.12를 설치해요.

```powershell
uv python install
```

확인: `Installed Python 3.12.x`가 나오면 돼요.

### 3. 의존성 설치

```powershell
uv sync
```

`.venv` 폴더가 생기고, `uv.lock`에 적힌 버전 그대로 라이브러리가 설치돼요.

**VS Code에서 가상환경 확인**

VS Code가 `.venv`의 파이썬을 자동으로 골라요. 오른쪽 아래 상태 표시줄에 `('.venv': venv)`가 보이는지 확인해요. 안 보이면 직접 골라요.

1. Ctrl + Shift + P를 누르고 `Python: Select Interpreter`를 입력해요. 한국어 화면이면 "Python: 인터프리터 선택"으로 나와요.
2. 목록에서 `.venv`가 들어간 항목을 골라요.

**실행 확인**

```powershell
uv run streamlit run app.py
```

확인: 브라우저에 "안녕하세요." 화면이 뜨고, 버튼을 누르면 풍선이 날아가요. 앱을 끌 때는 터미널에서 Ctrl + C를 눌러요.

앞으로 예제를 실행할 때도 `streamlit run` 앞에 `uv run`을 붙여요.

### 자주 나는 오류

| 증상 | 원인 | 해결 |
|---|---|---|
| `uv`를 찾을 수 없다고 나옴 | VS Code가 uv 설치 전의 설정을 그대로 씀 | VS Code를 완전히 껐다 다시 켜기 |
| uv 설치 명령이 막히거나 다운로드 오류가 남 | 보안 프로그램, 망 차단 | [윈도우 uv 설치 안내](https://pydevtools.com/handbook/how-to/how-to-install-uv-on-windows/)의 "Fix a failed install" 보기 |
| `No pyproject.toml found`가 나옴 | 프로젝트 폴더가 아닌 곳에서 실행함 (압축을 푼 바깥 폴더를 연 경우가 많아요) | VS Code에서 [파일] → [폴더 열기]로 `README.md`와 `pyproject.toml`이 보이는 폴더를 열고 그 터미널에서 실행 |
| `uv sync` 중 인증서(certificate) 오류 | 학교·회사 망의 보안 장비 | `uv sync --system-certs` |
| `streamlit`을 찾을 수 없다고 나옴 | 앞에 `uv run`을 빠뜨림 | `uv run streamlit run app.py`처럼 앞에 `uv run`을 붙여 실행 |
| 첫 실행 때 터미널이 이메일을 물어봄 | Streamlit 첫 실행 안내 | 빈칸 그대로 Enter |
| 브라우저가 자동으로 열리지 않음 | 기본 브라우저 설정 | 터미널에 나온 `http://localhost:8501`을 직접 열기 |

## 📖 핵심 개념

예제 순서대로 읽어요.

### Streamlit이란?

[Streamlit](https://streamlit.io/)은 파이썬 코드만으로 웹앱을 만드는 라이브러리예요. HTML, CSS, 자바스크립트 없이 `st.title`, `st.button` 같은 함수를 부르면 그대로 화면이 돼요.

[app.py](app.py):

```python
import streamlit as st

st.title(":orange[:material/smart_toy:] Streamlit")

st.text("안녕하세요.")

if st.button("저를 눌러주세요!"):
    st.balloons()
```

### Streamlit 특징: 반응형과 재실행

버튼을 누르거나 글을 입력하면 Streamlit은 **스크립트 전체를 위에서부터 다시 실행**해요. 그래서 일반 변수는 실행될 때마다 처음 값으로 돌아가요.

[01 inmemory_counter.py](examples/01_counter/inmemory_counter.py)는 버튼을 눌러도 카운트가 1에서 멈춰요. 누를 때마다 `count = 0`부터 다시 실행되기 때문이에요.

```python
count = 0

if st.button("더하기", icon=":material/add:"):
    count += 1

st.write("카운트:", count)
```

### st.session_state

`st.session_state`는 재실행해도 값이 남아 있는 저장소예요. 처음 한 번만 값을 만들고, 그다음부터는 저장된 값을 꺼내 써요.

[01 session_counter.py](examples/01_counter/session_counter.py):

```python
if "count" not in st.session_state:
    st.session_state.count = 0

if st.button("더하기", icon=":material/add:"):
    st.session_state.count += 1

st.write("카운트:", st.session_state.count)
```

[02 에코봇](examples/02_echobot/echobot.py)도 같은 방법으로 대화 기록(`messages`)을 저장해요.

### 제미나이 SDK

[03 챗봇](examples/03_chatbot/chatbot.py)에서 제미나이 API에 연결해요.

**API 키 설정**

1. `.env.example`을 복사해서 `.env` 파일을 만들어요.

   ```powershell
   copy .env.example .env
   ```

2. `.env`를 열고 `GEMINI_API_KEY=` 뒤에 키를 붙여 넣어요. 따옴표나 띄어쓰기 없이 바로 써요. 키는 [Google AI Studio](https://aistudio.google.com/apikey)에서 발급해요. 수업에서는 강사가 나눠 줘요.
3. 키를 넣거나 바꾼 뒤에는 Ctrl + C로 앱을 끄고 다시 실행해요.

`.env`는 `.gitignore`에 들어 있어서 깃에 올라가지 않아요. "API 키가 설정되지 않았습니다"가 뜨면 프로젝트 맨 위 폴더에 `.env`가 있는지, 이름이 `.env.txt`로 저장되지 않았는지 확인해요.

**연결은 한 번만: `@st.cache_resource`**

재실행될 때마다 제미나이 클라이언트를 새로 만들면 낭비예요. `@st.cache_resource`를 붙인 함수는 처음 한 번만 실행되고, 그다음부터는 만들어 둔 `client`(연결 정보)를 그대로 돌려줘요.

```python
@st.cache_resource
def get_client():
    load_dotenv()
    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        st.error("API 키가 설정되지 않았습니다.", icon=":material/key:")
        st.stop()

    return genai.Client(api_key=api_key)

client = get_client()
```

**대화 기록은 `st.session_state`에**

채팅 세션(`chat_session`)은 지금까지 주고받은 대화를 기억해요. 이걸 `st.session_state`에 넣어 두면 재실행돼도 대화가 이어져요. 메시지를 보낼 때는 `send_message`를 써요.

```python
if "chat_session" not in st.session_state:
    st.session_state.chat_session = client.chats.create(model=MODEL_NAME)

response = st.session_state.chat_session.send_message(prompt)
st.markdown(response.text)
```

### response 구조

`send_message`가 돌려주는 `response`는 여러 겹으로 되어 있어요.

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

- 파트마다 위 종류 중 하나가 들어 있어요. 이 밖에도 `executable_code`, `thought` 같은 종류가 더 있어요.
- `response.text`는 첫 번째 후보(`candidates[0]`)의 `text` 파트만 이어 붙인 지름길이에요.

**채팅 기록은 Content 리스트**

`chat_session.get_history()`는 지금까지의 대화를 `Content` 리스트로 돌려줘요. 사용자가 보낸 글은 `role`이 `user`, 제미나이의 답은 `model`이에요. 03~05 예제는 이 리스트를 돌면서 대화를 화면에 다시 그려요.

```python
for content in st.session_state.chat_session.get_history():
    with st.chat_message("assistant" if content.role == "model" else "user"):
        for part in content.parts:
            st.markdown(part.text)
```

### function calling

[05 무드등 챗봇](examples/05_function_tools/function_tools.py)은 제미나이에게 `change_color` 함수를 도구로 쥐여 줘요. 제미나이는 함수를 직접 실행하지 않아요. "이 함수를 이 값으로 불러 달라"고 **요청**하고, 실행은 우리 코드(SDK)가 해요.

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

- 05 예제는 `automatic_function_calling`을 켜 두었어요. 그래서 `send_message` 한 번 안에서 SDK가 함수 실행과 결과 전달까지 알아서 해요.
- `get_history()`에는 Content 4개가 쌓여요: 사용자 글(`user`) → `function_call`(`model`) → `function_response`(`user`) → 답변 글(`model`). 05 예제는 함수 호출과 결과를 `st.status`로 펼쳐 보여 줘요.

**AI 에이전트**

모델이 상황을 보고 어떤 도구를 쓸지 **스스로 판단**하고, 코드가 그 도구를 **실행**하고, 모델이 결과를 보고 다시 답해요. 이 흐름이 AI 에이전트의 핵심 원리예요. 도구가 많아지고 이 과정을 여러 번 되풀이하면 더 복잡한 일을 해내는 에이전트가 돼요.

**더 나아가기**

- **MCP(Model Context Protocol)**: 이런 도구를 여러 AI 앱에서 같은 방식으로 연결할 수 있게 정한 표준이에요.
- **피지컬 AI**: 함수가 화면 대신 실제 기기를 움직이면 피지컬 AI가 돼요. [E3 pixel](examples/E3_pixel/)은 고른 색을 시리얼 통신으로 네오픽셀에 보내는 예제예요. 05의 `change_color`가 이 일을 하게 바꾸면 챗봇이 실제 조명을 켜요. 최근에는 오픈AI의 GPT-6 Astra처럼 대형 모델이 로봇의 기술 함수(잡기, 이동 등)를 불러 실제 로봇을 움직이게 하는 시도도 나오고 있어요.

## 🔗 참고 링크

- [How to install uv on Windows](https://pydevtools.com/handbook/how-to/how-to-install-uv-on-windows/) (pydevtools, 영어): 윈도우에서 uv를 설치하는 방법과 설치가 안 될 때의 해결법(실행 정책 오류, uv를 찾지 못할 때, 백신이 막을 때)
