#!/bin/bash
# 덱 pptx 를 LibreOffice로 PDF·JPG로 그려 눈으로 확인한다.
#   ./render.sh [출력 폴더]   (DECK 기본: ../deck/streamlit-chatbot.pptx, 출력 기본: 임시 폴더)
# JetBrains Mono가 설치되어 있지 않으면 LO_PROFILE 폴더의 user/fonts 에 ttf 를 넣어 두고 쓴다.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
DECK="${DECK:-$HERE/../deck/streamlit-chatbot.pptx}"
OUT="${1:-$(mktemp -d)}"
mkdir -p "$OUT"
ARGS=(--headless --convert-to pdf --outdir "$OUT" "$DECK")
if [ -n "${LO_PROFILE:-}" ]; then ARGS=("-env:UserInstallation=file://$LO_PROFILE" "${ARGS[@]}"); fi
soffice "${ARGS[@]}" >/dev/null 2>&1
NAME="$(basename "${DECK%.pptx}")"
rm -f "$OUT"/slide-*.jpg
pdftoppm -jpeg -r "${DPI:-110}" "$OUT/$NAME.pdf" "$OUT/slide"
ls -1 "$OUT"/slide-*.jpg
