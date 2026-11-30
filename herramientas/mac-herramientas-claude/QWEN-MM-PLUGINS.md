# Qwen-MM-Plugins en el Mac (revisado el 30/11/2026)

Repo: https://github.com/QwenLM/Qwen-MM-Plugins (Apache-2.0, del equipo Qwen de Alibaba)
Guia oficial: docs/en/installation.md del mismo repo.
Pasos sacados de la documentacion; NO probados en ejecucion.

## Que es
Anade capacidades multimodales a Claude Code y otros agentes: leer imagenes,
videos y documentos, editar video, trabajar con 3D/CAD, busqueda web, etc.
Cada capacidad se instala por separado como skill y, si hace falta, un
servidor MCP. Guarda su configuracion en ~/.qwen-mm-plugins/config.

## Lo que hay que saber antes (revision)
- Algunas capacidades usan servicios en la nube. La clave DASHSCOPE_API_KEY
  (Alibaba) las activa: lo que se procese con ellas se envia a Alibaba.
  Para contenido de Puentes, no mandar nada privado (datos de usuarios,
  claves, base de datos).
- Las busquedas web usan otra clave a elegir (Serper, Tavily, Exa, Serply o
  Keenable). Keenable funciona sin clave con limite bajo.
- La lectura nativa de archivos no necesita clave.
- Windows solo via Ubuntu WSL2. En Mac vale.
- Programas del sistema segun la capacidad: ffmpeg (video/audio), LibreOffice,
  TeX, Chromium, tesseract, Blender/FreeCAD. No hacen falta todos.
- Requiere tener instalado el CLI del agente (claude) y uv/uvx.

## Instalacion (Claude Code)
Forma guiada (la que recomienda el proyecto):

    curl -fsSL https://raw.githubusercontent.com/QwenLM/Qwen-MM-Plugins/main/install.sh | bash

Mejor, para controlar que se instala: bajar el script, LEERLO, y luego:

    bash install.sh install --plugin core --harness claude --dry-run   # solo muestra
    bash install.sh install --plugin core --harness claude
    bash install.sh verify --plugin core

Despues, en Claude Code: /reload-plugins (o reiniciar).
Ver el catalogo de plugins disponibles: `bash install.sh --help`.
Empezar solo por `core` y anadir otros solo si se necesitan.

## Configurar claves (solo si hacen falta)
No escribir claves en el chat. En el Mac, en la terminal:

    bash install.sh configure DASHSCOPE_API_KEY="..."

## "Junto con otro"
Pendiente de aclarar con el usuario con cual de los otros quiere integrarlo
(FreeLLMAPI, ponytail, lemo-opuscar, skilspector, agent-reach u otro). Idea no
verificada: FreeLLMAPI ofrece un endpoint tipo OpenAI en localhost:3001/v1;
NO esta comprobado que Qwen-MM-Plugins pueda apuntar a el, hay que mirar
docs/en/configuration.md (variables de endpoint) antes de afirmarlo.
Antes de instalar cualquier skill o plugin nuevo, se puede pasar por skilspector.

## Comprobar si ya esta instalado
    ls ~/.qwen-mm-plugins 2>/dev/null
    claude plugin list | grep -i qwen
Si ya esta, dejarlo como esta y avisar al usuario.
