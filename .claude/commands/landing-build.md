---
description: Construye la landing del Navares Winter Fest con awwwards a partir del brief
---
Construye la página única (más el 404) del Navares Winter Fest 2027 con la skill `awwwards`.

Lee primero `.landing/brief.md`, `.landing/playbook.md` y `.landing/progress.md`. Si el paso 1 no
está hecho, hazlo aquí con `awwwards` (Fases 0 a 2). Después pasa la construcción al agente
`landing-disenador` con estos datos; saca todo dato del brief y pregunta al usuario solo lo que el
brief deja abierto o lo que el agente devuelva.

Sujeto: Navares Winter Fest, primera edición; fiesta de DJs el sábado 9 de enero de 2027 desde las
19:30 en la Carpa Festera de Navares (Caravaca de la Cruz), justo después de la XXIX Fiesta de la
Tapa. Público: gente joven y adulta de Navares y la comarca, en el móvil, que llega desde Instagram
o WhatsApp. Trabajo de la web: vender entradas; botón principal a
https://www.fourvenues.com/fiestas-de-navares/HVQO. Escribe Brief, Concept y System en `DESIGN.md`.
Stack: Astro + Tailwind CSS 4 + pnpm, con GSAP y Lenis; OGL solo para la capa de nieve.

Material: cartel en `public/cartel/cartel.jpeg`; fotos de Javi Boss en
`material/dj/javi-boss/preskit/`; fotos de Rosee M en `material/dj/rosee/`; presskits de Dany BPM y Di
Carlo en zip en `material/dj/` (descomprimir fuera del repo y copiar optimizado lo que se use a
`src/assets/dj/`). El resto del line-up va solo con su nombre.
El bucle de vídeo de la portada, su imagen fija, los fondos de hielo y la imagen para redes se
producen con `/landing-media` y se colocan en la portada, en los fondos de sección y en las
metaetiquetas; deja sus huecos preparados.
`stop-slop` sobre todos los textos antes del QA. No cargues Impeccable. $ARGUMENTS
Después actualiza `.landing/progress.md`.
