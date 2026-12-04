import streamlit as st

if "count" not in st.session_state:
    st.session_state.count = 0

if st.button("더하기"):
    st.session_state.count += 1

st.write("카운트:", st.session_state.count)
