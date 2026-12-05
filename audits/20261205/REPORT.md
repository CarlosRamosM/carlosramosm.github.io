# Auditoría de seguridad: carlosramosm.dev

Fecha: 05.12.2026
Commit revisado: `a911ad2` (rama `main`) más cambios locales sin confirmar: `src/content/projects/bank-transfers.md`, `specs/` y `.github/hooks/`.
Perfil: `standard` reducido. Revisión estática hecha por una sola persona, sin sub agentes, sobre un sitio estático.

## Resumen

No encontré vulnerabilidades explotables en el código propio del sitio. No hay hallazgos de severidad crítica, alta ni media confirmados. Lo que sí hay son dependencias con avisos publicados que conviene actualizar y dos mejoras de endurecimiento.

| Id | Tipo | Severidad | Estado |
|---|---|---|---|
| F-01 | Dependencias con avisos (`npm audit`) | Baja | Corregido el 05.12.2026 (`npm audit fix`) |
| F-02 | Acciones de GitHub sin fijar por commit | Baja | Confirmado |
| F-03 | Sin Content Security Policy | Informativa | Confirmado, depende del alojamiento |
| N-01 | Cabeceras HTTP de GitHub Pages | Sin severidad | Necesita validación |

## Alcance y cómo se revisó

El sitio es estático (Astro, salida a `dist/`) y se publica en GitHub Pages con dominio propio. No tiene servidor, base de datos, formularios, cuentas ni API, así que la superficie se reduce a el código que corre en el navegador, el contenido en Markdown, las dependencias y el flujo de despliegue.

Revisé:

- Todo `src/`, `astro.config.mjs`, `package.json`, `package-lock.json`, `.gitignore` y `.github/`.
- Uso de `innerHTML`, `set:html`, `eval`, `document.write`, `fetch`, `localStorage`, enlaces externos y scripts en línea.
- Búsqueda de secretos, claves y credenciales en el código y en `public/`.
- `npm audit` contra el árbol instalado.

No ejecuté el sitio contra servicios externos ni probé el dominio publicado.

## Hallazgos

### F-01. Dependencias con avisos publicados (baja)

`npm audit` reporta 4 paquetes, todos con corrección disponible:

| Paquete | Versión instalada | Aviso | Alcanza al sitio |
|---|---|---|---|
| `astro` | 7.3.8 | XSS por inyección de atributos en nombres de etiqueta dinámicos; lectura de archivos en el endpoint de imágenes de `@astrojs/node` | No. El sitio no usa etiquetas dinámicas con entrada externa ni el adaptador Node |
| `dompurify` (vía `mermaid`) | 3.4.17 | Salto de `SAFE_FOR_TEMPLATES` | No. Mermaid corre con `securityLevel: "strict"` y el contenido de los diagramas lo escribe el autor |
| `undici` (vía `astro`) | 8.11.2 | Varios avisos de denegación de servicio y TLS | No. Solo se usa durante el build, nunca en el sitio publicado |
| `zod` (vía `astro`) | 4.6.5 | Consumo de memoria con colecciones muy grandes | No. Solo valida el frontmatter propio en el build |

Impacto: ninguno para los visitantes. El riesgo real es de cadena de suministro en la máquina de build, y es bajo.

Estado: corregido el 05.12.2026. Se ejecutó `npm audit fix`, que solo modificó `package-lock.json`; `npm audit` reporta 0 vulnerabilidades y `astro build` compila las 5 páginas sin errores. Falta confirmar los diagramas en el navegador antes de desplegar.

### F-02. Acciones de GitHub fijadas por etiqueta, no por commit (baja)

`.github/workflows/deploy.yml` usa `actions/checkout@v4`, `actions/setup-node@v4`, `actions/upload-pages-artifact@v3` y `actions/deploy-pages@v4`. Una etiqueta se puede mover. Si alguien comprometiera una de esas acciones, correría con el permiso `pages: write` e `id-token: write` del flujo.

