#!/usr/bin/env bash
# Sets up the site's AI assistant on Vercel with your Groq API key.
#
#   bash scripts/setup-groq-agent.sh
#
# What it does:
#   1. Asks for your Groq key (hidden input) and checks it against Groq.
#   2. Picks a model your account can use.
#   3. Rebuilds the assistant's knowledge from the site content.
#   4. Creates/links the Vercel project "sidnei-site-agent", stores the key
#      there as a secret (never in git, never in the site), and deploys.
#   5. Writes the endpoint into src/data/agent.json and sends a test question.
#
# Run it again any time: to rotate the key, or after changing the site copy
# so the assistant learns the new text.
set -euo pipefail

PROJECT="sidnei-site-agent"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERCEL="${VERCEL_BIN:-$(command -v vercel || echo "$HOME/.local/bin/vercel")}"
# Best first; the first one your account lists is used
PREFERRED_MODELS=("openai/gpt-oss-120b" "llama-3.3-70b-versatile" "openai/gpt-oss-20b" "llama-3.1-8b-instant")

say() { printf '\n\033[1;31m—\033[0m %s\n' "$1"; }
fail() { printf '\n\033[1;31mErro:\033[0m %s\n' "$1" >&2; exit 1; }

[[ -x "$VERCEL" ]] || fail "Vercel CLI não encontrado. Instale com: npm i -g --prefix ~/.local vercel"
"$VERCEL" whoami >/dev/null 2>&1 || fail "Faça login na Vercel primeiro: $VERCEL login"
command -v node >/dev/null || fail "Node.js não encontrado."

say "Cole sua chave do Groq (começa com gsk_). Ela não aparece na tela."
read -rsp "GROQ_API_KEY: " GROQ_API_KEY
echo
GROQ_API_KEY="$(printf '%s' "$GROQ_API_KEY" | tr -d '[:space:]')"
[[ -n "$GROQ_API_KEY" ]] || fail "Nenhuma chave informada."
[[ "$GROQ_API_KEY" == gsk_* ]] || echo "Aviso: a chave não começa com gsk_. Tentando mesmo assim."

say "Conferindo a chave com o Groq…"
MODELS_JSON="$(curl -fsS https://api.groq.com/openai/v1/models -H "Authorization: Bearer $GROQ_API_KEY")" \
  || fail "O Groq recusou a chave. Confira em https://console.groq.com/keys"

MODEL="$(MODELS_JSON="$MODELS_JSON" node -e '
  const available = new Set(JSON.parse(process.env.MODELS_JSON).data.map((m) => m.id));
  const pick = process.argv.slice(1).find((id) => available.has(id));
  if (pick) console.log(pick);
' "${PREFERRED_MODELS[@]}")"
[[ -n "$MODEL" ]] || fail "Nenhum dos modelos esperados está disponível na sua conta: ${PREFERRED_MODELS[*]}"
echo "Modelo: $MODEL"

say "Gerando o conhecimento do assistente a partir do site…"
node "$ROOT/scripts/build-agent-knowledge.mjs"

say "Preparando o projeto $PROJECT na Vercel…"
cd "$ROOT/agent"
if [[ ! -f .vercel/project.json ]]; then
  "$VERCEL" project create "$PROJECT" >/dev/null 2>&1 || true   # already exists is fine
  "$VERCEL" link --yes --project "$PROJECT" >/dev/null
fi

# Secret: readable by the function, never shown again in the dashboard
printf '%s' "$GROQ_API_KEY" | "$VERCEL" env add GROQ_API_KEY production --sensitive --force >/dev/null
printf '%s' "$MODEL" | "$VERCEL" env add GROQ_MODEL production --no-sensitive --force >/dev/null
unset GROQ_API_KEY MODELS_JSON
echo "Chave e modelo salvos na Vercel."

say "Publicando…"
"$VERCEL" deploy --prod --yes >/dev/null
ENDPOINT="https://$PROJECT.vercel.app/api/ask"

printf '{ "endpoint": "%s" }\n' "$ENDPOINT" > "$ROOT/src/data/agent.json"
echo "Endpoint salvo em src/data/agent.json: $ENDPOINT"

say "Fazendo uma pergunta de teste…"
ANSWER="$(curl -sS -X POST "$ENDPOINT" \
  -H 'Content-Type: application/json' \
  -H 'Origin: https://sidnei-almeida.github.io' \
  -d '{"question":"Vocês fazem bot de WhatsApp com IA?","lang":"pt"}')" || true
echo "$ANSWER"

if [[ "$ANSWER" == *'"answer"'* ]]; then
  say "Pronto. O assistente está no ar."
  echo "Quando tiver o domínio próprio, rode:"
  echo "  cd agent && printf 'https://seudominio.com' | $VERCEL env add ALLOWED_ORIGINS production --no-sensitive --force && $VERCEL deploy --prod --yes"
else
  say "A publicação terminou, mas o teste não trouxe uma resposta."
  echo "Se a resposta acima for uma página de login da Vercel, desligue a proteção do projeto em:"
  echo "  https://vercel.com/dashboard → $PROJECT → Settings → Deployment Protection"
  exit 1
fi
