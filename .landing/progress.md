# Progreso: Navares Winter Fest 2027

Actualizado: 2026-12-23 · Paso actual: 5 QA · rondas 39 (carga) y 40 (pulido) subidas a `main` con el sí de Vicente · Ronda 41 y clics de compra publicados con el sí de Vicente · Siguiente acción: confirmar en el panel de Vercel las rutas `/clic/`; mejoras de la crítica 41 en local; después, `/landing-init update` (aprobado).
- 2026-12-23: rondas 39 y 40, publicadas (`250ded7`). HTML igual que el local, 95 archivos sin fallos, navegación en 4 tamaños, Chromium y WebKit sin errores, 0 errores en Vercel.
- 2026-12-24: rotura del hielo adelantada solo si el título va a taparse (Vicente: «adelántala en esos casos»), en local. Con la rueda seguida rompe 833 ms antes; móvil, 768 y 1920 igual. El título aguanta entero de 317 a 650 ms, antes 0. Dudas abiertas: 2 de 12 pasadas con un fotograma de 83 ms al arrancar; `MARGEN` 0,5 lo extendería a la rueda media. LCP móvil a solas 1468 ms.
- 2026-12-24: clics de compra en local, con las rutas de María: `/clic/<cartel-djs|murcia-djs|meta|otros>/<cabecera|portada|entradas|barra-movil>`. Visitas en `/`. `Compra.astro` y `src/engine/medicion.ts`; enlaces opcionales `site.buy.web` y `site.buy.anuncios`, vacíos. Probado con el script real de Vercel interceptado (Chromium y WebKit): un envío por clic, llega a Fourvenues, sin cookies ni almacenamiento. Sin confirmar: que el panel Hobby muestre las rutas (solo se ve publicado).
- 2026-12-24: landing-critico, pasada 41: 7,45 (Diseño 7,5, Usabilidad 7,5, Creatividad 7,5, Contenido 7; SEO 8, Animaciones 7,5, Accesibilidad 7,5, WPO 8,5, Responsive 8, Marcado 8). Antes 7,55: sin mejora. Accionable: caras completas al bajar seguido (sin fijar la sección: descartado por Vicente), sección Entradas más trabajada, logo del pie, hueco entre bloques 2 y 3, altura de la cabecera al empezar a bajar, móvil apaisado. No se tocan: precio, cierre, estilos de DJ, peso de la Tapa, forma del botón, dos compras en Entradas.
- 2026-12-24: en cola, encargo llegado del chat «Redes sociales fiestas Navares»: (1) clics de compra con `pageview` y ruta virtual, sin cookies ni almacenamiento; (2) enlaces de compra opcionales web/anuncios en `site.ts`, vacíos; (3) píxel de Meta y aviso de cookies: CANCELADO por Vicente el 2026-12-24 («cancela todo lo que sea de cookies de momento»); no se prepara ni se propone. Empieza al acabar la ronda 41, con María (Marketing). Nada se publica sin su sí.
- 2026-12-24: ronda 41 y clics subidos a `main` («Publica»). Hecha en local el 23 (`dist`, 4402; detalle en `DESIGN.md`, capturas en `.shots/ronda41`). El hielo cae dentro del marco, la compra ya no cruza el cartel y la grieta va a la mitad. Astro check 0, audit 0/0, axe 0, navegación en 4 tamaños bien, fotogramas del móvil iguales. LCP a solas sin medir. Vicente decide: rotura más contenida, cabecera sin compra durante la portada y adelantar o no la rotura (unos 150 ms a 1440 × 900 y 500 a 1280 × 720). Después, crítico nuevo.
  - Ronda 39 (movimiento): las imágenes de debajo esperan a la portada; LCP local en 4G lenta de 2148 a 1532 ms; sin los parones de 235-306 ms al llegar al line-up en el móvil. En la web real, publicada: de 3,0 a 1,7 s (1704, 1712 y 1704 ms).
  - Probador sobre la ronda 39: compra, cuenta, menú, enlaces, 12 tamaños, Firefox y WebKit bien; 12 fallos pequeños pasados al diseñador.
  - Ronda 40 (diseñador): los 12 puntos del crítico y 10 de los 12 del probador, detalle en `DESIGN.md`. Quedan el coste de `inert` en el menú y la foto de la sala estirada (no recomendado).
  - Comprobado: astro check 0, audit 0/0, axe 0, LCP móvil 1432 ms, CLS 0, WebKit y Chromium sin imágenes sin cargar. Carpa en móvil con CPU x4, 14 pasadas por versión: fotograma peor de 42 ms ahora y 52 antes (mediana).
  - Descartable por Vicente: siete nombres más prietos, halo de los rótulos de la carpa, hora al 30 % antes de encenderse, frase del soporte.
  - Sin probar: iPhone y lector de pantalla reales.
  - landing-critico, pasada 40: 7,55 (Diseño 7,6, Usabilidad 7,7, Creatividad 7,5, Contenido 7; SEO 8, Animaciones 7,6, Accesibilidad 7,5, WPO 8,7, Responsive 8,1, Markup 8). Antes 7,35. No llega al 8.
    - Ya decidido por Vicente, no se toca: precio y hora de cierre, estilos de los DJs, forma del botón de compra y las dos compras a la vista en Entradas. `hiddenText: 1` y `skipLinkFirst` son falsos positivos.
    - Se puede hacer, sin empezar: trozos de hielo cortados al caer (hielo-1440-2 y -3), romper el hielo con el título a la vista (cambia el momento: decide Vicente), la compra que cruza «DJ Llamas» al volar, grieta gruesa del cambio de página, hueco bajo la compra en Entradas, icono de pausa.
