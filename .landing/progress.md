# Progreso: Navares Winter Fest 2027

Actualizado: 2026-12-16 · Paso actual: 5 QA · Siguiente acción: Astra aplica su lista B de `.shots/codex/revision-1.md` (hilo `01a27ba2…`; la pausa pasa a controlar la animación ambiental porque ya no hay vídeo); luego pasada 7 con crítico nuevo + crítica de Astra. Objetivo 8/10. Decisión pendiente de Vicente: portada sin vídeo. Pendiente de probar en un teléfono real: la píldora no se enciende al empezar un scroll con el dedo encima.

Hilos de Astra (gpt-6.3-astra, Codex CLI; se continúan con `codex exec resume <id> -m gpt-6.3-astra`): revisión `01a27ba2-0886-76b0-b792-d26b840fb2e4` (informe `.shots/codex/revision-1.md`; siguiente: aplicar la lista B en código cuando el diseñador acabe); cartel `01a27bae-79d7-72b0-9699-3dad96faaca7` (`.shots/codex/cartel/`; siguiente: apoyo y key art para la ronda 8). Si Astra está en su límite de uso, se retoman estos hilos cuando se recupere.

Ronda 8 (2026-12-16, `landing-disenador`, awwwards + choreograph + stop-slop ejecutadas): portada «cartel de cine» (dirección A de Astra) con los cuatro retratos reales, nombres en texto, rótulo SVG en el h1, «Y con» y compra; Anton para display, Archivo para texto, paleta `#031127` / `#62e5ff`, fotos en tratamiento frío; la isla del cartel es la que viaja y se rompe; line-up como ficha de prensa; entrada en CSS en el verbo. Vídeo de portada retirado (era el LCP de 4,3 s): LCP móvil ~1350 ms, escritorio 300 ms, CLS 0. Build 0 errores, audit 0 FAIL 0 WARN, axe 0, 58/60 fps. Abierto: «Y con» bajo el pliegue a 375×667 y 320×568; `scripts/compone-cartel.mjs` lee capas de `.shots/` (fuera de git); archivos sin uso (MP4, pósteres, cursiva). Evidencia: `.shots/pasada8-vuelta/`.

Ronda 7 (2026-12-16, `landing-disenador`, awwwards + choreograph + stop-slop ejecutadas): transición 404 ↔ inicio con ClientRouter (esquirla ↔ isla, sin intro repetida, reducido sin animación, vigía de 6,5 s); pie con grieta y esquirla, sin desborde (`overflow-x: clip`); compra de cabecera y barra móvil «nunca falta una entera»; retratos más claros; fila de la Tapa. A medias y aparcado por la ronda 8: relevo de la isla y portada móvil. Abierto: LCP móvil ~4300 ms (antes 816) por la portada móvil nueva; se resuelve en la ronda 8. Build 0 errores, audit 0 FAIL 0 WARN, axe 0. Evidencia en `.shots/pasada7-vuelta/`. Revisión de Astra: `.shots/codex/revision-1.md`.

| Paso | Estado | Producido | Abierto |
|---|---|---|---|
| 1 Dirección | hecho | `DESIGN.md` (concepto "El deshielo"), referencias en el brief, `.landing/marketing-paso1.md` | referencias y concepto elegidos por Claude por delegación; Vicente puede cambiarlos |
| 2 Media | hecho (2026-12-13) | `src/assets/generated/isla-recortada.png`, `hero-poster-16x9.jpg`, `hero-poster-9x16.jpg`, `fondo-hielo-1.jpg`, `-2.jpg`, `-3.jpg`, `og-base.jpg`; `public/video/hero-loop-16x9.mp4` y `hero-loop-9x16.mp4`. Conector MCP de Higgsfield, prueba ilimitada, 0 créditos (saldo 10). Detalle en el brief | reconstruir (`pnpm build`) y que el QA mire la portada y el deshielo con los medios reales; las imágenes fijas son de 720p (el primer fotograma del bucle); la imagen para redes sale del fotograma clave 16:9 |
| 3 Build | hecho | Astro en `src/` (portada, deshielo, line-up, el día, barra, entradas, pie, barra móvil, 404), `src/data/site.ts`, fotos en `src/assets/dj/`, `pnpm build` sin errores | isla y OG provisionales hasta el paso 2; la frase del deshielo la cambió `stop-slop` |
| 4 Motion | hecho | Lenis en toda la página (lerp 0.1, anclas 0,6 a 1,3 s interrumpibles), estados pulsados, hover solo con puntero fino, áreas seguras, `P_OPEN` 0,8; FPS de scroll 274 escritorio y 101 a 199 móvil estrangulado | probar en un teléfono real (hover pegado, `:active` de la píldora al empezar un scroll); `/review-animations` es del usuario |
| 5 QA | no empezado | | |
| 6 Iterar | no empezado | | |
| 7 Entrega | no empezado | | |

