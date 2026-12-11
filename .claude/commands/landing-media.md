---
description: Genera con Higgsfield los medios de la landing que lista el brief
---
Lee `.landing/brief.md` (bloque "Generado" de "Media a producir") y `.landing/playbook.md`
("Diferencias encontradas"). Pasa el trabajo a `landing-imagen`, que carga `higgsfield-generate` y
sigue su procedimiento, enviando los trabajos por el conector MCP de Higgsfield mientras dure la
prueba ilimitada (hasta el 13 de diciembre de 2026). Si el conector no está en la sesión, para y
díselo al usuario.

Una línea por fila del brief, todas con `higgsfield-generate` y a partir de `public/cartel/cartel.jpeg`:
1. **Bucle de la portada:** clip de 6 a 10 s sin sonido, la isla helada del cartel flotando, nieve
   cayendo y luces de fiesta latiendo en el hielo, sin texto; Seedance 2.5 a 720p (ilimitado),
   16:9 para escritorio y 9:16 para móvil. Archivos: `public/video/hero-loop-16x9.mp4` y
   `public/video/hero-loop-9x16.mp4`, que el bucle cierre sin salto.
2. **Imagen fija de la portada:** el primer fotograma de cada bucle, para móviles lentos y
   movimiento reducido. Archivos: `src/assets/generated/hero-poster-16x9.jpg` y `-9x16.jpg`.
3. **Fondos de sección:** dos o tres texturas de hielo y nieve en la paleta del cartel, sin texto.
   Archivos: `src/assets/generated/fondo-hielo-*.jpg`.
4. **Imagen para redes:** 1200×630, el mundo del cartel en horizontal con hueco para fecha y lugar
   (el texto lo pone la página). Archivo: `src/assets/generated/og-base.jpg`.
5. **Isla recortada para el deshielo:** la isla helada del cartel sola, sobre fondo transparente,
   PNG a 2K, sin texto ni nieve alrededor (el concepto de `DESIGN.md` la parte en esquirlas).
   Archivo: `src/assets/generated/isla-recortada.png`. Es la más importante: va primero.

Nada de caras ni de personas inventadas. Antes de cualquier trabajo que gaste créditos fuera de la
prueba ilimitada, vuelve con lo que se va a generar, el modelo y el coste. Cada archivo nuevo se
apunta en el brief como "generado". $ARGUMENTS
Después actualiza `.landing/progress.md`.