- 2026-12-23: rondas 30 a 38 publicadas (2c5074a) y foto vertical en WebP para navegadores sin AVIF (751e7d5), las dos con la palabra de Vicente. Vicente no ve tirones en su móvil ni en su PC.
  - Revisión de optimización: LCP de 3,0 s con 1,6 Mbps, 1,7 sin las imágenes de debajo de la portada (en curso, agente de movimiento).
  - landing-critico, pasada 37: 7,35 (Diseño 7,5, Usabilidad 7,5, Creatividad 7, Contenido 7). Nota provisional: las capturas del hielo saltaban a la sección y no enseñaban la rotura; con rueda y dedo reales se rompe 5 de 5. Repetir con capturas hechas con gestos.
  - Crítica de Astra pendiente: Codex sin cuota hasta el 28-dic a las 8:35.
  - Descartado por Vicente (23-dic), no volver a proponerlo: bajar de importancia la Tapa, añadir estilos o enlaces de los DJs, y poner el precio o la hora de cierre.
  - Pedido por Vicente: revisión completa (consistencia, accesibilidad, detalles, fluidez, fallos) cuando acabe la carga. La lista del crítico entra en ella.
- 2026-12-23: rondas 30 a 38, por petición de Vicente.
  - Textos: «El día empieza en la Tapa», «Copas a 4 €», «A la venta en Fourvenues», derechos reservados y «Esta web no usa cookies». «Rosée M» con tilde, como en su logo.
  - «El día» en nieve, con las teclas de la web de la Tapa y los autobuses. Pie nuevo, con iconos y sierra, sin la fecha gigante; Vicente quitó la carpa del pie.
  - Line-up de hielo con los logos tallados y fijos. Logos también en la portada («quien lo conozca lo ve de un vistazo»); en el teléfono tumbado siguen los nombres.
  - Peso: JavaScript de 87 a 53 KB con gzip (antes de las analíticas), sin SplitText, ScrollTrigger ni OGL.
  - Rechazado por Vicente: rayos y bloque turquesa en el hielo, el rótulo de hielo en el pie, y nombres en letra bajo las fotos.
- 2026-12-23: Vercel. Web Analytics y Speed Insights publicados (`src/engine/medicion.ts`; no cuentan en local) y `vercel.json` con caché y cabeceras. El plan es Hobby: un millón de peticiones al mes, unas 25 por visita, y uso no comercial; se recomendó Pro a Vicente. Los clics en la compra necesitan Pro.
- 2026-12-23: la rama principal pasa a ser `main` (GitHub y producción de Vercel) y se borra `claude/project-thread-pzn29u`. Todo lo que se sube a `main` se publica.
- Astra (Codex) sin cuota hasta el 28-dic a las 8:35.
- 2026-12-22: ronda 29 publicada con la palabra de Vicente («Sí, publícala»), tras probarla en local. Menú desplegable en móvil, siete más visibles en la portada y «Entradas» sin «promocionales» (diseñador). Carpa y line-up, enteros de Astra por decisión de Vicente.
  - Rechazado por Vicente: la carpa atada al scroll con suavizado, la carpa por reloj (2,36 a 7 s, «rompe el scroll entero») y el line-up en dos actos («demasiado basto», «se alarga demasiado»). Los siete van sin foto por ahora.
  - Lo que hay: la carpa es una sección normal, sin fijar; la tela se abre con `animation-timeline: view()` mientras entra (sin soporte, queda abierta). Line-up de un solo cartel con los once. Página 681 px más corta en móvil y 98 en escritorio (medida de Astra).
  - Comprobado en el build unido: prueba rápida en 4 tamaños bien, audit 0/0, 5 gestos táctiles con CPU 4x sin ningún fotograma de más de 50 ms. `shoot` completo limpio (LCP móvil 1608 ms, CLS 0, 60 fps, axe 0; `.shots/pasada31-vuelta/`). Falta el teléfono real.
- 2026-12-22: Vicente: «A las propuestas todo sí». Aprueba el borde sin la sombra de los paños y la grieta encendida sobre la fecha. Rondas 24-26 subidas a la rama que despliega (3b43299..5bbc280); la grieta va en la ronda 27.
- Search Console: hecho el 22-dic. Con permiso de Vicente se activaron Search Console API y Site Verification API en cashup-512513. La propiedad de dominio `sc-domain:fiestadelatapanavares.es` ya estaba verificada y cubre el subdominio. Sitemap `https://winterfest.fiestadelatapanavares.es/sitemap-index.xml` enviado a las 10:56, pendiente de que Google lo lea; la portada aún no consta en Google. Vicente ha pulsado «Solicitar indexación» el 22-dic. Queda volver a mirar el estado.
- 2026-12-22: ronda 27 hecha, en el commit local 27735da, sin subir (los agentes con Opus 5.6, en 81ebcbd). Build limpio, audit 0/0, contraste 0 NO PASA, `final.ps1` a 0 (`paso-cont` dio 1 por faltar una carpeta; repetido aparte, 0).
  - Hecho: grieta encendida en la portada (mesa y teléfono), salida de Rosee M con la fractura, grieta del nombre hasta el marco, la lona cierra a los 61 px (antes 97), velo de la barra a 14 px, fecha del pie de margen a margen, dedo en el cambio de página 10 de 10 en el sintético, «LINE-UP» blanco.
  - La grieta tiene las ramas más cortas que en la propuesta que vio Vicente, para no cruzar texto. A 1280 × 720 la compra gigante baja a 82 px de alto por la fecha del pie.
  - Abierto: el arranque mide algo más (caliente 171-175 ms a 390 y 212-225 a 1440); un hueco de 239 ms en 1 de 3 vueltas de la 404 a la portada; falta el teléfono real.
  - Pasada 26 montada (1116 archivos) y críticos lanzados.
  - landing-critico (Opus 5.6) puntúa la pasada 26 con 7,82: Diseño 7,7, Usabilidad 8,1, Creatividad 7,9, Contenido 7,3; Markup 8,7, SEO 8,5, Accesibilidad y WPO 8,3, Animaciones 8, Responsive 7,8. Su lista:
    1. la retirada de Rosee M (ronda 27) deja media pantalla vacía en d-04, peor a 1920; con movimiento reducido compone mejor;
    2. tilde de «PÁGINA» cortada en la 404 y la primera línea ~13 px alta;
    3. corte recto entre Entradas y el pie;
    4. bordes de la foto de portada a la vista a 320 y 768;
    5. la banda de «Primera edición» sobre las cabezas en el móvil;
    6. mancha ámbar suelta al abrir la lona;
    7. el menú salta en el cambio de página (falta el hueco del botón de pausa);
    8. precio, cierre y líneas por DJ (no publicables);
    9. el soporte de Fourvenues no parece enlace (falta la URL);
    10. la compra gigante a 1-2 px de la cabecera al final;
    11. la grieta de la T no se ve en el móvil (se quitó a propósito en la ronda 24);
    12. arranque;
    13. punto huérfano antes de «19:30» sin JS.
  - Astra puntúa la pasada 26 con 7,75 (Diseño 8, Usabilidad 7,5, Creatividad 8, Contenido 7; técnicas 8 salvo Animaciones 7; `.shots/codex/critica-p26.md`). Coincide en el vacío de Rosee M y añade: fotogramas de 211-232 ms al cambiar rápido de DJ, bandas de la fractura gruesas, salto de 357 px de la compra a 667 × 375, y «Y con» en el velo a 320.
  - Ronda 28 con Opus 5.6, lanzada el 22-dic, con las dos listas juntas. Evidencia en `.shots/pasada28-vuelta/`. La misma ronda añade la venta física del cartel de Vicente (22-dic; datos en el brief).
   - Kit `landing-agent` en 1.7.0 (22-dic; solo `landing-init`, sin commit). Vicente aprueba `/landing-init update` **al acabar la ronda 28**, nunca con el diseñador en marcha. Después, comprobar que los agentes `landing-*` siguen en `claude-opus-5-6` y que el playbook y `CLAUDE.md` dicen 1.7.0.
