# Playbook: Navares Winter Fest 2027

## Lead y por qué
`awwwards`. El tipo es un lanzamiento o campaña (fila 1.4 de la tabla de routing.md): una fiesta de
una noche que tiene que entrar por los ojos y llevar a comprar la entrada.

## Skills instaladas (kit 1.5.0)
| Skill | Grupo | Quién la lanza |
|---|---|---|
| `awwwards` | lead-awwwards | agente o usuario |
| `jury` | qa | agente o usuario |
| `stop-slop`, `playwright-cli`, `grilling`, `find-skills` | core | agente o usuario |
| `grill-me` | core | solo el usuario |
| `impeccable` | iterate | agente o usuario (aquí, solo si el usuario la nombra) |
| `animate`, `choreograph`, `animation-performance`, `emil-design-eng`, `mobile-native` | motion | agente o usuario |
| `review-animations` | motion | solo el usuario |
| `improve-animations`, `find-animation-opportunities`, `remove-animations` | motion-upkeep | agente o usuario |
| `animation-vocabulary`, `apple-design` | craft | agente o usuario |
| `prototype`, `learn-taste`, `ask-emil` | craft | solo el usuario |
| `higgsfield-generate`, `higgsfield-product-photoshoot`, `higgsfield-soul-id`, `higgsfield-brandkit`, `higgsfield-marketplace-cards`, `higgsfield-youtube-thumbnail`, `higgsfield-faceless-video` | higgsfield | agente o usuario |
Biblioteca `marketing` (203 skills) en `.claude/library/marketing/`: solo la lee María.

## Fases en este proyecto
**Build.** `awwwards` solo, desde su Fase 0, leyendo `.landing/brief.md` en vez de preguntar. Stack
Astro + Tailwind 4 + pnpm (el de la web de la Tapa), con GSAP y Lenis; OGL solo para la capa de
nieve. Escribe Brief, Concept y System en `DESIGN.md`. Contenido en `src/data/site.ts`. Una sola
página más el 404. `stop-slop` sobre todos los textos antes del primer QA. No se carga Impeccable.
Una elección de diseño que no se resuelva con palabras: el usuario lanza `/prototype`.

**Motion.** El motor de `awwwards` y el verbo de movimiento del Concept Card. `animate` y
`choreograph` deciden cada animación y cada grupo (si se anima, curva, duración, solape, salida).
`emil-design-eng` y `apple-design` como referencia para press, hover e interrupción.
`mobile-native` antes de la prueba en móvil. `animation-performance` cuando `shoot.mjs` dé pocos
FPS al hacer scroll. `improve-animations`, `find-animation-opportunities` y `remove-animations`
solo como auditoría de una página ya hecha; lo que propongan se construye con `animate`/`choreograph`.

**Media.** `landing-imagen` genera con Higgsfield exactamente las filas del bloque "Generado" del
brief: el bucle de la portada (clip, `higgsfield-generate`, Seedance), su imagen fija, los fondos de
hielo y la imagen para redes, a partir de `public/cartel/cartel.jpeg`. No hay producto ni caras:
`higgsfield-product-photoshoot` y `higgsfield-soul-id` no tienen trabajo aquí. `higgsfield-brandkit`
no se usa: la identidad es el cartel. Los archivos van a `src/assets/generated/` (o `public/video/`
para el vídeo) y se apuntan en el brief como "generado"; los coloca `awwwards`. Las fotos de los DJs
se copian optimizadas desde `material/dj/` a `src/assets/dj/` (`pnpm fotos`); los originales no se versionan.

**QA.** 1) `shoot.mjs --crawl --nav` y `audit.mjs` de `awwwards` sobre el build de producción
(`pnpm build` y `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4400`), dos pasadas
como mínimo, cada una con un crítico nuevo (`landing-critico`). 2) `jury` sobre el build, con
`landing-critico` como su crítico. 3) `landing-tester` con `playwright-cli`: el botón de compra
lleva a Fourvenues, móvil a 390, movimiento reducido.

