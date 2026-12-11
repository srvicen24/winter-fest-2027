---
description: Revisa la landing con los checks de awwwards y luego una puntuación a ciegas
---
0. Mira "Skills por paso" en `.landing/progress.md`: cada skill de los pasos 3 y 4 aún pendiente
   (`stop-slop` sobre todos los textos, `animate`, `choreograph`, `mobile-native`) vuelve al agente
   de su paso y se ejecuta antes del QA.
1. Build de producción (`pnpm build` y `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4400`)
   y los checks de `awwwards` a su listón: `shoot.mjs http://127.0.0.1:4400/ --crawl --nav` y
   `audit.mjs`, dos pasadas como mínimo. Lo que reporten vuelve a `landing-disenador` (o a
   `landing-motion`) para arreglarlo. En su paso de crítico nuevo, lanza `landing-critico` con el
   brief de crítico de `.claude/skills/awwwards/references/quality-bar.md` y las rutas de las
   evidencias, nada más.
2. Captura de `jury` sobre el build; en su paso de crítico nuevo lanza `landing-critico` con el brief
   de `.claude/skills/jury/references/quality-bar.md` y las rutas de las evidencias, nada más.
3. Pasa a `landing-tester` el botón de compra (que abra
   https://www.fourvenues.com/fiestas-de-navares/HVQO), la cuenta atrás, el móvil a 390 de ancho y
   el movimiento reducido, con la URL del build; lo recorre con `playwright-cli`.
Cada skill se carga y se sigue; un script propio en su lugar no cuenta.
Informa: la línea de resultado del lead, la ficha de `jury`, qué se arregló, qué queda abierto y
por qué, y las skills ejecutadas. $ARGUMENTS
Después actualiza `.landing/progress.md`.