- 2026-12-22: ronda 25 hecha, en el commit 30382be, subido el 22-dic. Build limpio; `final.ps1` todo a 0 salvo `loaf-movil` (con GPU, 30 de 30 bajadas limpias; con SwiftShader, 360 con el dedo a 0,8 s da 3 de 5).
  - Hecho: final del line-up a 149 px a 1440, comida en un párrafo alineado con el «4 €», el vuelo de la compra ya no cruza a Rosee M, rótulos enteros al recargar a 240 px, guirnalda quieta en copas, hover de enlaces de texto con la grieta dibujada, rombo a 29-31 px, la lona no corta palabras, la 404 sin og:url, la taquilla quieta en el arranque (el fallo era `sync` antes de crear todos los triggers).
  - Sin cumplir: ningún fotograma de más de 100 ms en el primer 1,5 s; una página vacía ya da ~300 ms en ese navegador.
  - skipLinkFirst false es un falso negativo de `shoot.mjs` (busca «skip» en inglés).
  - Pasada 24 montada (1104 archivos) y críticos lanzados: landing-critico y Astra (`.shots/codex/critica-p24.md`).
  - landing-critico puntúa la pasada 24 con 7,65: Diseño 7,5, Usabilidad 8, Creatividad 7,5, Contenido 7,5; Markup 9, SEO 8,5, Responsive 8,5 y el resto 8. Su lista:
    1. huecos del line-up a 1440 (d-03, d-04) y en m-04; bajar los 149 px a ~96;
    2. que la portada anuncie la lona o la grieta antes del primer scroll;
    3. fotogramas largos de la carga (568-681 ms) y huecos de 67-149 ms en el paso entre páginas;
    4. contraste de «Autobuses…» (P5 3,48), «Cómo llegar» y `.pie__legal`: algo se pinta encima;
    5. precio (no publicable);
    6. skipLinkFirst (falso negativo ya explicado);
    7. franja de ~35 px bajo la cabecera con movimiento reducido en el móvil;
    8. «HA DERRETIDO» salta ~20 px en el primer pintado de la 404;
    9. «Y CON» cortado a mitad del paso entre páginas.
  - Astra puntúa la pasada 24 con 7,6: Diseño 8, Usabilidad 7, Creatividad 8, Contenido 7; técnicas 8 salvo Animaciones 7 (`.shots/codex/critica-p24.md`). Añade: Rosee M sale como torso en d-04, la grieta del relevo de retratos es demasiado gruesa, el scroll se retiene 141-152 ms al pasar de página, y pide precio y línea por DJ (no publicables).
  - Ronda 26 con Opus, lanzada el 22-dic. Pide: line-up a 1440 y m-04, primer gesto y carga, retención y «Y CON» cortado en el paso entre páginas, grieta del relevo, contraste sobre la nieve, que la portada anuncie la idea (solo propuesta si cambia el aspecto), franja en móvil reducido y el salto del titular de la 404. Evidencia en `.shots/pasada26-vuelta/`.
