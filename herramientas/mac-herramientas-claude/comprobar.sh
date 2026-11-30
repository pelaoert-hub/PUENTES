#!/usr/bin/env bash
# Solo LEE: no instala ni cambia nada. Dice que esta instalado y que falta.
# Uso: bash comprobar.sh

estado() { # nombre, resultado (0 = instalado)
  if [ "$2" -eq 0 ]; then echo "YA ESTA     $1"; else echo "FALTA       $1"; fi
}

# FreeLLMAPI: app de escritorio, carpeta de datos o contenedor
fl=1
[ -d "/Applications/FreeLLMAPI.app" ] && fl=0
[ -d "$HOME/Library/Application Support/FreeLLMAPI" ] && fl=0
[ -d "$HOME/freellmapi" ] && fl=0
estado "FreeLLMAPI" "$fl"

# Plugins de Claude Code
if command -v claude >/dev/null 2>&1; then
  lista="$(claude plugin list 2>/dev/null || true)"
  for p in ponytail lemo-opuscar qwen; do
    echo "$lista" | grep -qi "$p"; estado "plugin $p (claude plugin list)" $?
  done
else
  echo "AVISO       no se encontro el comando 'claude'; no se pueden comprobar los plugins"
fi

# skilspector
command -v skillspector >/dev/null 2>&1; estado "skilspector" $?

# agent-reach (comando o skill)
ar=1
command -v agent-reach >/dev/null 2>&1 && ar=0
ls "$HOME/.claude/skills" 2>/dev/null | grep -qi "agent-reach" && ar=0
estado "agent-reach" "$ar"

# Qwen-MM-Plugins: carpeta de configuracion
[ -d "$HOME/.qwen-mm-plugins" ]; estado "Qwen-MM-Plugins (~/.qwen-mm-plugins)" $?

# Requisitos
echo "--- requisitos ---"
for c in node ffmpeg python3 uv git brew; do
  if command -v "$c" >/dev/null 2>&1; then
    echo "OK          $c: $("$c" --version 2>&1 | head -1)"
  else
    echo "FALTA       $c"
  fi
done
echo "Chip: $(uname -m)  (arm64 = Apple Silicon, x86_64 = Intel)"
