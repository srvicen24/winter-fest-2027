# Progreso: Navares Winter Fest 2027

Actualizado: 2026-12-12 · Paso actual: 4 Motion · Siguiente acción: `landing-motion` afina la capa de movimiento y el scroll suave con `animate`, `choreograph` y `mobile-native`; el paso 2 lo lanza Vicente con `/landing-media` antes del 13 de diciembre.

| Paso | Estado | Producido | Abierto |
|---|---|---|---|
| 1 Dirección | hecho | `DESIGN.md` (concepto "El deshielo"), referencias en el brief, `.landing/marketing-paso1.md` | referencias y concepto elegidos por Claude por delegación; Vicente puede cambiarlos |
| 2 Media | esperando al usuario | | la sesión de Claude Code no puede abrir sesiones ni cargar el conector; Vicente lanza `/landing-media` en escritorio antes del 13-dic-2026 |
| 3 Build | hecho | Astro en `src/` (portada, deshielo, line-up, el día, barra, entradas, pie, barra móvil, 404), `src/data/site.ts`, fotos en `src/assets/dj/`, `pnpm build` sin errores | isla y OG provisionales hasta el paso 2; la frase del deshielo la cambió `stop-slop` |
| 4 Motion | no empezado | | |
| 5 QA | no empezado | | |
| 6 Iterar | no empezado | | |
| 7 Entrega | no empezado | | |

## Skills por paso
| Paso | Skill | Estado |
|---|---|---|
| 1 | `awwwards` (Fases 0 a 2) | ejecutada: tres conceptos, elegido A "El deshielo", sistema y composición en `DESIGN.md` |
| 2 | `higgsfield-generate` | pendiente |
| 3 | `awwwards` (Fase 3) | ejecutada: scaffold, motor de engine.md con adaptador de astro.md, Archivo con font.mjs, contenido, 404, driver del deshielo; sin página interior ni transición por el brief, sin loader |
| 3 | `stop-slop` | ejecutada: 43/50, ocho frases reescritas en `src/data/site.ts` |
| 4 | `animate` | pendiente |
| 4 | `choreograph` | pendiente |
| 4 | `mobile-native` | pendiente |
| 4 | `animation-performance` | pendiente (si `shoot.mjs` da pocos FPS) |
| 5 | `awwwards` (Fase 4) | pendiente |
| 5 | `jury` | pendiente |
| 5 | `playwright-cli` | pendiente |
| 7 | `awwwards` (Fase 5) | pendiente |

## Esperando al usuario
- Lanzar `/landing-media` en una sesión de escritorio con el conector de Higgsfield antes del 13-dic-2026 (bloquea el paso 2; la página usa el cartel mientras tanto).
- Preguntas de María en `.landing/marketing-paso1.md` (no bloquean).
- Competencia y cifra objetivo de entradas (no bloquean; María puede proponer preguntas).

## Fuera de orden
- Nada.

## Últimos resultados
Checks del lead: `audit.mjs dist` estático 0 FAIL 0 WARN (2026-12-12); Fase 4 sin ejecutar
Jury: no ejecutado