- 2026-12-22: ronda 26 hecha, en el commit 5bbc280, subido el 22-dic. Build limpio y `final.ps1` todo a 0.
  - Hecho:
    - line-up cerrado (96 px a 1440, 36 px en el teléfono, «Y con» sale con Rosee M);
    - la rueda mueve la página que se va a los 40-51 ms;
    - grieta del relevo de 4 px;
    - contraste 0 NO PASA («Cómo llegar» y «Autobuses» se montaban 11 px);
    - sin franja en el móvil reducido;
    - la 404 con fuentes de reserva ajustadas (CLS 0,0029).
  - Desviación: en táctil, el dedo no mueve la página que se va, porque el impulso cruzaba a la nueva. Un arrastre sintético muy rápido aún cruza 2 de cada 10 veces (antes 3). Hay que probarlo en un teléfono real.
  - Arranque: con Chrome recién abierto, 572/744 ms; caliente, 122/169 ms, con la GPU y la descodificación de fotos y el hilo principal libre. Las ideas de los críticos no lo bajan.
  - Propuesta aprobada por Vicente el 22-dic, se aplica en la ronda 27: encender la grieta sobre la fecha en la portada (`.shots/pasada26-vuelta/mira/propuesta-grieta-1440.png`). Las capturas de la propuesta no van a los críticos.
  - Pasada 25 montada (1045 archivos) y críticos lanzados.
  - landing-critico puntúa la pasada 25 con 7,85: Diseño 8, Usabilidad 8, Creatividad 7,5, Contenido 7,5; Markup 9, SEO 8,5, Animaciones 8,5, Responsive 8,5 y el resto 8. Es la nota más alta hasta ahora. Su lista:
    1. que la grieta conduzca el relevo de retratos y que la portada lleve el concepto; quitar «Y CON» de la portada en escritorio;
    2. precio (no publicable);
    3. arranque en frío;
    4. en `lona-d-y0060` la tela tapa los rótulos, «Y CON» sale cortado y la compra queda a medio vuelo sobre las cuerdas;
    5. skipLinkFirst (falso negativo);
    6. «LINE-UP» cian en escritorio y blanco en el móvil;
    7. la fecha del pie acaba ~180 px antes del margen;
    8. la ayuda del botón de pausa sale cortada;
    9. la sala y la isla se leen como generadas.
  - Astra puntúa la pasada 25 con 7,6 (Diseño 8, Usabilidad 7, Creatividad 8, Contenido 7; técnicas 8). Su lista (`.shots/codex/critica-p25.md`):
    - precio y línea por DJ (no publicables);
    - la barra inferior tapa a 320 el line-up y el mapa;
    - el torso de Rosee M;
    - el dedo durante el cambio de página;
    - los márgenes de la fecha del pie (434/234/604 px);
    - el arranque en frío.
  - Ronda 27 con Opus, lanzada el 22-dic. Pide:
    1. salida de Rosee M;
    2. grieta que conduce el relevo de retratos;
    3. inicio del cierre de la lona;
    4. barra a 320;
    5. fecha del pie;
    6. dedo en el cambio de página;
    7. color de «LINE-UP»;
    8. ayuda de pausa cortada;
    9. arranque, solo si algo medible lo baja.

    Evidencia en `.shots/pasada27-vuelta/`.
  - 2026-12-22, 9:16: un reinicio de la aplicación cortó la ronda 27 a mitad de `final.ps1`. Reanudada con el mismo diseñador, ya con Opus 5.6 (lo pidió Vicente).
- Prioridad: el primer gesto a los 0,8 s en el móvil. Opus puede cambiar cómo se dibujan el haz y las bombillas si se ven igual; si el aspecto cambia, lo pregunta.
- Además: el cartel se desmonta antes de que llegue la lona, el relevo de retratos mezcla caras, la T de FEST a 390, el torso de d-04, las copas a 1440, las tiras de lona a 390, la barra a 320, el fantasma durante el precalentado, el bloqueo de 140 ms al volver de la 404, la 404 en tableta y og:url en la 404.
- Al terminar: pasada 23, con landing-critico y Astra.
- 2026-12-22: ronda 24 hecha, en el commit f9bd40e, subido el 22-dic. Pasada 23 montada y críticos lanzados.
  - El dedo a los 0,8 s ya no da fotogramas de 361 ms a 390, salvo 2 de cada 10 bajadas a 360 con la carga lenta (~650 ms).
  - Aprobado por Vicente el 22-dic: que el borde de la portada pierda la sombra de los paños (`.shots/pasada24-vuelta/mira/borde-lado.png`).
  - El resplandor de la isla pasa a imagen, con una diferencia de 8-9 niveles.
  - Astra puntúa la pasada 23 con 7,9: Diseño 8, Usabilidad 8, Creatividad 8, Contenido 7; Responsive 9 y el resto 8 (`.shots/codex/critica-p23.md`). Su lista:
    1. precio (no publicable);
    2. 422 px de vacío al terminar el line-up a 1440: soltar el retrato fijo 200-250 px antes;
    3. una línea por DJ (no publicable);
    4. al volver arriba, la compra cruza el retrato de Rosee M (vuelo-sube): que vaya por el margen derecho;
    5. al recargar a 240 px, «CARPA FESTERA DE NAVARES» entra desde más abajo y casi apagado: fijar su estado antes del primer pintado;
    6. fotogramas largos en el arranque en frío.
  - landing-critico: 7,65 (7,5/8/7,5/7,5; Responsive 8,5, Markup 8,5, resto 8). Historial: … → 7,55 → 7,5 → 7,65.
  - Ronda 25 lanzada con Opus. Lista:
    - vacío del line-up a 1440;
    - bloque de comida;
    - vuelo de la compra sobre Rosee M;
    - rótulo de la carpa al recargar;
    - fotogramas del arranque;
    - guirnalda ámbar tras la lona (lo decide Opus);
    - hover de los enlaces de texto;
    - las dos voces de las cifras;
    - final del móvil y barra a 320;
    - rombo del DJ;
    - cortes del hero en pin-0.1;
    - og:url de la 404;
    - hueco de la cuenta atrás. Google: Search Console espera el login de gcloud con el permiso de webmasters, o el alta desde la web. Decidido por Vicente (2026-12-21): la píldora y la gigante pueden convivir (175 px a 1440) antes que dejar un tramo sin compra entera; no se vuelve a tocar aunque lo pida el crítico. Git: Vicente pidió «usa gh»; los commits y pushes los hace la sesión principal desde PowerShell (el Bash de Gema no puede hacer commit). b63cb64 (ronda 16, mensaje corregido con amend) y 3b43299 (rondas 17-23) subidos el 22-dic con la palabra de Vicente («en cuanto puedas sube»). Preguntas abiertas a Vicente: la línea «Contacta con el soporte de Fourvenues» sin enlace, precio, apertura de puertas, línea por DJ y si hay más grupos de autobuses. El organizador, Peñas de Navares, se ha tomado de la web de la Tapa. Historial del crítico: 7,0 → 7,3 → 7,65 → 7,65 → 7,65 → 7,9 → 7,65 → 7,65 → 7,4 → 7,5 → 7,9 → 7,65 → 7,3 → 7,5 → 7,55. Objetivo 8/10. Producción: 3b43299 (rondas 17-23), subida el 22-dic; cada push de la rama necesita la palabra de Vicente. Pendiente de probar en un teléfono real.

