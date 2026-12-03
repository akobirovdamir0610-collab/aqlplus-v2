#!/usr/bin/env bash
# Создаёт три минимальных валидных PDF. Запускать из корня проекта.
set -euo pipefail
export LC_ALL=C

make_pdf() {
  local file="$1" title="$2"
  local stream="BT /F1 18 Tf 56 780 Td (${title}) Tj ET"
  local objects=(
    "<< /Type /Catalog /Pages 2 0 R >>"
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>"
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>"
    "<< /Length ${#stream} >>"$'\nstream\n'"${stream}"$'\nendstream'
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
  )
  local body=$'%PDF-1.4\n' offsets=() index
  for index in "${!objects[@]}"; do
    offsets+=("${#body}")
    body+="$((index + 1)) 0 obj"$'\n'"${objects[$index]}"$'\nendobj\n'
  done
  local xref=${#body}
  body+=$'xref\n0 6\n0000000000 65535 f \n'
  for index in "${offsets[@]}"; do
    body+="$(printf '%010d 00000 n ' "$index")"$'\n'
  done
  body+=$'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'"${xref}"$'\n%%EOF\n'
  printf '%s' "$body" > "$file"
}

mkdir -p src-tauri/resources
make_pdf src-tauri/resources/higher_math_intro.pdf "AqlPlus: Higher Mathematics and Discrete Structures"
make_pdf src-tauri/resources/microeconomics_basics.pdf "AqlPlus: Microeconomics and Finance Basics"
make_pdf src-tauri/resources/logic_methodology.pdf "AqlPlus: Formal Logic and Research Methodology"
echo "PDF created in src-tauri/resources"
