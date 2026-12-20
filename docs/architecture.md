# Arquitectura

Cómo está armado el sitio hoy y cómo se prevé que crezca hacia un stack MERN (MongoDB, Express, React, Node). Para colaborar con tu perfil no necesitás leer esto: alcanza con la [guía para integrantes](../CONTRIBUTING.md).

## Hoy: una SPA estática y un servidor que todavía no se usa

El repositorio es un monorepo con *npm workspaces*: `client/` (el sitio) y `server/` (la API). Los comandos de la raíz (`npm run dev`, `build`, `lint`…) reenvían al workspace correspondiente.

**Sitio (`client/`).** React 19 + Vite + React Router. `vite build` genera archivos estáticos y Vercel los publica (con *Root Directory* `client`); `client/vercel.json` redirige todas las rutas a `index.html`.

**Servidor (`server/`).** Express + Mongoose: `GET /api/health` y el modelo `Member`. Todavía no lo consume el sitio. Está desplegado en Render (ver *Despliegue del servidor*).

```
client/src/
├── main.jsx, App.jsx         Arranque y rutas
├── pages/                    Una página por ruta (Home, About, Team, Member, Join…)
│   └── profiles/             Cómo se elige el perfil de /team/<slug>
├── components/               Piezas compartidas (Header, Footer, TeamCard, Avatar…)
├── data/
│   ├── memberSchema.js       Forma y reglas de los datos de un integrante
│   └── team.js               Carga a los integrantes (ver abajo)
├── members/<slug>/           Todo lo de cada integrante, en su carpeta
├── config.js                 Correo, enlaces externos, menú
└── styles.css                Estilos y tema claro/oscuro del sitio
client/scripts/              Utilidades de Node (validar y crear integrantes)

server/
├── src/app.js, index.js      La app de Express y el arranque (lee MONGODB_URI y PORT del entorno)
├── src/models/Member.js      El modelo de Mongoose; reutiliza las reglas de memberSchema.js
├── src/members-source.js     Lista y carga las carpetas de integrantes (lo usan el seed y las pruebas)
├── scripts/seed.js           Copia los integrantes del repositorio a la base (npm run seed)
└── test/                     Pruebas con node:test (los integrantes reales deben ser válidos)
```

### Los integrantes

Cada integrante es una carpeta en `client/src/members/<slug>/`. Nada se registra a mano:

- **Datos:** `client/src/data/team.js` descubre `client/src/members/*/member.js` con `import.meta.glob`, valida en desarrollo, completa los campos opcionales (`normalizeMember`) y ordena (grupo, `order`, nombre).
- **Foto:** `photo.<ext>` en la carpeta; `team.js` le asigna su URL a `member.photo`.
- **Perfil propio:** `client/src/pages/profiles/index.js` descubre `client/src/members/*/Profile.jsx` y lo carga de forma diferida (`lazy`). `Member.jsx` usa ese componente si existe y, si no, `DefaultProfile.jsx`.
- **Carpetas con `_`** (la plantilla) se ignoran.

La razón de este diseño es que **agregar o editar un integrante nunca toca archivos compartidos**, lo que evita conflictos de merge entre pull requests de distintas personas.

### Validación

`npm run check:members` (`client/scripts/check-members.js`) revisa todas las carpetas con las reglas de `memberSchema.js`, además de cosas del sistema de archivos que el esquema no ve (mayúsculas en nombres, peso y formato de la foto, archivos sueltos). Corre en el CI y antes de cada `build` (`prebuild`), así que un integrante con datos inválidos no llega a publicarse.

`npm run new-member -- <slug> [--custom]` (`client/scripts/new-member.js`) crea una carpeta nueva a partir de `client/src/members/_template/`.

### Tema claro/oscuro

Las variables de color viven en `:root` de `styles.css` con `light-dark(claro, oscuro)`. `<html data-theme>` fuerza un tema (lo escribe `ThemeToggle.jsx` y lo aplica un script de `index.html` antes de pintar); sin él se sigue al sistema. Los perfiles propios quedan fuera del tema del sitio. Los perfiles estándar sin `theme` lo heredan.