Hilos de Astra (gpt-6.3-astra, Codex CLI; se continúan con `codex exec resume <id> -m gpt-6.3-astra`): revisión `01a27ba2-0886-76b0-b792-d26b840fb2e4` (informe `.shots/codex/revision-1.md`; siguiente: aplicar la lista B en código cuando el diseñador acabe); cartel `01a27bae-79d7-72b0-9699-3dad96faaca7` (`.shots/codex/cartel/`; siguiente: apoyo y key art para la ronda 8). Si Astra está en su límite de uso, se retoman estos hilos cuando se recupere.

2026-12-22: ronda 23 de Opus, evidencia en `.shots/pasada22/`.
- Datos nuevos: grupo de WhatsApp de los autobuses, mapa del Salón Social en El día, Facebook y «Web hecha por Vicente Marín» en el pie, y la Tapa en fiestadelatapanavares.es.
- SEO: título nuevo, descripción de 155 caracteres, JSON-LD MusicEvent (Peñas de Navares, Place con PostalAddress y hasMap, 11 performer, oferta de Fourvenues sin precio), hreflang, sitemap con lastmod y 404 noindex.
- Tirón de la lona en el móvil: las grietas del line-up pasan de clip-path a translate, y los rótulos y la recarga a media página entran en el precalentado. Con el dedo a los 3 s, antes daban 82-139 ms; ahora salen limpias entre 30 y 38 de cada 40 bajadas, y el resto da 50-69 ms. Con el dedo antes de 1,5 s siguen saliendo fotogramas de 230-370 ms.
- Checks: final.ps1 0 salvo calor-visible y loaf-movil; audit 0/0; LCP móvil 1484 ms; CLS 0; axe 0.
- Abierto: la captura de la portada cambia durante el precalentado (0,5 s) y no se sabe por qué. Hay que mirarlo en un teléfono real.
- landing-critico: 7,5 (7,5/7,5/7,5/7,5; el resto 8). Su lista:
  1. tirón con el dedo a los 0,8 s y un fotograma de ~644 ms en la carga;
  2. la cuenta atrás da 19 o 18 según la captura, porque mezcla capturas de dos días; hay que confirmar que se calcula en el cliente;
  3. la T de FEST partida en el móvil;
  4. torso sin cabeza al final del line-up fijado (d-04);
  5. precio (no publicable);
  6. cuadrante vacío en copas a 1440;
  7. tiras de lona en los bordes a 390;
  8. dos compras (no se toca, por decisión de Vicente);
  9. «19:30 / 11 DJs» fantasma durante el precalentado (calor-dif);
  10. og:url en la 404.
- Astra: 7,6 (8/7/8/7; Animaciones 7, resto 8; `.shots/codex/critica-p22.md`). Pide lo mismo en el primer gesto, más:
  - el cartel que se desmonta antes de la lona;
  - el relevo de retratos que mezcla caras;
  - la barra a 320;
  - el bloqueo de 140 ms al llegar desde la 404;
  - la 404 en tableta;
  - una línea por DJ (no publicable).

2026-12-21: pasada 21 (ronda 22 de Opus: arreglado el ReferenceError de `enfria()` que cortaba el arranque al cargar a media página, vuelta del 404 incluida; filo de la lona en su propia capa, ida en frío 51-65 ms; cabecera sin «Line-up / El día» con alto ≤360 px, compra a 9 px de salto a 667; copas: comida ~58 px y «ENTRADAS PROMOCIONALES» ~64 px; fecha del pie a todo el ancho; textos del cartel apagados antes de la tela; 404 con la flor sobre el titular en móvil, peor píxel 17,30; grietas que se abren hacia la venta). Checks: final.ps1 todo 0, audit 0/0, LCP móvil 1472 ms, CLS 0, FPS 60, axe 0, 134 contrastes. landing-critico: 7,55 (7,5/7,5/7,5/8; SEO 9, Markup 9, resto 8). Astra (relanzada el 22-dic): 7,6 (8/7/8/7; Animaciones 7, resto 8; `.shots/codex/critica-p21.md`). Abierto por Opus: a 667×375, elegir entre tirones de 100-114 ms (destino que sigue al cartel) y salto de 75 px (destino fijo). Vicente añade el 2026-12-21: grupo de WhatsApp de los autobuses y enlace de la Tapa al dominio principal. Evidencia en `.shots/pasada21/`.

2026-12-21: pasada 20 (ronda 21 de Opus: lona precalentada con la portada quieta, sin fotogramas de más de 50 ms con GPU y compra que salta 35 px a 1440; píldoras en la condensada; créditos que se apagan antes de la tela; 404 sin sombra y titular a 53-78 px de la flor; apaisado con franja de 64 px; grieta que une 14:00 y 19:30; interlineado de «BOCADILLOS,»; flecha en «Volver al inicio»). Checks: final.ps1 todo 0, audit 0/0, LCP móvil 1460 ms, CLS 0, FPS 60, axe 0. landing-critico: 7,5 (7,5/7,5/7,5/7,5; Markup 9, SEO 8,5, resto 8). Astra: 7,6 (8/7/8/7; resto 8, Responsive 7). Coinciden: fotogramas largos en frío y en la primera bajada a 1440, 568×320 con pausa y compra pegadas, jerarquía de d-06, contraste de la 404 en móvil, precio de la entrada (no publicable). Astra además: estado de la cabecera perdido al volver de la 404 (vuelta404.txt). Evidencia en `.shots/pasada20/`, `.shots/codex/critica-p20.md`.

