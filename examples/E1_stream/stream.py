import streamlit as st
from google import genai

import os
from dotenv import load_dotenv

st.title("제미나이 챗봇")

st.caption("제미나이 API를 사용한 챗봇입니다. 반응 속도를 개선했습니다.")

MODEL_NAME = "gemini-3.5-flash-lite"

@st.cache_resource
def get_client():
    load_dotenv()
    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        st.error("API 키가 설정되지 않았습니다.")
        st.stop()

    return genai.Client(api_key=api_key)
    
client = get_client()

if "messages" not in st.session_state:
    st.session_state.messages = []


if "chat_session" not in st.session_state:
    st.session_state.chat_session = client.chats.create(model=MODEL_NAME)


for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])


if prompt := st.chat_input("챗봇에게 물어보기"):
    st.session_state.messages.append({"role": "user", "content": prompt})
    with st.chat_message("user"):
        st.markdown(prompt)

    with st.chat_message("assistant"):
        with st.spinner("메시지를 로딩 중입니다."):
            def get_streaming_response(prompt):
                for chunk in st.session_state.chat_session.send_message_stream(prompt):
                    if chunk.text:
                        yield chunk.text

            response = st.write_stream(get_streaming_response(prompt))
    st.session_state.messages.append({"role": "assistant", "content": response})
