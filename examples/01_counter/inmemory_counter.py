import streamlit as st

count = 0

if st.button("더하기"):
    count += 1

st.write("카운트:", count)
