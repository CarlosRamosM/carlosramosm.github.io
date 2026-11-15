# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dos audiencias, ambas confirmadas como prioritarias:

- **Reclutador / hiring manager técnico.** Llega desde LinkedIn o un CV y decide en menos de un
  minuto si Carlos merece una entrevista. Escanea: seniority, stack, años, tipo de empresa.
  No lee ensayos.
- **Ingeniero par / tech lead.** Llega por un artículo o un repositorio y juzga la profundidad
  técnica. Se queda solo si el contenido aguanta lectura.

La home debe convencer al primero sin aburrir al segundo; blog y proyectos sostienen la
credibilidad ante el segundo.

## Product Purpose

Sitio personal de Carlos Ramos Montoya (`carlosramosm.dev`): portafolio profesional y blog
técnico en una sola propiedad. Éxito = un reclutador entiende el perfil en la primera pantalla y
un ingeniero par encuentra material que merece ser leído y compartido.

## Positioning

**Referencia técnica del equipo.** El eje no es "sé muchas tecnologías" sino el rol que ha
ocupado en casi todos sus equipos: diseñar APIs *contract-first*, documentar decisiones con ADRs,
y hacer code review a equipos de 6–10 desarrolladores. El valor es elevar al equipo y dejar
decisiones trazables, no solo entregar código. Un portafolio de backend genérico no puede
reclamar esto con evidencia.

## Operating Context

- Trayectoria real: 20+ años (inicio enero 2006), de aplicaciones de escritorio en Java y SOA
  (Struts, EJB) a microservicios con Spring Boot en AWS y Google Cloud.
- Sectores: banca, pagos, e-commerce (Mercado Libre) y aerolíneas.
- Prácticas que son parte factual del perfil: diseño contract-first con OpenAPI, ADRs,
  modernización de legacy, code review, pruebas y resiliencia.
- Stack declarado: Java, Spring Boot, REST / GraphQL, OpenAPI, Microservicios, PostgreSQL,
  Redis, Kafka, AWS, GCP, Docker.

## Capabilities and Constraints

- **Sitio estático en GitHub Pages** con dominio propio (`CNAME` → `carlosramosm.dev`).
  Sin backend, sin runtime, sin formularios con servidor. El contacto es `mailto:` más enlaces
  a redes.
- **Sin tracking ni terceros.** Nada de analytics ni scripts externos; las fuentes van
  self-hosted vía `@fontsource` y no se cargan desde un CDN.
- Codebase existente: Astro 7 (Node ≥ 22.12), content collections `blog` y `proyectos`
  (`src/content.config.ts`), `mermaid` para diagramas en artículos, tema claro/oscuro
  conmutable.
- Las colecciones excluyen por patrón los archivos con prefijo `_`, que son borradores.
- Toda la copy actual está en español. **Undecided:** si el sitio se compromete a español
  exclusivamente o si habrá versión en inglés más adelante. No se asumió ninguna de las dos.

## Brand Commitments

- Nombre: Carlos Ramos Montoya. Rol declarado: Senior Backend Engineer.
- Marca verbal del sitio: `carlosramosm.dev` (usada como logotipo textual en el header).
- Correo profesional: `contacto@carlosramosm.dev`.
- Redes: LinkedIn (`carlosramosmontoya`), GitHub (`CarlosRamosM`), GitLab (`CarlosRamosM`).
- Fotografía de retrato real disponible en `public/foto.jpg`.
- **Undecided:** la copy actual del hero incluye una referencia de cultura pop (la ética de
  trabajo de "Samsan Tech", de *Start-Up*). No se ha confirmado si esa nota de personalidad es
  un compromiso de voz o un resto del borrador; requiere decisión del usuario antes de
  conservarla o retirarla.

## Evidence on Hand

- **Un artículo real:** `src/content/blog/la-moda-de-sdd.md` — "SDD no inventó la disciplina:
  solo la volvió inevitable", basado en una POC propia con OpenSpec sobre el refactor de un
  controlador REST legado en Java/Spring Boot. Contenido sustancial y con opinión propia.
- **Borradores de ejemplo, no evidencia:** `_ia-en-el-desarrollo-de-software.md` y
  `_idempotencia-sin-unicidad.md` son plantillas con texto de relleno ("reemplaza con tu texto").
  No deben presentarse como trabajo real, ni contarse en cifras, ni citarse.
- **No hay proyecto real publicado todavía.** La colección `proyectos` está vacía de contenido
  verdadero y su único archivo apunta a un repo inexistente (`proyecto-x`). Cualquier diseño
  debe funcionar con cero proyectos reales y crecer después.
- No existen testimonios, logos de clientes, métricas de negocio, premios ni casos de estudio.
  No se deben inventar.

## Product Principles

1. **La evidencia manda sobre el adjetivo.** Un artículo real pesa más que una lista de
   tecnologías; si no hay prueba, no se afirma.
2. **Sesenta segundos primero, profundidad después.** La primera pantalla responde quién es y
   por qué importa; el detalle vive más abajo o en otra página.
3. **Diseñar para la escasez de contenido.** Con un artículo y cero proyectos, el sitio debe
   verse intencional y no vacío, y seguir funcionando cuando haya veinte.
4. **Cero dependencias en tiempo de ejecución.** Estático, self-hosted, sin terceros: es un
   compromiso de producto, no una limitación a esquivar.
5. **Mostrar el criterio, no solo el resultado.** Contract-first, ADRs y code review son el
   posicionamiento; el sitio debe dejar ver cómo piensa, no solo qué usa.

## Accessibility & Inclusion

Compromiso ya presente en el código y a preservar: tema claro y oscuro conmutable con
`color-scheme` declarado, y acento de color elegido explícitamente para cumplir contraste AA
sobre fondo claro (`src/styles/theme.css`). Sin requisito de estándar formal establecido por
el usuario más allá de esto.