Matiz a favor: todas son acciones oficiales de GitHub, los permisos están limitados (`contents: read`) y no hay secretos en el repositorio.

Arreglo: fijar cada acción por SHA completo, con la versión en un comentario, y activar Dependabot para `github-actions` y `npm`.

### F-03. Sin Content Security Policy (informativa)

Las páginas no declaran CSP. El sitio tiene un script en línea en `src/shared/layouts/BaseLayout.astro` que fija el tema antes del primer pintado, así que una política estricta lo bloquearía salvo que se use un hash.

No hay una ruta de inyección que hoy se aproveche, porque todo el contenido es propio y se genera en el build. Es una defensa adicional, no una corrección.

Arreglo opcional: añadir `<meta http-equiv="Content-Security-Policy">` con `default-src 'self'`, permitir ese script por hash y `style-src 'self' 'unsafe-inline'` si Astro lo requiere. Mermaid añade estilos en línea, así que hay que probarlo con los diagramas.

### N-01. Cabeceras de GitHub Pages (necesita validación)

El sitio no puede fijar cabeceras HTTP (`X-Content-Type-Options`, `Referrer-Policy`, HSTS, `frame-ancestors`) porque las pone GitHub Pages. Falta saber qué envía en producción y si HTTPS forzado está activo para el dominio propio.

Cómo validar: desde la configuración del repositorio, revisar que "Enforce HTTPS" esté marcado, y mirar las cabeceras de la respuesta publicada con las herramientas del navegador.

## Lo que se revisó y salió bien

- **Sin sumideros peligrosos con entrada externa.** `innerHTML` se usa en `src/shared/scripts/figures.ts` y `src/shared/scripts/mermaid.ts` solo con cadenas propias (rótulos "Detalle A" y plantillas fijas), y con el SVG que devuelve Mermaid. No hay `set:html`, `eval` ni `document.write`.
- **Mermaid con `securityLevel: "strict"`**, que desactiva HTML y clics dentro de los diagramas.
- **Enlaces externos** con `target="_blank"` llevan siempre `rel="noopener noreferrer"` (`Footer.astro`, `Contact.astro`, `ProjectPage.astro`).
- **`localStorage`** guarda solo la preferencia de tema y se lee dentro de `try/catch`. El valor llega a `data-theme`, que solo selecciona estilos.
- **Sin secretos.** No hay claves, tokens ni credenciales en el código ni en `public/`. `.env*` está en `.gitignore`.
- **Flujo de despliegue** con permisos mínimos, `npm ci` determinista y sin acciones de terceros.
- **Contenido Markdown** (`src/content/`) es del autor; el esquema de colecciones valida `repo` como URL.

## Observaciones de privacidad

- `cv/carlos_ramos_cv.md` contiene correo personal y teléfono. Está ignorado por git (`.gitignore:56`, regla `cv/`) y no aparece en el historial, así que no se publica. Conviene mantenerlo fuera de `public/`.
- `contacto@carlosramosm.dev` y los perfiles sociales sí se publican a propósito.

## Recomendaciones, en orden

1. Hecho: `npm audit fix` y nueva compilación (F-01).
2. Fijar las acciones por SHA y activar Dependabot (F-02).
3. Confirmar HTTPS forzado y las cabeceras reales en producción (N-01).
4. Valorar una CSP por `<meta>` cuando haya tiempo para probarla con Mermaid (F-03).

## Cobertura y límites

- Una sola pasada manual. No hubo verificación independiente de los hallazgos, ni ledger de cobertura, ni validación con `report-schema.json`.
- No revisé `node_modules/` más allá de los avisos de `npm audit`.
- No hay revisión previa para comparar.
- Esta carpeta `audits/` queda dentro del repositorio y no está ignorada por git. El informe no contiene secretos, pero decide si quieres publicarlo en un repositorio público.
