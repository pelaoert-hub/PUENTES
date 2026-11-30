# Instalar FreeLLMAPI (para cuando tengas el ordenador)

Qué es: un programa que corre en tu ordenador y junta los planes gratuitos de
muchos proveedores de IA en una sola dirección compatible con OpenAI.
Proyecto: https://github.com/tashfeenahmed/freellmapi (licencia MIT; el propio
proyecto dice que es para experimentación personal).

Estos pasos salen de la documentación oficial
(docs/en/install/01-install.md). No se han probado en ejecución.

## Elige UNA forma

### A) Windows: la más fácil
Instala desde la Microsoft Store:
https://apps.microsoft.com/detail/9PBN6G8K2B7F
No pide usuario ni contraseña. La clave se copia desde el icono de la bandeja
(Copy Key).

### B) Mac
Descarga el .dmg desde https://github.com/tashfeenahmed/freellmapi/releases/latest
- Apple Silicon (M1, M2...): el `arm64`
- Intel: el `x64`
Necesita macOS 12 o superior.

### C) Linux, Mac o Windows con WSL, con Docker
Necesitas Docker instalado. Un solo comando:

    curl -fsSL https://freellmapi.co/install.sh | bash

Crea la carpeta `~/freellmapi`, genera la clave de cifrado y arranca el
contenedor. Si prefieres leer el script antes de ejecutarlo:
https://freellmapi.co/install.sh

### D) Sin Docker (necesitas Node.js 20 o superior)

    git clone https://github.com/tashfeenahmed/freellmapi.git
    cd freellmapi
    npm install
    ENCRYPTION_KEY="$(node -e 'console.log(require("crypto").randomBytes(32).toString("hex"))')"
    printf "ENCRYPTION_KEY=%s\nPORT=3001\n" "$ENCRYPTION_KEY" > .env
    npm run dev

En este modo el panel se abre en http://localhost:5173 (no en el 3001).

## Después de instalar

1. Abre http://localhost:3001 (o el puerto de arriba).
2. Si es instalación de servidor (Docker o Node), crea la cuenta con correo y
   contraseña. En la app de escritorio no hace falta.
3. En la página **Keys**, añade la clave de cada proveedor que uses.
4. En **Fallback Chain**, ordena los proveedores como prefieras.
5. Copia la **clave unificada** (empieza por `freellmapi-`). Esa es la que
   pones en tus programas en lugar de las claves de cada proveedor.
6. La dirección para tus programas es `http://localhost:3001/v1`.

## Cosas a tener en cuenta

- Guarda el archivo `.env` y no lo subas a ningún sitio: la
  `ENCRYPTION_KEY` protege tus claves. Si la pierdes, las claves guardadas
  no se pueden recuperar.
- Por defecto solo se puede entrar desde el propio ordenador. No abras el
  acceso a la red (`HOST_BIND=0.0.0.0`) salvo en una red de confianza.
- Para actualizar con Docker: `docker compose pull && docker compose up -d`.
- Para quitarlo del todo con Docker:
  `docker compose down -v` y borrar `~/freellmapi`.
- Contraseña olvidada (servidor): en la pantalla de acceso, "Forgot
  password?"; el código sale en el registro (`docker compose logs -f freellmapi`).

## Qué NO está comprobado

- No he podido ejecutarlo, así que no sé si arranca sin problemas en tu equipo.
- El nombre exacto del modelo a usar en tus programas: míralo en el panel.
