#!/usr/bin/env bash
# Gera as miniaturas pequenas (480 x 300, WebP) das portas de /trabalhos/ e dos cartões de categoria,
# a partir das capas 1000 x 625 de public/trabalhos/img/. A capa pesa de 20 a 110 KB; a miniatura, de 4 a 16 KB.
# Uso: scripts/gerar-miniaturas.sh [slug ...]   (sem slug, refaz todas; precisa do cwebp)
# 07/12/2026: as miniaturas dos cartões de /trabalhos/ saem de scripts/compor-miniaturas.py (o trabalho num aparelho
# desenhado). Slug que está lá é pulado aqui, para este script não voltar o print cru por cima.
set -euo pipefail
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
ORIGEM="$RAIZ/public/trabalhos/img"
DESTINO="$ORIGEM/mini"
mkdir -p "$DESTINO"

if [ "$#" -gt 0 ]; then
  capas=()
  for slug in "$@"; do capas+=("$ORIGEM/$slug.jpg"); done
else
  capas=("$ORIGEM"/*.jpg)
fi

for capa in "${capas[@]}"; do
  nome="$(basename "$capa" .jpg)"
  case "$nome" in
    *-detalhe) continue ;;                 # recorte de detalhe da home, não é capa de trabalho
  esac
  if grep -q "Alvo(\"$nome\"" "$RAIZ/scripts/compor-miniaturas.py"; then
    echo "pulei $nome: sai de scripts/compor-miniaturas.py"; continue
  fi
  cwebp -quiet -resize 480 300 -q 76 "$capa" -o "$DESTINO/$nome.webp"
  echo "$nome.webp"
done