**Iterate.** Impeccable solo si el usuario la nombra (`/landing-iterate`, "usa impeccable").
Primera vez: `init` con el brief. Después, los checks de `awwwards` otra vez.

**Learn.** Al final de una sesión con correcciones de diseño, el usuario lanza `/learn-taste`.

## Flujo
| Paso | Empieza cuando | Hecho cuando | Para por el usuario | Lo hace |
|---|---|---|---|---|
| 1 Dirección | existe el brief | Concept Card de `awwwards` en `DESIGN.md` | qué referencias entran en el brief; cuál de los tres conceptos de `awwwards` | sesión principal; antes, `landing-referencias` (el brief no tiene referencias elegidas) |
| 2 Media | paso 1 hecho | cada fila de "Generado" es un archivo en su ruta, con su imagen fija de respaldo | lo que gaste créditos (fuera de la prueba ilimitada) | `landing-imagen` |
| 3 Build | paso 1 hecho | `awwwards` da la página por construida | una elección de diseño que no se resuelve con palabras (`/prototype`); instalar una dependencia | `landing-disenador` |
| 4 Motion | página construida | capa de movimiento puesta y los checks de `awwwards` siguen pasando | nada | `landing-motion` |
| 5 QA | pasos 2 a 4 hechos | checks de `awwwards` a su listón, `jury` puntuado sobre build de producción, arreglos hechos o listados | qué hallazgos abiertos se aceptan | sesión principal con `landing-critico` y `landing-tester` |
| 6 Iterar | el usuario pide un cambio tras QA | cambio hecho y checks repetidos | Impeccable, siempre por nombre | sesión principal |
| 7 Entrega | el usuario dice que está bien | desplegado en Vercel en el dominio del brief y el botón de compra probado en la URL real | el despliegue y todo lo que publica | sesión principal; git con `landing-git` |

Los pasos 2 y 3 pueden ir en cualquier orden o mezclados. **Ojo:** la prueba ilimitada de
Higgsfield caduca el 13 de diciembre de 2026, así que el paso 2 va justo después del 1, o en
paralelo si el 1 se alarga.

**Las skills asignadas son obligatorias.** Cuando este playbook da a una skill un trabajo en un
paso, ese trabajo se hace con esa skill, siempre, lo haga quien lo haga: el agente del paso o la
sesión principal. "Hecho con la skill" es: cargarla con la herramienta Skill, leer su SKILL.md y
seguir su procedimiento, sus scripts y sus checks para ese trabajo. Nada la sustituye: ni scripts
propios, ni revisión propia, ni lo que se recuerde de la skill, ni "ya hice el equivalente". Leerla
sin hacer lo que dice no es usarla. Una skill con condición es obligatoria en cuanto la condición se
cumple; si no se cumple, se anota con la evidencia en `progress.md`. Una skill cuyo script falla
sigue al mando: se arregla lo que se pueda, el resto se hace a mano como describe, y se anota.

### Skills que exige cada paso
- **1 Dirección:** `awwwards` (Fases 0, 1 y 2).
- **2 Media:** `higgsfield-generate` para cada fila de "Generado".
- **3 Build:** `awwwards` (Fase 3); `stop-slop` sobre todos los textos antes del QA.
- **4 Motion:** `animate` y `choreograph` para cada animación y grupo; `mobile-native` antes de la
  prueba en móvil; `animation-performance` cuando `shoot.mjs` dé pocos FPS de scroll.
- **5 QA:** `awwwards` (Fase 4: `shoot.mjs`, `audit.mjs`, crítico nuevo); `jury`; `playwright-cli`.
- **6 Iterar:** `impeccable`, solo cuando el usuario la nombra.
- **7 Entrega:** `awwwards` (Fase 5, `references/ship.md`).

