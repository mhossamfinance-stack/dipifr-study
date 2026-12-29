#!/bin/sh
# Makes pdf/questions.pdf again after PRACTICE or MOCKS change. Needs CHROME and python pymupdf
cd "$(dirname "$0")" && W=$(mktemp -d) && S=$(cd ../.. && pwd) || exit 1
node book.js "$S" "$W/b.html" || exit 1
# Twice more, because the page numbers in the contents can move the pages
for k in 1 2 3; do node pdf.js "$W/b.html" "$W/b.pdf" && python3 pages.py "$W/b.pdf" "$W/p.json" "$S/pdf/questions.pdf" && node book.js "$S" "$W/b.html" "$W/p.json" || exit 1; done
rm -rf "$W"
