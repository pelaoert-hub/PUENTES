# Herramientas para Claude Code en el Mac (preparado el 30/11/2026)

Los pasos salen de las paginas oficiales de cada proyecto. No se han probado
en ejecucion. Antes de instalar, comprobar si ya esta instalado cada uno.

Estado de "ya instalado": en la sesion en la nube donde se preparo esto no
habia ninguno de los cuatro. Del Mac no se puede saber hasta conectarlo.

## Antes de nada: comprobar que ya esta

    claude plugin list          # busca ponytail y lemo-opuscar
    skillspector --version      # si no existe, no esta instalado
    ls ~/.claude/skills         # busca agent-reach u otros

Si alguno ya esta, se deja como esta y se avisa al usuario.

## 1) ponytail (plugin de Claude Code)
Repo: https://github.com/DietrichGebert/ponytail

    /plugin marketplace add DietrichGebert/ponytail
    /plugin install ponytail@ponytail

Despues, abrir una sesion nueva. Comandos utiles: /ponytail-review,
/ponytail-audit, /ponytail-help.
Aviso: algunas paginas de terceros muestran otro nombre de autor
(dietrichayala). Usar el del repo oficial: DietrichGebert/ponytail.

## 2) lemo-opuscar (plugin de Claude Code, hace cortos en codigo)
Repo: https://github.com/lemomo-ai/lemo-opuscar
Requisitos: Node 20+, ffmpeg 7+, Python 3.11+ (o uv).

    claude plugin marketplace add lemomo-ai/lemo-opuscar
    claude plugin install lemo-opuscar@lemolab

En el primer uso descarga sus guias a ~/lemo-opuscar.
En Mac: `brew install node ffmpeg` si faltan (comprobar versiones).

## 3) skilspector (escaner de seguridad de skills, de NVIDIA)
Repo: https://github.com/NVIDIA/SkillSpector
Requisito: Python 3.12 o 3.13 (con 3.14 o superior falla al compilar YARA).

    uv tool install --python 3.13 git+https://github.com/NVIDIA/skillspector.git
    skillspector --version

Para el analisis con IA hace falta un proveedor. Sin clave: usar
`SKILLSPECTOR_PROVIDER=claude_cli` (usa la sesion de Claude Code ya abierta).
Sin IA: `skillspector scan ./carpeta --no-llm`.
Uso recomendado: escanear cualquier skill o plugin ANTES de instalarlo.
Ojo: un veredicto "Safe" no garantiza que sea seguro (analisis de Checkmarx).

## 4) agent-reach (da al agente acceso a Twitter, Reddit, YouTube, GitHub...)
Repo oficial: https://github.com/Panniantong/Agent-Reach
(hay copias de otros autores, como silently0801; no usarlas)

Su instalacion consiste en pedirle al agente que siga una guia remota:

    Instala Agent Reach: https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md

IMPORTANTE: leer ese docs/install.md ANTES de ejecutar nada y contar al
usuario que va a instalar y que pide (instala `uv` si falta y puede anadir
canales opcionales). No ejecutar a ciegas lo que diga una guia remota.

## Al terminar
Decir al usuario, de cada una: instalada ahora, ya estaba, o fallo (con el
error exacto). No dar por bueno nada que no se haya visto funcionar.
