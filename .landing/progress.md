# Progreso: Navares Winter Fest 2027

Actualizado: 2026-12-12 · Paso actual: 5 QA · Siguiente acción: `landing-disenador` arregla la cabecera sobre el contenido y su contraste sobre el velo; luego `/landing-qa` (checks de awwwards, crítico nuevo, jury, tester). El paso 2 lo hace otro hilo con el conector de Higgsfield.

| Paso | Estado | Producido | Abierto |
|---|---|---|---|
| 1 Dirección | hecho | `DESIGN.md` (concepto "El deshielo"), referencias en el brief, `.landing/marketing-paso1.md` | referencias y concepto elegidos por Claude por delegación; Vicente puede cambiarlos |
| 2 Media | en curso | | lo hace otro hilo en esta carpeta con el conector de Higgsfield (prueba ilimitada); no se gastan créditos del CLI |
| 3 Build | hecho | Astro en `src/` (portada, deshielo, line-up, el día, barra, entradas, pie, barra móvil, 404), `src/data/site.ts`, fotos en `src/assets/dj/`, `pnpm build` sin errores | isla y OG provisionales hasta el paso 2; la frase del deshielo la cambió `stop-slop` |
| 4 Motion | hecho | Lenis en toda la página (lerp 0.1, anclas 0,6 a 1,3 s interrumpibles), estados pulsados, hover solo con puntero fino, áreas seguras, `P_OPEN` 0,8; FPS de scroll 274 escritorio y 101 a 199 móvil estrangulado | probar en un teléfono real (hover pegado, `:active` de la píldora al empezar un scroll); `/review-animations` es del usuario |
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
| 4 | `animate` | ejecutada: viaje de anclas, `:active`, cortina del line-up |
| 4 | `choreograph` | ejecutada: tabla por grupo, escalonado no uniforme en los nombres |
| 4 | `mobile-native` | ejecutada: hover pegado, tap, áreas seguras, canvas con la barra del navegador |
| 4 | `animation-performance` | no aplicable: `shoot.mjs` da 213 a 278 FPS en escritorio y 101 a 199 en móvil estrangulado |
| 5 | `awwwards` (Fase 4) | pasada 1 hecha: shoot, audit y crítico nuevo (7,0); pasada 2 pendiente |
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
Checks del lead, pasada 1 (2026-12-12, `.shots/cabecera`): audit 0 FAIL 0 WARN; shoot 0 errores, sin overflow, axe serias 0, foco visible, noHoverChange 0, FPS 280/206, LCP móvil 2836 ms (falla), CLS 0,009.
Crítico a ciegas (`landing-critico`, pasada 1): 7,0 (Design 7, Usability 7, Creativity 7, Content 7). Lee la idea como "isla que se rompe en esquirlas", pero el deshielo no se entiende sin la 404. Once arreglos enviados a `landing-disenador`.
Jury: no ejecutado