## Hacia MERN

La separación que importa para crecer ya está hecha:

| Hoy | Mañana |
|---|---|
| `client/src/data/team.js` es **el único módulo** que sabe de dónde salen los integrantes; las páginas solo usan `TEAM`, `GROUPS` y `getMember` | Cambiar su implementación por llamadas a la API, sin tocar las páginas (que pasarán a manejar un estado de carga) |
| `memberSchema.js` define y valida un integrante, y es JavaScript puro | Base del modelo de Mongoose y de la validación del backend |
| Un integrante es un objeto plano (`slug`, `name`, `group`, …) | Es la forma natural de un documento de MongoDB |

Camino sugerido, en este orden:

1. **Backend** (hecho). `server/` con Express y Mongoose, y un modelo `Member` que reutiliza las reglas de `memberSchema.js`. El repositorio pasó a *npm workspaces* (`client/` y `server/`) en el mismo PR.
2. **Migración de contenido** (hecho). `npm run seed` lee `client/src/members/*/member.js`, valida todos con el modelo `Member` y los guarda en la colección, así los datos actuales pasan a la base sin reescribirse. Se puede correr las veces que haga falta: pisa cada integrante por su `slug` y nunca borra. Con `npm run seed -- --dry-run` solo informa qué haría. Las fotos todavía no se copian. **Hasta que haya cuentas (paso 4), el repositorio es la fuente de verdad** y la base es una copia; desde ese paso el seed no debe volver a correrse sobre la base, porque pisaría lo que cada persona edite.
3. **API.** `GET /api/team` y `GET /api/team/:slug`. El servidor ya las responde (hecho, ver "API" más abajo); falta que el frontend reemplace la carga de `team.js` por esas llamadas (por ejemplo con los *loaders* de React Router).
4. **Cuentas.** Registro e inicio de sesión, con un usuario asociado a un integrante. Cada persona edita sus datos desde un formulario (con foto subida a un almacenamiento de archivos) y el flujo de pull request deja de ser necesario para eso.
5. **Perfiles propios.** Son **código** (componentes de React), no datos, así que seguirán entrando por pull request en `client/src/members/<slug>/Profile.jsx`, enlazados por `slug` con el documento de la base. Una vez que haya cuentas, se podría revisar si limitarlos o moverlos a otro esquema.

Decisiones tomadas:

- **Dónde corre el backend.** Como un servidor Node normal (Express), no como funciones de Vercel: Express y Mongoose están pensados para un proceso siempre activo con su pool de conexiones. El frontend sigue en Vercel. Al desplegar, `client/vercel.json` debe dejar fuera `/api/*` de la redirección a `index.html`. Mientras todo sea gratuito, el servidor puede ir en el plan gratis de cualquier hosting Node.
- **Cambiar de proveedor debe ser cambiar una variable.** El servidor toma todo de variables de entorno (`MONGODB_URI`, `PORT`) y no usa funciones propias de ningún proveedor (nada de Atlas Search, Vercel KV o Blob).
- **Dónde van los secretos.** El repositorio es público y `client/.env` está versionado porque solo tiene `VITE_SITE_URL`, que es pública. Las claves de la base o de sesiones nunca van ahí: se guardan en `server/.env.local` (ignorado por git; el modelo está en `server/.env.example`) y en las variables de entorno del hosting.

### API

El servidor responde, solo lectura y siempre en JSON:

| Pedido | Respuesta |
|---|---|
| `GET /api/health` | `{"ok":true,"db":"connected"}`, o 503 si no hay conexión con la base |
| `GET /api/team` | 200, una lista con todos los integrantes, en el orden de `/team` (coordinadores según el art. 8, después por nombre) |
| `GET /api/team/:slug` | 200, un integrante; 404 `{"error":"not_found"}` si no existe o si el `slug` no es válido |