### Skills que solo puede lanzar el usuario
| Skill | Su momento |
|---|---|
| `/prototype` | paso 3, cuando una elección de diseño hay que verla |
| `/review-animations` | tras el paso 4, como segunda mirada al movimiento |
| `/learn-taste` | al final de una sesión con correcciones de diseño |
| `/ask-emil` | cuando el usuario quiera esa opinión sobre una duda de diseño |
| `/grill-me` | antes del paso 1, si quiere poner a prueba el brief |

## Delegación
| Agente | Paso | Modelo · esfuerzo |
|---|---|---|
| `landing-disenador` | 3 | fable · high |
| `landing-motion` | 4 | fable · high |
| `landing-imagen` | 2 | fable · high |
| `landing-referencias` | antes del 1, y a petición | opus 5.6 · high |
| `landing-tester` | 5 | sonnet · medium |
| `landing-critico` | 5, y tras cada Iterar | opus 5.6 · high |
| `landing-marketing` (María) | consulta | opus 5.6 · high |
| `landing-git` (Gema) | git | haiku · medium |
| `landing-conflictos` (Gloria) | conflictos | sonnet · high |

- La sesión principal lleva el flujo y es la única que edita `.landing/progress.md`; ningún agente
  marca un paso como hecho.
- Un agente no pregunta ni lanza agentes: vuelve con la pregunta o con el encargo para otro agente,
  la sesión principal pregunta al usuario o lo lanza, y devuelve la respuesta al mismo agente.
- En QA, `landing-critico` recibe solo el brief de crítico de
  `.claude/skills/awwwards/references/quality-bar.md` (o el de `.claude/skills/jury/references/quality-bar.md`
  para `jury`) y las rutas de las evidencias: ni brief, ni `DESIGN.md`, ni código.
- **María (Marketing)**, `landing-marketing`, lee `.claude/library/marketing/`: antes del paso 1 si
  Comprador, Competencia u Objetivo se quedan cortos (aquí lo están: competencia y cifra abiertas),
  en el paso 3 con el brief de SEO y conversión (title, description, JSON-LD de evento, texto del
  botón), en el paso 7 con el lanzamiento (las primeras publicaciones en Instagram).
- **Gema (Git)**, `landing-git`, hace cada operación de git que cambia estado; **Gloria
  (Conflictos)**, `landing-conflictos`, resuelve conflictos y devuelve a Gema. La rama que despliega
  es `main`: nada llega a ella sin la palabra del usuario.

## Precedencia
1. Lo que dice el usuario en la sesión.
2. `.landing/brief.md`.
3. `awwwards`, para todo lo de la página: estructura, textos, paleta, tipografía, movimiento y sus checks.
4. Las skills de apoyo informan, revisan y producen material; nunca anulan al lead.

## Propiedad de archivos
- `.landing/brief.md`: `landing-init`; solo se cambia con la palabra del usuario.
- `DESIGN.md`: de `awwwards` (Brief, Concept, System); no se pasa `/impeccable document` sin preguntar.
- `PRODUCT.md`: de Impeccable (`init`), solo con datos del brief, si algún día se usa.

## Diferencias encontradas
- `awwwards` pide como mínimo una página interior además de la portada y el 404. El brief pide una
  sola página: manda el brief (una página más el 404). Anotado en el brief.
- Las skills `higgsfield-*` usan el CLI `higgsfield`. El CLI de este equipo tiene 10 créditos y la
  prueba ilimitada del usuario solo vale por el conector MCP de Higgsfield, hasta el 13 de diciembre
  de 2026 (modelos ilimitados: Nano Banana Pro/2.1/2, Seedream 5.0 Pro, GPT Image 2/2.5/2.6 a 2K,
  Seedance 2.0 Std y 2.5 a 720p). Mientras dure la prueba, `landing-imagen` sigue el procedimiento
  de `higgsfield-generate` (modelo, prompt, parámetros) pero envía los trabajos por el conector MCP;
  si el conector no está en la sesión, vuelve y lo dice.
- `higgsfield-generate` dice no estimar costes; aquí manda el flujo: antes de gastar créditos se
  pregunta. Dentro de la prueba ilimitada el usuario ya dio permiso para generar.