2026-12-21: pasada 19 (ronda 20 de Opus: apaisado bajo con la composición de mesa y compra en la cabecera; copas con la comida en la columna derecha, 4 € −10 %, fecha del pie −10 %; tres cortes con el mismo gesto (T, 0 de 19:30, 0 de 2027); portada en dos grupos; sombra tras el titular de la 404; la compra viaja 0,55 s entre cartel y cabecera; haces y precalentado en el primer momento libre). Checks: audit 0/0, LCP móvil 1384 ms, CLS 0, FPS 60, axe 0, 134 contrastes. landing-critico: 7,3 (7/8/7/7; Markup 9, resto 8). Astra: 7,75 (8/7,5/8/7; WPO 9, Animaciones 7). Coinciden: salto de 505 px de la compra en la primera bajada (abierto por Opus: primer pintado de `.lona__techo`), «SE» de la 404 sobre el ramo, apaisados bajos. Evidencia en `.shots/pasada19/`, `.shots/codex/critica-p19.md`.

2026-12-21: pasada 18 (ronda 19 de Opus: duotono único en el line-up, solo color, caras con Pearson 0,987-0,996; flor de la 404 sangrando a la derecha; «Y para comer» en la condensada; 4 € −17 % y gigante a 195 px; grieta en lugar del filete de la portada; relevo de compra a 45 px por geometría; créditos legibles en teléfonos bajos; layout forzado del cambio de página eliminado, ida en frío 43-48 ms; pie a 667×375; og:url del 404 fuera). Checks: audit 0/0, LCP móvil 1336 ms, CLS 0, FPS 60, axe 0, 127 contrastes. landing-critico: 7,65 (7,5/8/7,5/7,5; Markup 9, SEO, Anim y WPO 8,5, resto 8). Astra: 7,75 (8/7,5/8/7; WPO 9, Responsive 7). Coinciden: móvil horizontal, segunda mitad del escritorio, relevo de compra. Evidencia en `.shots/pasada18/`, `.shots/codex/critica-p18.md`.

2026-12-21: pasada 17 (ronda 18 de Opus: tramo fijo de la sala 0,83 H → 0,48 H, tramo quieto máximo 40 px; borde con grieta entre sala y line-up; cambio de página 0,87 s con la isla sin desaparecer y scroll libre a 142-151 ms; CTA gigante por ancho del contenedor; imágenes descargadas 800/601 KB; «Volver al inicio» con subrayado que se quiebra). Checks: audit 0/0, LCP móvil 1368 ms, CLS 0, FPS 60, axe 0, 127 contrastes. landing-critico: **7,9** (Diseño 8, Usabilidad 8, Creatividad 8, Contenido 7; Responsive 9, Markup 9, resto 8). Astra: 7,6 (8/7/8/7). Contenido sigue en 7 por precio, soporte sin enlace y «Cómo llegar» (no publicables). Evidencia en `.shots/pasada17/`, `.shots/codex/critica-p17.md`.

2026-12-21: pasada 16 (ronda 17 de Opus: el hueco de 404 → portada baja de 508-556 ms a 55-61 ms precalentando en la 404 los programas de GPU de los degradados de la portada; rótulos de la sala en 70 px; T de FEST partida en reposo; pie sin flor; grieta del CTA fuera de la etiqueta; ida de 1,1 s; «Volver al inicio» como enlace; theme-color). Checks: audit 0/0, LCP móvil 1312 ms, CLS 0, FPS 60, axe 0. landing-critico: 7,5 (7,5 en las cuatro; Markup 9, SEO y A11y 8,5, resto 8). Astra: 7,6 (8/7/8/7). Evidencia en `.shots/pasada16/`.

2026-12-21: pasada 15 (ronda 16 de Opus: paños con foto de lona generada por Astra, portada sin flores ni esquirlas de borde con caras intactas, aire en móvil, grieta del CTA hacia dentro, contraste de la sala medido, barra apaisada, arranque de página al fotograma siguiente). Checks: audit 0/0, LCP móvil 1328 ms, CLS 0, FPS 60/60, axe 0, 127 contrastes. landing-critico: 7,4 (Diseño 8, Usabilidad 7, Creatividad 7, Contenido 7; todas las técnicas 8). Baja Usabilidad por el fotograma de 508-556 ms en 404 → portada (frio-gpu-graphite.txt) y por la línea de soporte sin enlace. Astra: 7,6 (8/7/8/7; WPO 9, Animaciones 7). Evidencia en `.shots/pasada15/`.

2026-12-19 01:30: crítica a ciegas de Astra sobre la pasada 13: 7,60 (Diseño 8, Usabilidad 7, Creatividad 8, Contenido 7; Animaciones 7, el resto 8). Ya resuelto en la ronda 15: pin largo, hueco del pie y copas. Pasan a la ronda 16: hueco de 507 ms en la primera navegación en frío desde la 404 y encabezado cortado a 1920×1200. No se hace, por no ser publicable: precio, «Cómo llegar» y enlace de soporte.

2026-12-19: pasada 14 (ronda 15 de Opus: tela calculada a 1920 px con cordón SVG, «19:30» en la condensada, pin de 1037 a 749 px, página que acaba en la fecha, compra primera tras el salto en móvil, velo a 768, 4 € juntos, apple-touch-icon, 404 sin canonical). Checks: audit 0/0, LCP móvil 1420 ms, CLS 0, FPS 60/60, axe 0. landing-critico: 7,65 (7,5/8/7,5/7,5; WPO 9, Markup 9, resto 8). Lo que más resta: la tela animada parece terciopelo de teatro, peor que la lona fotográfica de movimiento reducido; portada de collage con esquirlas y flores en los bordes; vacíos en m-04 y m-05. Precio y fin de promoción no son publicables. Evidencia en `.shots/pasada14/`.