## Skills por paso
| Paso | Skill | Estado |
|---|---|---|
| 1 | `awwwards` (Fases 0 a 2) | ejecutada: tres conceptos, elegido A "El deshielo", sistema y composición en `DESIGN.md` |
| 2 | `higgsfield-generate` | ejecutada (2026-12-13) por el conector MCP, como fija el playbook: GPT Image 2.6 para isla (fondo transparente), fotogramas clave y fondos; Seedance 2.5 720p en `omni_reference` con el mismo fotograma de inicio y fin para los bucles; comprobados alfa de la isla (RGBA, 55 % transparente, esquinas a 0), cierre del bucle, sin audio, `+faststart`. `landing-imagen` hizo la isla y dos fondos y agotó tres veces el límite de uso; el resto lo terminó la sesión del hilo de medios con el mismo procedimiento. Paso 0 de la skill (CLI) no aplicable: el CLI queda fuera de la prueba |
| 3 | `awwwards` (Fase 3) | ejecutada: scaffold, motor de engine.md con adaptador de astro.md, Archivo con font.mjs, contenido, 404, driver del deshielo; sin página interior ni transición por el brief, sin loader |
| 3 | `stop-slop` | ejecutada: 43/50, ocho frases reescritas en `src/data/site.ts` |
| 4 | `animate` | ejecutada: viaje de anclas, `:active`, cortina del line-up |
| 4 | `choreograph` | ejecutada: tabla por grupo, escalonado no uniforme en los nombres |
| 4 | `mobile-native` | ejecutada: hover pegado, tap, áreas seguras, canvas con la barra del navegador |
| 4 | `animation-performance` | no aplicable: `shoot.mjs` da 213 a 278 FPS en escritorio y 101 a 199 en móvil estrangulado |
| 5 | `awwwards` (Fase 4) | pasadas 1 a 6 hechas (7,0, 7,0, 7,5, 7,3, 7,45 y 7,6); bucle parado a la espera de Vicente |
| 5 | `jury` | pendiente |
| 5 | `playwright-cli` | ejecutada por `landing-tester` (2026-12-12): los 4 botones de compra llegan al evento de Fourvenues (las dos URLs son el mismo); cuenta atrás correcta; 390 sin desbordes; reducido sin Lenis y todo visible; 404 real; 0 errores de consola |
| 7 | `awwwards` (Fase 5) | pendiente |

## Esperando al usuario
- Preguntas de María en `.landing/marketing-paso1.md` (no bloquean).
- Competencia y cifra objetivo de entradas (no bloquean; María puede proponer preguntas).

## Fuera de orden
- Nada.

