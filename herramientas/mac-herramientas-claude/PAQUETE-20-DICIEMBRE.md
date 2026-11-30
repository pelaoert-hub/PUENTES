# Paquete del 20 de diciembre: todo junto (Mac)

Un solo punto de entrada. Sale de las guias oficiales de cada proyecto.
Nada esta probado en ejecucion todavia.

## Contenido (7 piezas)

| # | Pieza | Que es | Guia |
|---|---|---|---|
| 1 | FreeLLMAPI | Junta planes gratuitos de IA en una direccion | ../freellmapi/INSTALAR.md (opcion B, Mac) |
| 2 | ponytail | Plugin: codigo mas corto y revision | INSTALAR.md, seccion 1 |
| 3 | lemo-opuscar | Plugin: cortos de video hechos en codigo | INSTALAR.md, seccion 2 |
| 4 | skilspector | Escaner de seguridad de skills (NVIDIA) | INSTALAR.md, seccion 3 |
| 5 | agent-reach | Acceso a Twitter, Reddit, YouTube, GitHub | INSTALAR.md, seccion 4 |
| 6 | Qwen-MM-Plugins | Capacidades multimodales (Alibaba) | QWEN-MM-PLUGINS.md |
| 7 | "el otro" | Aquel con el que se quiere integrar Qwen | PREGUNTAR al usuario con cual |

## Orden recomendado
1. Conectar el Mac a la sesion (list_computer_folders + request_computer_folder).
2. Ejecutar `bash comprobar.sh` (solo lee). Lo que ya este, se deja y se avisa.
3. Instalar **skilspector primero**: sirve para escanear lo demas antes de instalarlo.
4. Instalar ponytail y lemo-opuscar.
5. FreeLLMAPI (preguntar chip: arm64 o x64).
6. agent-reach (leer antes su docs/install.md y contar que hara).
7. Qwen-MM-Plugins: leer install.sh, `--dry-run`, empezar solo por `core`.
8. Integrar Qwen con "el otro" (aclarar cual).

## Reglas
- Claves (DASHSCOPE_API_KEY y demas): nunca por el chat; las pone el usuario en su terminal.
- No mandar datos privados de Puentes a servicios externos (Qwen/Alibaba).
- Al terminar, informar de cada pieza: instalada ahora, ya estaba, o fallo (con error exacto).
- No dar nada por bueno sin verlo funcionar.