2026-12-18 23:00: pasada 13 (ronda 14 terminada por Opus: aforo y dudas colgados de la píldora, copas a la altura del 4, metas.txt y contraste ampliado, 404 se queda con el crujido de hielo). Checks: build ok, audit 0 FAIL / 0 WARN, LCP móvil 1392 ms, CLS 0, FPS 60/59, axe 0, sin desbordes, compra entera siempre. landing-critico: 7,65 (Diseño 7,5, Usabilidad 8, Creatividad 7,5, Contenido 7,5; técnicas todas 8). Baja Diseño por la lona pixelada en los bordes, tres letras distintas para «19:30», pin de lona con 590 px sin texto y vacío al final en portátil. Precio y estilo de cada DJ, que pide en Contenido, no son publicables. Astra sin uso; su crítica, programada a las 01:08. Evidencia en `.shots/pasada13/`.

2026-12-18 20:40: Vicente: «Sigue con opus entonces, y sube y despliega la versión actual». Se cancela la continuación de Astra. La versión actual (ronda 14 a medias) pasa audit 0 FAIL / 0 WARN, axe 0, sin desbordes, 0 errores de consola, LCP móvil 1296 ms, 404 con estado 404. Gema hace commit y push; el resto de la ronda 14 lo termina Opus.

2026-12-18 20:18: la ronda 14 de Astra quedó a medias (sin uso hasta el 19-dic 01:06). Ya está hecha la lona (Lona.astro, lona.ts, lona.css, assets) y los haces (Haces.astro); se han quitado Deshielo.astro y deshielo.ts. Compila, 0 errores de consola, LCP móvil 1296 ms. Capturas en `.shots/r14-parcial/`. Falta: arreglos C1–C6, transición 404, comprobación completa y DESIGN.md. Continuación de Astra programada para las 01:08 (`codex-r14c.md`).

2026-12-18: Vicente elige «Carpa + haces»: la lona de la carpa como nuevo momento de scroll (sustituye a la isla que estalla) y haces de luz en la portada; anotado en el brief (Dirección). Ronda 14 encargada a Astra (hilo 01a27ba2…, prompt en el scratchpad `codex-r14b.md`), programada para las 20:06 cuando se renueve su uso; incluye además los arreglos comunes de la pasada 12.

2026-12-18 tarde: `landing-referencias` entregó 4+4 referencias (`.landing/referencias/2026-12-18-momento-scroll/` y `-portada-viva/`: Spatial Festival, Daddy Yankee, Michael Bay Studio, Igloo Inc.; Paradigm, WHOLE, Igloo, Little.Christmas). Astra dejó maquetas en `.shots/codex/scroll/` (scroll: lona de la carpa, surco de vinilo helado, pegada de carteles; portada: haces de luz, flores de hielo con profundidad) y se quedó sin uso hasta las 20:04 sin escribir SCROLL.md. Pendiente: que Vicente elija dirección.

2026-12-18, mañana: Vicente pide subir la ronda hecha (13), dice que la isla que se parte le parece «muy cutre» y quiere que Astra diseñe un momento de scroll más trabajado, y pregunta por dar vida a la portada con vídeo o movimiento (responde a la decisión pendiente de la portada sin vídeo: quiere movimiento si se puede sin hundir el LCP). La ronda 14 de Astra no llegó a cambiar código: se quedó sin uso hasta las 15:02 tras capturar `antes/`. Lanzados: `landing-referencias` para el scroll y la portada, y la dirección creativa de Astra (hilo del cartel 01a27bae…, `.shots/codex/scroll/`), programada para las 15:04.

Pasada 12 (2026-12-18, tras la ronda 13 del diseñador en Opus): build 0; audit 0 FAIL 0 WARN; LCP móvil 1296 ms, CLS 0,001, 57/60 fps, axe 0. Crítico nuevo: **7,9** (Diseño 8, Usabilidad 8, Creatividad 8, Contenido 7; SEO 7, Anim 8, A11y 8, WPO 9, Resp 8, Markup 7). Astra a ciegas: **7,6** (8/7/8/7). Coinciden: composición de «Copas a 4 €» en escritorio; banda suelta de aforo y soporte al final; Astra añade saltos en el cambio de página (fragmento que desaparece a 200 ms en móvil, pausas de 425–471 ms en la primera navegación) y un «11 DJs» que dura demasiado; el crítico, foto de cabeza de cartel grande en móvil, botón de pausa que parece un enlace, enlace a la Tapa repetido y falta de evidencia de metadatos. Precio, estilo de cada DJ y enlace de soporte no son publicables. Evidencia: `.shots/pasada12/`, `.shots/codex/critica-p12.md`.

Despliegue (2026-12-18): Vicente autorizó subir la rama `claude/project-thread-pzn29u` (Gema, 5716371..e53e29b, sin force). Vercel desplegó e53e29b (ronda 12) en producción (READY). A petición de Vicente se añadió el dominio `winterfest.fiestadelatapanavares.es` al proyecto `winter-fest-2027` (verificado; DNS ya en Vercel). Comprobado: `/` 200, `/og-winter-2027.jpg` 200, ruta inexistente 404. `main` sin tocar.