## Últimos resultados
Checks del lead, pasada 1 (2026-12-12, `.shots/cabecera`): audit 0 FAIL 0 WARN; shoot 0 errores, sin overflow, axe serias 0, foco visible, noHoverChange 0, FPS 280/206, LCP móvil 2836 ms (falla), CLS 0,009.
Crítico a ciegas (`landing-critico`, pasada 1): 7,0 (Design 7, Usability 7, Creativity 7, Content 7). Lee la idea como "isla que se rompe en esquirlas", pero el deshielo no se entiende sin la 404. Once arreglos enviados a `landing-disenador`.
Pasada 2 (`.shots/pasada2`): audit 0 FAIL; shoot 0 errores, axe 0, LCP móvil 2008 ms, CLS 0,009, FPS 223/200. Crítico nuevo: 7,0 (WPO 8, Responsive 8; Animations 6). Ya lee la idea ("rompes el hielo"). Fallo principal: a media rotura una mancha plana teal tapa la frase (`.shots/pasada2-vuelta/d-03-baja-escenario.png`). Diez arreglos enviados a `landing-disenador`.
Pasada 3 (2026-12-13, `.shots/pasada3`, con el vídeo real en la portada): audit 0 FAIL 0 WARN; shoot 0 errores, sin overflow, axe 0, foco visible, noHoverChange 0, colorOnly 0, idleMotion sí; LCP móvil 704 ms, CLS 0,004, FPS móvil 60 (escritorio 50 en GPU por software). La mancha de la rotura ya no existe (luz solo en el trazo de las grietas). Crítico nuevo: 7,5 (Design 7,5, Usability 7,5, Creativity 7,5, Content 7,5; WPO 8, Responsive 8; Animations 7, Accessibility 7). Lee la idea: "romper el hielo". Arreglos enviados a `landing-disenador`: hueco de 240 px (450 en móvil) tras el escenario; cuatro pantallas sin datos al empezar en móvil; la niebla tapa la compra de la portada sin píldora en la cabecera; frase que entra tarde (p052 vacío) y esquirlas que se apagan de golpe (p090 a p096); separadores ◆ al final de línea en "Y con"; retratos del line-up sin foco de teclado; costuras lisas entre paneles y borde duro del fondo con movimiento reducido; "Pausar el vídeo" diminuto; "FEST" pisa "/// NAVARES" en la intro; `:active` de la píldora al empezar un scroll con el dedo (iOS, Lenis escucha touchstart).
Hallazgos aceptados, no se arreglan: sin transición 404 ↔ inicio (decisión del usuario); sin precio de entrada ni foto real de la carpa (no están en "Datos que se pueden publicar"); `skipLinkFirst:false` es un falso negativo de `shoot.mjs` (busca "skip" en inglés; `k-01` muestra "Saltar al contenido" como primera parada).
Pasada 4 (2026-12-13, `.shots/pasada4`, tras los once arreglos de la 3 hechos por `landing-disenador` con `awwwards`, `mobile-native` y `choreograph`): audit 0 FAIL 0 WARN; shoot 0 errores, axe 0, LCP móvil 804 ms, CLS 0,004, FPS móvil 59; hueco tras el escenario 100 px (1440) y 56 px (390); pulsado táctil con espera de 90 ms (sin probar en teléfono real). Crítico nuevo: 7,3 (Design 7, Usability 7,5, Creativity 7,5, Content 7,5; Responsive 7, Animations 7, Accessibility 7; SEO, WPO y Markup 8). Arreglos enviados a `landing-disenador`: tramo final del escenario en móvil con el titular solo; un toque corto no se ve; `li` con foco sin ser controles; duotono turbio de los retratos; marca descuadrada en hover y foco; "Y con" incoherente a 390; vídeo e isla del escenario a la vez en la niebla; contraste de los datos sobre el vídeo; banda vacía antes del pie y filete doble; peso del vídeo y LCP del 404.
Pasada 5 (2026-12-14, `.shots/pasada5`, tras los diez arreglos de la 4: pin móvil de 1 pantalla, esquirlas aparcadas hasta soltar, `.is-pulsada` en toque corto, botones `aria-pressed` en el line-up desde 900 px, duotono real, marca en una línea base, "Y con" de uno en uno bajo 560 px, una sola isla en la llegada, velo local en la portada, LCP del 404 1052 ms): audit 0 FAIL 0 WARN; shoot 0 errores, axe 0, LCP móvil 896 ms, CLS 0,004. Crítico nuevo: 7,45 (Design 7,5, Usability 7,5, Creativity 7,5, Content 7; Responsive 8,5, WPO 8, Markup 8, Accessibility 7,5, Animations 7, SEO 7).
Topes que repiten los críticos de las pasadas 3 a 5 y que decide Vicente: transición 404 ↔ inicio (Animations) y precio o condición de la entrada (Content). `skipLinkFirst:false` comprobado en `shoot.mjs`: mira solo si el texto del primer foco contiene "skip", "#main" o "#content"; "Saltar al contenido" no pasa.
Pasada 6 (2026-12-14, `.shots/pasada6`, ronda 6 de `landing-disenador`: niebla quitada ("remove one accessory"), un solo botón de compra en cada paso, pin de escritorio 1305 px con crujido en p008, grieta en las filas del line-up, "4 €" recompuesto): audit 0 FAIL 0 WARN; shoot 0 errores, axe 0, LCP móvil 816 ms, CLS 0,004, FPS 59/60. Crítico nuevo: 7,6 (Design 7,5, Usability 8, Creativity 7,5, Content 7; WPO 9, Responsive 8, Accessibility 7,5, Animations 7, SEO 7, Markup 7).
Bucle parado: seis críticos nuevos entre 7,0 y 7,6, con ruido de ±0,2 entre ellos. Lo que repiten todos y no mueve el pulido es decisión de Vicente: transición 404 ↔ inicio (Animations) y precio o condición de la entrada (Content). Siguientes candidatos si se sigue: una sola isla del vídeo al escenario (relevo en la posición de la del vídeo), vídeo del hero más nítido, píldora de cabecera al tocar el CTA de la portada el borde de la cabecera, retratos más luminosos, JSON-LD de Event a la vista del audit, pie más compuesto.
Contador: dice "Faltan 26 días" el 13-dic por la noche porque cuenta días completos hasta las 19:30; por calendario serían 27. Sin tocar.
Jury: no ejecutado

Hallazgos del tester para la siguiente ronda: la barra móvil deja la caja de la cuenta vacía tras el evento (ocultarla); los botones de compra abren en la misma pestaña (se mantiene: en móvil es lo esperado); el HTML estático lleva "Faltan 28 días" del build (reconstruir cerca de la fecha).

Decisión del usuario (2026-12-12): sin transición entre la 404 y el inicio. Cambiada el 2026-12-14: Vicente pide intentar mejorar la nota y se reabre la transición (anotado en el brief). El precio de la entrada sigue sin publicarse: no está en "Datos que se pueden publicar".