- **Forma de un integrante.** Es la de `normalizeMember` en `client/src/data/memberSchema.js`, la misma que usa el sitio: los campos opcionales que faltan vienen en `null`. No se muestra nada propio de MongoDB (`_id`, `__v`, fechas). `photo` es siempre `null` hasta que las fotos pasen a la base: mientras tanto el sitio las sigue tomando del repositorio por `slug`.
- **Errores.** Cualquier ruta `/api/...` desconocida da 404 `{"error":"not_found"}`. Si la base no responde, 503 `{"error":"unavailable"}`. Cualquier otra falla da 500 `{"error":"server_error"}`, sin detalles (quedan en el log del servidor).
- **Tests sin base de datos.** `createApp` recibe de dónde leer los integrantes (`server/src/member-store.js` lee de MongoDB). `npm test` usa una copia en memoria hecha con los integrantes reales, así que el CI no necesita `MONGODB_URI`.
- **Todavía no la usa el sitio.** Hasta que haya cuentas el repositorio es la fuente de verdad (ver paso 2) y la API devuelve lo mismo que el sitio ya tiene. Hay que resolver antes el servidor dormido (ver "Despliegue del servidor").

### Despliegue del servidor

El servidor corre en **Render**, como *Web Service* del plan gratis, en `https://cslua-api.onrender.com`. La cuenta es del correo del club. Render se conecta al repositorio a través de la cuenta de GitHub de un administrador de `cslua-py` (una organización de GitHub no tiene login propio) con la app de Render instalada solo en `website`: si esa persona deja de ser administradora, otra tiene que reconectar el servicio.

| Ajuste en Render | Valor |
|---|---|
| Repositorio y rama | `cslua-py/website`, `main` |
| Región | Virginia (US East) |
| Root Directory | vacío: el modelo importa `client/src/data/memberSchema.js`, que está fuera de `server/` |
| Build Command | `npm ci -w server` |
| Start Command | `npm start -w server` |
| Instance Type | Free |
| Health Check Path | `/api/health` |
| Variables de entorno | `MONGODB_URI` (contraseña codificada, ver abajo) y `NODE_VERSION=22`, la misma versión que usa el CI. `PORT` la define Render |
| Auto-Deploy | *After CI Checks Pass*, con filtros: `server/**`, `client/src/data/memberSchema.js`, `package.json` y `package-lock.json`. Un cambio que solo toca `client/` no redespliega el servidor |

- **Plan gratis.** Después de 15 minutos sin pedidos el servicio se duerme y el siguiente pedido tarda en despertarlo: Render dice que alrededor de un minuto, y la medición del 2026-12-19 dio 17,7 s (los pedidos siguientes, 0,4 s). Mientras nada use la API no importa; hay que resolverlo antes de que el sitio dependa de ella.
- **Atlas.** Los hosts gratis no tienen IP fija, así que *Network Access* de Atlas permite `0.0.0.0/0`. La protección es la contraseña de `cslua-app`, que debe ser larga y aleatoria, y ese usuario solo tiene `readWrite` sobre la base `cslua`.
- **Rotar la contraseña.** En Atlas: *Database Access*, usuario `cslua-app`, *Edit Password*. Después actualizá `MONGODB_URI` en `server/.env.local` y en Render (*Environment*). En la URI la contraseña va **codificada** (por ejemplo, `@` se escribe `%40`): usá la cadena de *Connect* de Atlas o `encodeURIComponent`. La variable lleva solo la URI, sin `MONGODB_URI=` ni comillas.
- **Redesplegar a mano.** En Render: *Manual Deploy*, *Deploy latest commit*. Sirve también después de cambiar una variable de entorno.
- **Comprobar que anda.** `GET /api/health` responde `{"ok":true,"db":"connected"}`, o 503 si no hay conexión con la base.

Decisión que queda para su momento:

- **Dónde viven las fotos** cuando dejen de ser archivos del repositorio.