Pasada 11 (2026-12-18, tras la ronda 12 del diseñador en Opus): build 0; audit 0 FAIL 0 WARN; LCP móvil 1344 ms, CLS 0, 55/60 fps, axe 0. Crítico nuevo: **7,65** (Diseño 7,5, Usabilidad 8, Creatividad 7,5, Contenido 7,5; SEO 8, Anim 8, A11y 8, WPO 9, Resp 7,5, Markup 8). Tercera pasada seguida en 7,65: los arreglos de la lista anterior salen de la crítica y entran otros. Pide: final de página con la gigante cortada bajo la cabecera y tramos sin compra entera (umbral al 100 %); enlace del pie tachado a 768; doble compra al volver de la 404; «11 DJs» con vacío y «Y con» en columna en móvil; grieta permanente en el rótulo de la portada; icono de pausa a medio morph. Crítica a ciegas de gpt-6.3-astra (misma evidencia, 2026-12-18): **7,6** (Diseño 8, Usabilidad 7, Creatividad 8, Contenido 7; SEO 7, Anim 7, A11y 8, WPO 9, Resp 8, Markup 7), en `.shots/codex/critica-p11.md`. Coinciden: compra cortada al final de página y tramos sin compra entera; continuidad del cambio de página desde la 404. Astra añade: la portada pierde la información a los 60 px en pantallas bajas (los créditos quedan bajo el pliegue), y radios de la rotura demasiado rectos. Precio y estilo de cada DJ no son publicables. Evidencia: `.shots/pasada11/`.

Pasada 10 (2026-12-18, tras la ronda 11 del diseñador en Opus por decisión de Vicente): build 0; audit 0 FAIL 0 WARN; LCP móvil 1456 ms, CLS 0,001, 57/60 fps, axe 0. Crítico nuevo: **7,65** (Diseño 7,5, Usabilidad 8, Creatividad 7,5, Contenido 7,5; SEO 8, Anim 8, A11y 8, WPO 8, Resp 8, Markup 8). Pide: isla pegada arriba con el 55-60 % vacío en el relevo (y60-y200); hueco en el pie por su altura mínima; tramos sin compra entera (ocultar la píldora solo con la gigante entera); portada 1024-1280; captura entera de «Copas a 4 €»; nieve que retrasa el FCP; grieta del pie en la N de ENE; borde naranja en la 404. Evidencia: `.shots/pasada10/`.

Pasada 9 (2026-12-17, tras la ronda 10 de Astra): build 0 errores; audit 0 FAIL 0 WARN; LCP móvil 1316 ms, CLS 0, 57/60 fps, axe 0. Crítico `landing-critico` nuevo: **7,65** (Diseño 7,5, Usabilidad 8, Creatividad 7,5, Contenido 7,5; SEO 8, Anim 8, A11y 7,5, WPO 7,5, Resp 8,5, Markup 8). Pide: compra duplicada cuando la píldora de cabecera convive con la gigante de Entradas y al volver de la 404 (d-91); relevo a y120 con medio cartel; `skipLinkFirst` (falso negativo del shoot, ya conocido); entrada de la portada (settledMs 6302); cuenta atrás de escritorio suelta; 404 sin grieta en el rótulo; hover de los enlaces del pie. La crítica a ciegas de gpt-6.3-astra no se pudo hacer: Astra llegó a su límite de uso hasta el 18-dic a las 03:53; hay que repetirla entonces (sesión nueva, `.shots/pasada9/`, brief en el scratchpad `critic-p9.md`). Evidencia: `.shots/pasada9/`.

Ronda 10 (2026-12-17): por decisión de Vicente la hace gpt-6.3-astra (Codex), no `landing-disenador`, porque Fable está en su límite hasta el 20-dic. Astra no puede cargar skills con la herramienta Skill: se le pide leer y seguir `awwwards` (SKILL.md, motion.md, quality.md, sus scripts de QA) y `choreograph`; queda anotado como excepción del playbook. Retratos v2 de Astra revisados (`.shots/codex/cartel/produccion/comparativa-retratos.png`; Dany BPM con otra foto real del presskit).

Pasada 8 (2026-12-16, tras la ronda 9 de `landing-disenador`: colisiones 13→0, pin más corto con raja en la cifra, cambio de página con scroll libre a 0,2 s y vigía a 2 s, grieta en las píldoras, h1 limpio, contraste 59/59, imágenes 1436→1243 KB): build 0 errores; audit 0 FAIL 0 WARN; LCP móvil 1320 ms, CLS 0,001, 58/60 fps, axe 0. Crítico `landing-critico` nuevo: **7,3** (7 / 7,5 / 7,5 / 7,5; SEO 8, Anim 8, A11y 7,5, WPO 8,5, Resp 8, Markup 8). gpt-6.3-astra a ciegas: **7,55** (7,5 / 7,5 / 8 / 7; dev 7/8/8/9/8/7). Coinciden en: la isla tapa nombres, línea, cuenta y píldora del cartel durante el relevo (`islaSobrePildora` 0,48), tramo central del pin con poca información, cortes de la isla en el cambio de página, precio de entrada (no publicable). Evidencia: `.shots/pasada8/`, `.shots/codex/critica-p8.md`.

Pasada 7 (2026-12-16, build tras rondas 8 y 9 de Astra): build 0 errores; audit 0 FAIL 0 WARN; LCP móvil 1332 ms, CLS 0,001, 58/60 fps, axe 0, sin desborde. Crítico `landing-critico` nuevo: **7,0** (Diseño 7, Usabilidad 7, Creatividad 7, Contenido 7; Animaciones 8, Accesibilidad 8, WPO 8, Responsive 8, SEO 7, Markup 7). Crítica a ciegas de gpt-6.3-astra (sesión nueva, solo evidencia): **7,8** (8 / 7,5 / 8 / 7,5; dev 7/8/8/8/8/7). Coinciden en: colisiones en «Primero la tapa» («PRIMEBO») y cifras de «El día», tramo «11 DJs» casi quieto, isla tapando titulares en la transición, 320 px, h1 con «Navares» repetido, contrastes por revisar, falta precio de entrada (no publicable: no se toca). Evidencia: `.shots/pasada7/`, `.shots/codex/critica-p7.md`. Ronda de Astra en código (lista B) documentada en DESIGN.md «Ronda 9».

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
