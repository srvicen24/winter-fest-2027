# DESIGN: Navares Winter Fest 2027

Escrito por `awwwards` (Fases 0 a 2) el 2026-12-12. Fuente de verdad del proyecto: `.landing/brief.md`.
Material de María (Marketing): `.landing/marketing-paso1.md`.

## Fase 0: Brief
- **Sujeto:** Navares Winter Fest, primera edición. Fiesta de DJs el sábado 9 de enero de 2027,
  desde las 19:30, en la Carpa Festera de Navares (Caravaca de la Cruz), justo después de la XXIX
  Fiesta de la Tapa. Aforo de 1000.
- **Público:** gente joven y adulta de Navares y la comarca, en el móvil, que llega desde Instagram
  o WhatsApp, muchos desde la web de la Tapa.
- **Trabajo de la web:** que compren la entrada en Fourvenues. Todo lo demás sirve a eso.
- **Material:** el cartel (IA) como única imagen propia del evento; presskits de Javi Boss y Rosee M
  (fotos); Dany BPM y Di Carlo en zip; el resto del line-up solo con nombre. Medios generados con
  Higgsfield (bloque "Generado" del brief).
- **Idioma:** español. **Restricciones:** una sola página más el 404 (conflicto anotado en el brief);
  sin pantalla de carga; nada que no esté en "Datos que se pueden publicar".
- **Supuestos explícitos:** el enlace de compra es el del brief; `landing-tester` comprueba que
  coincide con el que usa la web de la Tapa.

## Fase 1: Conceptos
| | A. El deshielo (material del cartel) | B. La tarde que se hiela (tiempo del día) | C. La lona de la carpa (lugar) |
|---|---|---|---|
| Idea | La isla helada del cartel está entera arriba; al bajar se agrieta y suelta sus trozos, y en cada hueco aparece un dato de la noche | De las 14:00 de la Tapa a las 19:30 de la carpa: el color de la página baja de día a noche helada | La página es la carpa: la lona se abre por secciones como cortinas y dentro está la fiesta |
| Ancla | El cartel es la única imagen propia del evento: la isla helada flotante con flores de hielo | Los dos horarios reales del 9 de enero | Se celebra en la Carpa Festera |
| Momento estrella | Escenario fijo donde la isla, cortada en esquirlas (clip-path sobre una sola imagen), se abre con el scroll y deja el titular y la fecha en la grieta | El fondo y la tinta enfrían con el scroll a través de una variable global | La lona se abre en cada sección |
| Emoción | Frío que se rompe en fiesta | Paso del tiempo | Expectación |
| Verbo | crujir y soltarse | enfriarse | descorrer |
| Captura | La isla partida en el aire con "9 de enero" brillando en la grieta | El mismo titular en dos colores | La lona a medio abrir |
| O / F / Fe / P | 4 / 5 / 4 / 2 | 3 / 4 / 5 / 3 | 3 / 3 / 4 / 4 |

**Elegido: A.** Sale del único objeto propio del evento, da reglas para todo (esquirlas en las fotos,
en los cortes de sección y en el 404) y se puede construir con una sola imagen. B se parece al
ejemplo "Brasa" de concepts.md y se descarta como estructura; C es portable a cualquier fiesta en
carpa. De B se roba un detalle: la sección "El día entero" pone las dos horas reales una sobre otra.

### Concept Card
Ronda 14 (2026-12-18): Vicente cambia el momento estrella. La isla que se agrietaba y estallaba sale
del scroll («muy cutre»); entra la lona de la carpa. El hielo sigue siendo la identidad (el cartel, la
isla de la portada, las grietas entre secciones, las cifras partidas, la esquirla del 404) y
la lona es el sitio al que lleva. La tarjeta de antes queda debajo, como historia.
```
Idea:        Bajas del cartel de cine y la lona de la carpa se cierra como un telón; al abrirse estás
             dentro, de noche, con la hora en grande.
Metaphor:    El telón de una carpa de fiesta: la tela cierra la calle y, al descorrerse, enseña la
             sala con las bombillas encendiéndose y los focos de la cabina barriendo.
Signature:   Tramo fijo (patterns.md "sticky stage") con un solo driver (src/motion/lona.ts): un
             progreso del scroll mueve los dos paños, la profundidad de techo y fondo, las
             bombillas en cadena y los cuatro rótulos; los haces de la portada y los focos de la
             cabina son el mismo sistema de luz, en el mismo reloj.
Emotion:     Primeros 3 s: el cartel quieto, la nieve y los haces barriendo detrás de las caras.
             Luego la expectación del telón y la sala que se enciende.
Motion verb: descorrer: la tela entra pesada y despacio; la luz llega después, en cadena.
             En el resto de la página sigue el de siempre, crujir y soltarse (grietas y cifras).
Screenshot:  Los dos paños recogidos a los lados, las guirnaldas encendidas, los focos azules de la
             cabina y «19:30» en grande en el centro.
```
Tarjeta de las rondas 1 a 13:
```
Idea:        La isla helada del cartel se agrieta al bajar y, en cada grieta, aparece un dato de la noche.
Metaphor:    El deshielo: un bloque de hielo que cruje, se parte en esquirlas y deja salir la fiesta.
Signature:   Escenario fijo (patterns.md "sticky stage" + motion.md "Pinned chapters") con la isla
             cortada en 7 esquirlas por clip-path sobre una sola imagen; un único driver (progreso
             del scroll) las separa en capas y abre la grieta donde entran titular, fecha y hora.
Emotion:     Primeros 3 s: frío, silencio y nieve; luego el primer crujido y la luz de la fiesta.
Motion verb: crujir y soltarse: un golpe seco y corto, y después el trozo se desliza despacio.
Screenshot:  La isla partida en el aire, las esquirlas separadas, y "Sábado 9 de enero · 19:30"
             brillando en cian dentro de la grieta.
```
**En reposo:** la nieve cae (una capa ligera de partículas en el mismo reloj de GSAP) y la isla flota
arriba y abajo unos píxeles. Con movimiento reducido: isla quieta y entera, sin nieve, todo visible.

**Scroll:** Lenis en toda la página, suave y nunca secuestrado: el escenario fijo dura dos
pantallas en escritorio y 1,4 en el teléfono (desde la pasada 4), y el resto de la página corre
libre.

## Fase 2: Sistema de dirección de arte

### Paleta (sale del cartel: noche polar, nieve, el "9" cian)
| Rol | Hex | Uso |
|---|---|---|
| ground | `#031127` | fondo, la noche helada detrás de la isla. Es la noche del cartel (ronda 8; antes `#061226`): el plano de fotos de la portada se funde en este mismo color y no hay costura |
| ink | `#EEF6FF` | texto, nieve |
| muted | `#93AECD` | texto secundario (AA sobre ground: 8,1:1) |
| line | `rgba(238,246,255,0.14)` | filetes y bordes de las esquirlas |
| accent | `#62E5FF` (ronda 8; antes `#4FD8FF`) | el cian del "9" del cartel: la luz de la fiesta. Fecha, hora, foco y lo que se enciende cuando algo cruje (la luz entre las esquirlas, el relleno de la píldora y los enlaces al señalarlos, el destello de las grietas) |
| frost | `#CFE8FF` | botón principal (píldora) en reposo, tinte de las luces en el duotono, la grieta dibujada bajo el nombre activo del line-up |
Justificación de un azul que podría parecer "gradiente de IA": viene del cartel, que es la
identidad; no hay degradados morados ni manchas de luz.

### Tipografía (2026-12-16, ronda 8)
Dos familias, cada una con su papel:
| Papel | Familia | Dónde |
|---|---|---|
| reparto y rótulos | **Anton** 400 (Google, OFL; `public/fonts/anton-400-normal.woff2`, 18 kB) | los nombres de los DJs (en la portada, desde la ronda 37, solo en el teléfono tumbado: en el resto se ve el logo de cada uno), los titulares de sección, las cifras (14:00, 19:30, 4 €), la compra grande, la marca de la cabecera |
| fechas | Anton inclinada (la inclina el navegador: es letra de palo y el sesgo sale limpio) en `accent` | "Sáb 9 ene 2027 / 19:30" y la fecha de la sala (la del pie se fue en la ronda 36). Lleva la inclinación del rótulo |
| texto y controles | **Archivo** variable, redonda | ficha, créditos, menú, botones pequeños, párrafos |
| rótulo | dibujo vectorial del cartel (`src/assets/cartel/winter-fest.svg`, de Astra) | solo "WINTER FEST" en la portada, en línea dentro del `<h1>`, cuyo nombre accesible es "Navares Winter Fest" |
Se probó Anton frente a Archivo condensada (la de las siete rondas anteriores: anchura 68, peso
900) en los cuatro nombres y en los titulares, en navegador
(`.shots/pasada8-vuelta/tipografia-*.png`). Al mismo cuerpo ocupan casi lo mismo (a 1440: 178,
183, 156 y 154 px frente a 179, 181, 159 y 154), así que no se elige por lo que cabe. Se elige
Anton por el dibujo: es letra de cartel de cine, más alta y con contraformas más cerradas, y deja
aire entre "JAVI" y "BOSS" donde Archivo, tan apretada, los pega; junto al rótulo inclinado del
cartel, Archivo se lee como interfaz. Archivo se queda de texto. Se va la cursiva de Archivo
(101 kB que solo servían a las fechas) y con ella el estirado de anchura de los nombres del
line-up, que animaba la maquetación. En la carga van Anton (18 kB) y Archivo redonda (90 kB),
después de la imagen de la portada.

**La niebla se quitó (2026-12-14, ronda 6).** Entre la portada y el escenario hubo un banco de
niebla en `frost` desde la pasada 2, retocado en la 4 y en la 5. Tres críticos seguidos, cada uno
sin ver el anterior, lo leyeron igual: elipses grises difuminadas. Era el accesorio más débil de
la página y el único que no salía del cartel, así que se aplicó el "quita un accesorio" de la
Fase 4 del lead en vez de otro retoque. No queda ninguna capa entre la portada y el escenario:
ni marcado, ni estilos, ni código en el driver.
**El relevo de la ronda 7 (sustituido en la ronda 8; ver "Ronda 8: la portada es un cartel de cine").** Sustituía a la
"llegada de la isla" de la ronda 6, donde la isla del vídeo se iba por arriba y otra subía desde
abajo: había un tramo de scroll sin isla y luego una isla distinta. Ahora hay una isla en pantalla
desde el primer scroll hasta que cruje:
- Arriba del todo la isla es la del vídeo. Con el primer scroll, el recorte nítido (la isla del
  escenario) se funde encima de ella, en su sitio y a su tamaño, del 0,4 % al 12 % de la salida
  de la portada. Va con el scroll y no en un golpe: el recorte tiene más luz y más color que el
  fotograma del vídeo, y puesto de golpe la isla "se encendía". Encaja porque es el mismo dibujo:
  su marco está medido sobre los dos pósteres (`EN_POSTER`, en `src/motion/deshielo.ts`; hay
  que volver a medirlo si cambian).
- Con la isla ya entera, la imagen de la portada (vídeo, póster y velo) se queda fija en la
  pantalla y se funde por debajo, del 12 % al 46 %: queda la noche. No hay isla a medio ver
  sobre el fondo liso.
- La isla viaja de ahí al centro del escenario y crece hasta su tamaño (`power2.inOut`, del 8 %
  al 100 %): llega parada justo cuando la portada ha terminado de subir, y cruje poco después.
  Mientras está encima de la del vídeo no respira; el vaivén de reposo crece con el viaje.
- El rótulo y los datos de la portada suben con la página por delante de la isla; el botón de
  compra de la portada no se tapa nunca. El velo de los datos se deshace antes de llegar al borde
  de su caja (`closest-side`): sobre la isla no hay ningún corte recto. El rótulo lleva otro
  velo de noche, más ligero, que solo está mientras cruza las flores de la isla, que son casi
  blancas (`--velo`, del 6 % al 24 %; lo pone el driver).
- A medias, a propósito: la portada se va a rehacer (ronda 8) y este relevo con ella. En el
  teléfono la isla pasa por detrás de la columna de datos entre el 30 % y el 50 % y se ve
  apagada bajo los dos velos.
Cómo está hecho: la sección del deshielo empieza arriba del todo, por detrás de la portada (sube
el alto de la portada, `--hero-alto`, que mide el driver), así que el escenario está fijo desde
el primer píxel y la isla no tiene que perseguir a la página; la imagen de la portada pasa a
`position: fixed` con el motor arrancado. Las dos están quietas en la pantalla: no hay
compensación de scroll en el hilo principal ni temblor con el dedo. El relevo espera a que la
isla del escenario esté descargada (va con prioridad baja para no competir con el póster, que es
el LCP); hasta entonces la portada se queda como está. El aire bajo la fecha
(`--deshielo-aire`) no es el tramo sin isla y no cambia: es lo que sube el line-up. Con
movimiento reducido o sin JS no hay relevo: la portada con su imagen fija y, debajo, la isla
quieta del escenario.

### Forma
Una regla: **solo las píldoras son redondas** (botones y barra fija, 999px). Todo lo demás tiene
arista viva de hielo: imágenes y bloques sin radio, cortados por clip-path.

**El deshielo fuera del escenario (2026-12-12, pasada 2 de QA).** El crítico entendía el deshielo
solo en el 404; en la portada el hielo era decorado. El motivo de la esquirla baja a las secciones
planas con cuatro gestos, todos con el mismo verbo, y el escenario sigue siendo el único momento
firma:
- Las fotos de los DJs son esquirlas: cuatro polígonos irregulares, uno por DJ, en vez de la
  esquina cortada. Duotono de verdad desde la pasada 5: la foto en grises con contraste alto
  (`brightness(1.02) contrast(1.65)`; los fondos de estudio son gris medio y aplanaban la cara),
  multiplicada por `frost` (las luces, en hielo) y con `ground` encima en modo `screen` (las
  sombras caen exactamente en la noche de la página). No hay caja de relleno: la silueta de la
  esquirla es la foto. Lo único añadido es un reflejo frío que entra por arriba a la derecha
  (`ground` con un 18 % de `accent`, apagado antes de media altura) para que el canto se lea
  también en la foto de fondo negro (Rosee M); abajo, esa foto se funde con la noche a propósito.
  (Ronda 7, 2026-12-15: los medios tonos suben, la capa en `screen` es un paso más clara que
  `ground` y la esquirla lleva un filo de luz; ver "Retratos" en el plan de composición.)
  (Antes: multiplicado por `frost` sobre un suelo plano de `ground` con un 26 % de `muted`; las
  caras quedaban en gris medio dentro de una caja azul.)
- Entre sección y sección hay una grieta (trazo quebrado con ramas), no un filete: al entrar cruje
  de izquierda a derecha encendida en `accent` y se enfría hasta quedar en una línea de hielo.
  Desde la pasada 4 la grieta es el borde real de los paneles con textura: el fondo de hielo de
  "Copas" y el de "Entradas" suben y bajan hasta ella y se recortan por su mismo trazo
  (`clip-path` con los puntos de `src/data/grieta.ts`, que también dibuja el SVG; alto en
  `--grieta`, escala en `--gs`). Antes cada grieta flotaba en una franja lisa de unos 55 px
  entre dos texturas. El alto de la grieta es `max(36px, 3,9vw)`: se quita el tope de 76 px que
  tenía, para que trazo y recorte escalen juntos en pantallas anchas.
- "Y con": el separador es una esquirla pegada al nombre que le sigue (`::before`, cada nombre
  sin partir). Ninguna línea empieza ni acaba en esquirla: la primera de cada línea queda fuera
  del recorte de la lista. Desde la pasada 5 los nombres van en línea con `text-wrap: balance`
  (no queda uno solo en la última línea: 3 y 4 a 1440; 2, 2 y 3 de 560 a 1280) y por debajo de
  560 px la lista es una columna, un nombre por línea y sin esquirlas (antes, a 390, salían tres
  sueltos y dos pares con esquirla).
- Las dos cifras que son de la fiesta están rotas: `19:30` (la hora a la que se rompe el hielo) y
  el euro de `4 €`. La mitad desplazada es una copia sin texto para lectores de pantalla; `14:00`,
  la hora de la Tapa, va entera.
- La frase del escenario lo dice: "Sales de la Tapa y rompes el hielo en la Carpa Festera."

### Lenguaje de movimiento
- Ease única: `expo.out` para lo que entra y `power2.inOut` para lo arrastrado por el scroll.
  Una excepción con motivo: la salida de las esquirlas va en `power1.in`, porque lo que se suelta
  coge velocidad.
- Crujido: 0,14 s; deslizamiento: 0,9 a 1,4 s; escalonado de 40 ms.
- Hover de primarios (2026-12-12, pasada 2 de QA): la píldora es hielo (`frost`) y al señalarla se
  inunda de `accent`, la luz de la fiesta, con un halo cian; el texto se parte en dos mitades por
  clip-path, sube la de arriba y entra la línea nueva. Antes se llenaba de `ink` y el cambio de
  `frost` a casi blanco no se veía. Texto `ground` sobre `accent`: 11,2:1.
- El golpe seco es instantáneo: color, relleno y línea cambian en el mismo fotograma en que llega
  el puntero o el foco (el color nunca se anima; con el dedo espera 90 ms, ver "Pulsado con el
  dedo"); lo que se mueve es lo que viene después
  y la vuelta, que se suelta despacio. Así el estado final del hover se ve aunque la pestaña no
  esté pintando fotogramas.
- Pulsado con el dedo (2026-12-13, pasada 4): en puntero grueso (`pointer: coarse`) el estado
  pulsado de píldoras, enlaces y marca espera `--toque` (90 ms) antes de verse, y la vuelta sigue
  siendo inmediata. Un dedo que empieza un scroll sobre "Comprar entradas" deja de pulsar antes de
  esos 90 ms y el botón no se enciende ni se parte; un toque de verdad sí. La espera es solo CSS
  (retardos de transición). Con ratón y con teclado el golpe seco no cambia.
- Toque corto (2026-12-13, pasada 5): un toque rápido se levanta antes de los 90 ms y no se veía
  nada. Al levantar el dedo (`pointerup` de un puntero que no es ratón, sin desplazamiento; si el
  gesto acaba en scroll el navegador manda `pointercancel` y no pasa nada), `src/motion/ui.ts`
  pone `.is-pulsada` 150 ms en la píldora, el enlace o la marca: el mismo relleno y el mismo
  crujido, sin espera. No retrasa el clic ni la navegación. Un solo oyente en `document`.
- Enlaces de texto (2026-12-13, pasada 3): la línea de un enlace es una grieta, la misma de los
  cortes entre secciones. Los que van dentro de la página la llevan recta en reposo; al
  señalarlos, texto y línea pasan a `accent`, la línea se quiebra de golpe (con su rama, 2 px) y
  la flecha da el golpe; al salir se endereza despacio. Los del menú no llevan línea en reposo:
  al señalarlos se encienden y la grieta aparece ya rota. Es un pseudo-elemento recortado por
  `clip-path` (dos polígonos con los mismos vértices).
- Marca (2026-12-13, pasada 3): reacciona entera. Se enciende en `accent`, "WINTER FEST" y
  "NAVARES" se separan de un golpe seco y debajo aparece la grieta. Desde la pasada 5 se separan
  solo de lado, sobre la misma línea base (antes una subía y la otra bajaba, y se leía
  descolocada), y la marca lleva 0,6 em de aire a cada lado, compensado con margen negativo:
  sigue alineada al margen de la página y "NAVARES" queda a 8 px del cerco de foco.
- Grietas y cifras rotas: crujen una vez al entrar en pantalla (la clase la pone `alPasar`, `src/engine/disparo.ts`;
  el golpe es `translate` en 0,14 s y la suelta, `rotate` en 1,3 s). Con movimiento reducido o sin
  JS ya están rotas y frías.
- Línea de tiempo del escenario (2026-12-14, ronda 6), en progreso del tramo fijo. Escritorio:
  el tramo dura 1,45 pantallas (`245svh`; 1305 px a 1440 × 900 y 1044 px a 1280 × 720), cruje en
  0,08, las esquirlas llegan a su sitio en 0,58 y la frase está entera hacia 0,45, a unos 590 px
  de quedar fijo. Teléfono: una pantalla, cruje en 0,06, sitio en 0,55, frase entera hacia 0,40.
  (Hasta la pasada 5 el escritorio tenía dos pantallas, 1800 px, crujía en 0,20 y la frase no
  estaba entera hasta los 1000 px: una pantalla de isla sola antes del primer dato, y el line-up
  500 px más abajo que ahora.)
- Final del escenario (2026-12-13, pasada 5): solo caen las esquirlas de abajo, las que abiertas
  llegan por debajo de la fecha, que es por donde entra el line-up (tres en escritorio, cuatro
  en el teléfono). Siguen su camino hasta salir del encuadre, cada una lo que le falte (se mide
  su caja, ceñida al dibujo, contra el borde), y dejan de pintarse fuera. La caída no tiene hora
  fija: acaba cuando el rótulo "LINE-UP" asoma por abajo (hacia 0,84 en escritorio; en el teléfono
  el borde es el de la barra de compra, hacia 0,73) y dura 0,26 del tramo. En escritorio empieza
  justo cuando las esquirlas acaban de abrirse: no hay parada entre una cosa y otra.
  Las de arriba (cuatro en escritorio, tres en el teléfono) no se van: se quedan abiertas
  alrededor de la frase, siguen abriéndose un 10 % más hasta el final y suben con el escenario
  cuando se suelta. Regla: desde que la frase está entera hasta que el escenario se suelta, en
  cada fotograma hay hielo en pantalla o el rótulo del line-up ya ha entrado; no hay un tramo de
  frase sola sobre estrellas. (Pasada 4: salían las siete y quedaba la frase sola de 0,85 a 1,00
  en escritorio y de 0,80 a 1,00 en el teléfono. Pasada 3: se apagaban por opacidad las siete a
  la vez y se veía como un corte.)
- El line-up llega cuando se va la fecha: el driver mide el aire que queda bajo la fecha y lo
  publica en `--deshielo-aire`; el line-up sube exactamente eso. Al soltarse el escenario, el
  rótulo va a un padding de la fecha (unos 100 px en escritorio y 56 en el teléfono), no a 240 o
  450. Antes subía 16svh fijos.
- Entrada del rótulo de la portada (2026-12-13, pasada 3): "WINTER / FEST" entra por líneas con
  máscara, como antes, pero en CSS (`translate` y `rotate`, una vez, 1,2 s con `--ease-out`, la
  segunda línea 80 ms después) y no en la línea de tiempo de GSAP. Motivo: con el vídeo de portada
  el rótulo esperaba al script y a la tipografía y no aparecía hasta los 3,9 s en un móvil lento.
  Ahora se pinta con el primer fotograma; si Archivo no ha llegado, sale en un respaldo condensado
  y negro del sistema y cambia al llegar la fuente. Con movimiento reducido o sin JS está fijo.
  Desde la pasada 4 cada línea tiene su máscara (`clip-path` ceñido a la base de las letras) y
  "/// NAVARES" es la tercera línea, con la suya: sube 200 ms después de "WINTER". Antes la
  máscara de "FEST" bajaba hasta "NAVARES" y lo pisaba al entrar.
- Nieve (2026-12-13, pasada 3): el lienzo se pinta a 0,75 de la resolución de la pantalla. Los
  copos son puntos difuminados y no cambia su aspecto; son un 44 % menos de píxeles por fotograma.
- Line-up: el nombre activo es el último cuya fila ha cruzado el 55 % de la pantalla. Se calcula
  de la posición, no de eventos, así que acierta tras un salto (ancla, tecla Fin) y con
  movimiento reducido, donde cambia sin animación.
- Fila del line-up (2026-12-14, ronda 6): la línea bajo cada nombre es hielo sin romper y se
  rompe bajo el nombre que está puesto. Con JS ya no es un borde: es un filete recto y, encima,
  una grieta con el trazo de los cortes entre secciones (`src/data/grieta.ts`, en espejo de una
  fila a otra, a la escala de la fila). Dos capas. Estado: al ponerse un nombre (por scroll,
  puntero, foco o clic), su filete se recoge hacia la derecha y la grieta se dibuja desde la
  izquierda, a la vez, en 0,5 s con la curva del crujido, y la luz `accent` la recorre y se apaga
  en 1,4 s, como en los cortes; al dejar de estarlo vuelve el filete, sin animación. También en
  el teléfono, donde la fila puesta es la que cruza el 55 % de la pantalla. Evento: al señalar la
  fila o llegar a su nombre con el teclado, la luz vuelve a la grieta en el mismo fotograma, con
  halo, y se queda mientras dure, y el nombre la recoge: un resplandor `accent` en dos capas
  (un filo de 0,05 em pegado a la letra y un halo de 0,26 em), de la familia del de la fecha del
  escenario. El resplandor se pone en `.dj__nombre` y el botón de dentro lo hereda con
  `text-shadow: inherit`: el navegador se lo quita a los botones y sin esa línea el nombre no se
  enciende (así salió en la primera construcción de la ronda; se vio en las capturas). Al irse
  se apaga despacio. Así la fila responde dentro de su caja, con
  el verbo del concepto, y no solo en el retrato del otro lado. Con movimiento reducido la grieta
  está o no está, sin dibujarse, y la luz se enciende sin transición.
- Retratos del marco (2026-12-14, ronda 6): los que no están puestos tienen área cero (la
  cortinilla es un `clip-path` cerrado) y la carga diferida no los pedía hasta ponerse: la
  primera vez la cortinilla barría una esquirla vacía, y vacía se veía clara, porque la capa de
  `frost` del duotono se pintaba sola. Ahora se piden los cuatro cuando la lista está a una
  pantalla de entrar (solo donde hay marco) y se decodifican antes de pintarse, y una esquirla
  sin foto cuenta como una foto negra: se funde con la noche, igual que los fondos negros.
- Line-up con teclado (2026-12-13, pasada 5): en escritorio, donde el retrato es uno y cambia,
  cada nombre de cabeza de cartel es un botón de verdad (`<button type="button" aria-pressed>`
  dentro de su `h3`): pone su retrato en el marco y `aria-pressed` dice cuál está puesto, lo
  cambie el scroll, el puntero, el foco o el clic. Lo monta `src/motion/ui.ts` solo donde hay
  marco (desde 900 px y con JS); en el teléfono cada fila ya tiene su miniatura y no hay botón ni
  parada. No parece un enlace: sin línea, sin flecha y con el cursor normal. Al señalarlo o
  enfocarlo, el nombre da el golpe seco de lado (0,05 em en 0,14 s) y lleva el cerco de foco del
  sistema; el que está puesto lleva una esquirla en `accent` colgada en el margen (con el golpe
  crece y gira), así el estado no depende solo del color. Con el teclado, el foco ya pone el
  retrato (como señalar la fila) y al salir de la lista vuelve a mandar la posición. (Pasada 4: las filas eran `li` con
  `tabindex`, paradas que no eran controles. Se eligió el botón y no quitar las paradas: sin
  ellas el teclado no podía ver los cuatro retratos.)
- **Cambio de página, 404 ↔ inicio (2026-12-15, ronda 7).** Con el ClientRouter de Astro y el
  ciclo del motor del lead (`leave` mientras se pide la página, `cleanup`, `enter`:
  `src/engine/astro.ts`, `src/engine/transition.ts`); el aspecto está en `src/motion/paso.ts`.
  El verbo es el del concepto, crujir y soltarse. (Los tiempos de esta tabla, y los 6,5 s de
  espera de más abajo, son los de la ronda 7: los vigentes están en «Ronda 9 · vuelta de la
  pasada 7», apartado del cambio de página.)
  | Qué | Cuándo | Cuánto | Curva |
  |---|---|---|---|
  | Salida: las placas (una copia de la página, partida por la grieta) se separan 5 px y se enciende la luz de la grieta | 0 | 0,14 s | `--ease-crack` |
  | Salida: quietas, con la grieta encendida, hasta que llega la página | 0,14 s | 0,16 s | |
  | Entrada: el texto de la página que se va (titular, párrafo, botones) se deshace en sus placas | 0 | 0,22 s | `power1.out` |
  | Entrada: las placas se sueltan, una hacia arriba y otra hacia abajo; por el hueco se ve la página nueva | 0 | 0,85 s (la de abajo sale 60 ms después) | `power3.inOut` |
  | Entrada: la luz se apaga | 0,05 s | 0,35 s | `--ease-soft` |
  | Entrada: el trozo de isla viaja de su sitio en una página a su sitio en la otra, y su recorte pasa de esquirla a isla entera (o al revés) | 0,12 s | 1,10 s | `power2.inOut` |
  | En la portada: el trozo aterriza sobre la isla del cartel, que no se pinta mientras cruza (`html.isla-en-camino`), y se funde sobre ella (ronda 8; antes, sobre la isla del vídeo) | 1,22 s | 0,25 s | `--ease-soft` |
  Lo que sale va más rápido que lo que llega: el texto viejo se ha ido antes de que el hueco
  enseñe el titular nuevo, que ocupa el mismo sitio de la pantalla (en la primera versión las
  placas tardaban 1,10 s y a los 650 ms se leían los dos titulares a trozos), y el trozo de isla
  sale después que las placas y llega cuando ya no están.
  No se mueven: la cabecera (pasa por encima, es la misma en las dos páginas), la nieve (el
  lienzo persiste y sigue cayendo por delante) y la página nueva, que no repite su entrada (ni el
  rótulo con máscara de la portada ni el titular del 404: quien llega por navegación interna ya
  las ha visto; la transición es la entrada). El trozo de isla solo cruza entre la esquirla del
  404 y la isla de la portada con la portada arriba del todo; hacia un ancla (`/#lineup`) o al
  volver a una portada con scroll, las placas se abren sobre la sección y la esquirla se va con
  su placa. Si la página que se va es la portada con scroll (atrás desde mitad de página), las
  placas no llevan copia: son noche lisa que se cierra sobre la grieta (0,45 s) y se abre sobre
  el 404. Una navegación nueva a mitad de cambio recoge el telón y empieza de cero. Si la página
  nueva no llega (la petición falla o se queda colgada), a los 6,5 s el telón se abre sobre la
  página que hay y el scroll vuelve; si llega más tarde, entra sin transición. Con
  movimiento reducido no hay nada de esto: el cambio es inmediato. Las anclas de la misma página
  siguen siendo de Lenis (el router apunta la entrada del historial y Lenis hace el viaje).
- Entrada de la portada (`data-intro`): la nieve empieza, la isla sube flotando 24 px, y "WINTER FEST"
  entra por líneas con máscara (desde la pasada 3 el rótulo lo hace en CSS: ver más arriba).

### Plan de composición
```
1 PORTADA (cartel de cine)                 2 DESHIELO (escenario fijo, 2 pantallas)
┌───────────────────────────────────────┐  ┌───────────────────────────────────────┐
│Winter Fest NAVARES   Line-up  El día   │  │        ◆   ◆                          │
│ [JB]   [DB]  primera edición [DC] [RM] │  │   ◆    LA TAPA ACABA Y LA NOCHE  ◆    │
│JAVI BOSS DANY BPM <isla> DI CARLO ROSEE│  │      SIGUE EN LA CARPA FESTERA        │
│        W I N T E R   F E S T           │  │  ◆   SÁBADO 9 DE ENERO · 19:30   ◆    │
│          /// NAVARES ///               │  │        ◆      ◆      ◆                │
│      SÁB 9 ENE 2027 / 19:30            │  └───────────────────────────────────────┘
│  Carpa Festera… · Después de la Tapa   │  esquirlas de la isla abriéndose en capas
│Y CON los siete ……… [Comprar entradas]  │
└───────────────────────────────────────┘
Teléfono: los cuatro en dos parejas (JB · DB arriba; DC · isla · RM abajo), cada nombre bajo su
cara; rótulo, ficha y «Y con» en columna; la compra es la barra fija.
3 LINE-UP (la ficha)                       4 EL DÍA ENTERO (Datos)
┌───────────────────────────────────────┐  ┌───────────────────────────────────────┐
│┌─────────────────┐  JAVI BOSS          │  │14:00  XXIX Fiesta de la Tapa          │
││ retrato grande, │  DANY BPM ~~~~~     │  │       tapa + quinto, 2 €  → web Tapa  │
││ de cuerpo, frío │  DI CARLO           │  │19:30  Navares Winter Fest             │
││ (media pantalla)│  ROSEE M            │  │       Carpa Festera                   │
│└─────────────────┘  Y CON: los siete   │  └───────────────────────────────────────┘
└───────────────────────────────────────┘
5 LA BARRA (Par asimétrico)                6 ENTRADAS + PIE (Final)
┌───────────────────────────────────────┐  ┌───────────────────────────────────────┐
│COPAS A                                 │  │COMPRAR                                │
│4 €  (mega, 42vw)                       │  │ENTRADAS   (píldora gigante)           │
│4 €  Y para comer: bocadillos, ...      │  │Aforo 1000 · compra en Fourvenues      │
└───────────────────────────────────────┘  │~grieta~ ◆ @fiestasnavares · la Tapa   │
                                           │SÁB 9 ENE 2027  (de lado a lado)       │
                                           └───────────────────────────────────────┘
Móvil: barra fija en píldora abajo con "faltan N días" y "Comprar entradas" (de Nameless Winter,
resuelta en móvil, que allí falla). Desaparece cuando la sección Entradas está en pantalla.
404: una esquirla sola flotando; "Esta página se ha derretido" y vuelta al inicio. Al volver,
la página cruje y la esquirla se completa hasta ser la isla de la portada (ver "Cambio de página").
```
**Cabecera (2026-12-12, pasada 2 de QA).** Dos estados y ninguno más. Arriba del todo es
transparente. En cuanto la página se mueve es una barra: banda de `ground` con filete `line`, de
lado a lado, con la marca, el menú y, en escritorio, la píldora de compra; se queda al bajar y al
subir, también en el móvil y con movimiento reducido. (Antes la marca y el menú se apartaban al
bajar y volvían al subir, y la píldora llevaba un cerco grueso de `ground`: el crítico contó
demasiados estados.) La regla del lead de que la interfaz fija no choque con el contenido se cumple
con el fondo propio: nada se lee a través de la barra. La píldora solo se aparta mientras hay un
botón de compra de la página entero a la vista (el de la portada o la píldora gigante). La regla,
desde la ronda 7 (2026-12-15): **nunca falta un botón de compra entero**. Entra en cuanto el
borde de arriba del botón de la página toca el borde de abajo de la banda, en los dos sentidos,
y no se va hasta que el de la página ha entrado entero. Mientras uno de la página está a medias
(tapándose bajo la banda o entrando por abajo) se ven los dos, uno entero y otro partido: la
regla anterior, "nunca dos", dejaba con el scroll parado a media altura un botón partido bajo la
cabecera y ninguno entero. Se va en 0,25 s y entra en 0,6 s. La barra de compra del teléfono
sigue la misma regla desde la ronda 7: se aparta solo mientras la píldora gigante de Entradas
está entera a la vista y vuelve en el pie (antes se iba al entrar la sección y no volvía: en un
teléfono bajo se llegaba al final de la página sin ningún botón de compra en pantalla). En el
móvil la compra es de la barra de abajo: una caja opaca en píldora sobre un velo de `ground`, y
cada sección termina con un hueco igual a la barra más 16 px.
**Compra en la portada (2026-12-13, pasada 3; la composición cambió en la ronda 8, la voz de la píldora sigue).** En escritorio la píldora de la portada era la
más pequeña de la composición. Ahora habla como la gigante del final (display condensada, en
mayúsculas, hasta 2,15 rem), va sola en su fila y debajo quedan la cuenta atrás y "Ver el
line-up". La portada tiene ya su vídeo a sangre (imagen fija como respaldo y con movimiento
reducido), con velo de `ground` arriba y abajo.
**Portada en el teléfono (ronda 7; sustituida en la ronda 8).** La imagen ya no llena la portada a lo alto: va a
lo ancho, pegada arriba, con la isla entera a la vista (antes salía más ancha que la pantalla y
sus carámbanos caían detrás de "WINTER"), y se deshace en la noche por abajo. Sube lo justo
(`--sube`) para que la punta de la isla acabe encima del rótulo, que queda sobre cielo limpio,
sin meter las flores debajo de la cabecera. "NAVARES" sale en el mismo blanco que en escritorio:
el rótulo va por delante de la columna de datos y el velo de los datos ya no lo agrisa. En
pantallas bajas no cabe todo y el rótulo monta sobre la base de la isla, como antes.
Abierto: como la imagen ya no ocupa la pantalla entera, Chrome cuenta el primer fotograma del
vídeo como LCP en el teléfono (4,3 s con la red y la CPU estranguladas; antes era la línea de la
fecha, 0,8 s, porque una imagen a pantalla completa no cuenta). El póster se ve desde el primer
pintado; es la medida la que empeora. Se arregla al rehacer la portada (ronda 8).
**Pausa del vídeo (pasada 4; desde la ronda 8 la portada no lleva vídeo y el botón no se pinta).** "Pausar el vídeo" va en la primera fila de la columna
de datos, a la derecha de "Primera edición" y en su misma línea base: 14 px (`--t-s`), área de
toque de 44 px y borde derecho en el de la columna. Antes flotaba suelto, a 11 px, en el centro
de la portada. Es la primera parada del tabulador de la portada, antes de la compra.
**La barra (2026-12-14, ronda 6).** En escritorio el precio es el cartel de la sección: 42vw de
cuerpo (605 px a 1440), y la frase de la comida cuelga de su línea base, pegada a la cifra a un
medianil, con más cuerpo que el texto corrido (hasta 2,4 rem). Es una fila flexible alineada por
la última línea base, no la rejilla: el ancho lo pone el glifo. Antes el precio iba a 30vw en
siete columnas y la frase en la columna 9, abajo: entre los dos quedaban unos 450 px vacíos en
el centro de la pantalla. El teléfono no cambia: la frase va debajo.
**Finales de sección (2026-12-13, pasada 5).** La placa de hielo de Entradas llega hasta el filete
del pie (antes el pie dejaba encima 6 unidades de margen: una franja lisa de unos 85 px entre la
textura y la raya). La última fila de "El día entero" no lleva filete debajo: la cierra la grieta
(con los dos se veía una raya doble).
**Esquirla del 404 (2026-12-13, pasada 5).** La página enseña solo un trozo de la isla, así que
baja solo ese trozo: `src/assets/cartel/esquirla-404.webp`, un recorte de la isla (un cuarto de
la imagen) que hace `node scripts/prepara-medios.mjs esquirla`, colocado en su sitio dentro del
marco de la isla con el mismo polígono. En el teléfono de prueba baja 37 KB en vez de 71 y se ve
más nítida (antes se ampliaba 2,4 veces un archivo de 800 px). Hay que rehacer el recorte si
cambia la isla: lleva una ficha con el archivo de origen y su peso, y si no coinciden la página
vuelve a usar la isla entera.
"El día entero" cuelga de las columnas 1, 5 y 10: el nombre de la Tapa cabe en una línea desde
1280 px. La barra del móvil, después de la fiesta, no deja el hueco de la cuenta: la píldora
ocupa la caja entera.
Fotos de los DJs: un único tratamiento (duotono en CSS; recorte en esquirla); en móvil,
miniatura en línea junto al nombre, sin depender del hover (hasta la ronda 7; desde la 8, ficha grande).
**Retratos (ronda 7; en la ronda 8 el tratamiento pasa a frío y la miniatura del teléfono a ficha grande, ver "El line-up es la ficha").** El duotono en navy fundía las fotos con el fondo. Tres cambios:
los medios tonos suben (`brightness(1.3) contrast(1.42)`, brillo antes que contraste: la cara y
la ropa salen del fondo); la capa en `screen` deja de ser `ground` y es un azul de hielo en
sombra, un paso por encima, así la esquirla es una placa que se distingue de la noche también
donde la foto es negra; y cada esquirla lleva un filo de luz (`.filo`: la misma forma, 2 px más
grande, por detrás), `ink` arriba a la derecha, `accent` al doblar y un hilo de `frost` hacia
abajo: el canto del hielo, no un marco. En el teléfono la miniatura del nombre que está puesto
crece 1,42 veces hacia la izquierda, con el golpe seco, y pasa por delante de las vecinas (unos
94 px a 390 de ancho, frente a 66): no se abre un retrato bajo el nombre porque cambiaría el alto
de la lista mientras se hace scroll. Por debajo de 360 px crece 1,2 veces (a 320, con 1,42,
pisaba el final de "Javi Boss" y "Dany BPM"). En la miniatura el filo es de 1 px; los 2 px son
del retrato grande.
**El día entero (2026-12-15, ronda 7).** "Ir a la web de la Tapa" va debajo de "Tapa y quinto por
2 €", en la columna del texto: las dos filas comparten columnas (hora en 1 a 4, texto en 5 a 12).
Antes iba suelto en la columna 10, a unos 270 px de su frase, y la fila de las 19:30 dejaba esa
columna vacía.
**Pie (2026-12-15, ronda 7).** (Sustituido en la ronda 36.) Eran dos enlaces y una línea. Ahora cierra con el lenguaje del
sitio: lo abre una grieta (el corte de las secciones, que cruje al entrar) en vez de un filete;
de ella cuelga la última esquirla de la isla, arriba a la derecha (la misma del 404:
`Esquirla.astro`); y debajo de los enlaces va el día de la fiesta de lado a lado en `accent`,
partido por una grieta como la hora de "El día" (`.rota--pie`), que es lo último que se lee.
Ningún texto nuevo: es el día de la línea de la portada (`hero.when`) sin la hora, "Sáb 9 ene
2027"; con la hora, la línea entera salía dos veces en la página. El pie recorta por los lados
(`overflow-x: clip`): la esquirla, girada, se salía 19 px a 390 de ancho y ensanchaba la página
(el menú y la barra de compra quedaban cortados). En el teléfono el pie deja al final el hueco
de la barra de compra, que ahora vuelve (ver "Cabecera").

### Ronda 8: la portada es un cartel de cine (2026-12-16)
Encargo de Vicente: el line-up pasa a ser lo principal y la portada se rehace como un cartel de
película, con los cuatro DJs principales bien visibles. Dirección elegida: la A de Astra, «La
corona de hielo» (`.shots/codex/cartel/CARTEL.md`). Lo que se decidió al construirla:

**La mesa del cartel (`--k`).** La portada está compuesta sobre una mesa de referencia (390 × 844
en el teléfono, 1440 × 900 en escritorio) y `--k` son los px de pantalla por px de mesa. Todo lo
que va sobre las fotos (los cuatro nombres, la isla, "Primera edición") y los cuerpos de la ficha
se dan en unidades de `k`: el nombre no se despega de su cara a ningún tamaño. En el teléfono
manda el ancho (`100vw / 390`). En escritorio el cartel cabe entero en la pantalla
(`min(100vw / 1440, 100svh / 900)`): en pantallas más apaisadas que 16:10 el cielo se abre a los
lados (el lienzo lleva 120 px de más por lado) y se deshace en la noche antes de su borde; en
pantallas más altas, el aire de sobra se reparte entre rótulo, ficha y créditos. Una pantalla más
alta que ancha que no es un teléfono (una tableta de pie: desde 768 px de ancho y proporción
por debajo de 1:1) lleva la composición vertical, entera en la pantalla y centrada
(`min(100vw / 390, 100svh / 844)`), con el plano de fotos deshecho por los lados y la compra en
la barra fija de abajo, como en el teléfono (la píldora de la cabecera no sale); con la
apaisada, las caras se quedaban en una tira de 240 px y tres de los siete nombres no cabían. Se
probó con una píldora en la portada, bajo los créditos, y se quitó: quedaba en el camino de la
isla, que la tapaba entera entre los 500 y los 700 px de scroll con la de la cabecera apartada. Las consultas son las mismas en la hoja de estilos, en el
`<picture>` y en la precarga (`REPARTO_MEDIA`, en `src/data/hero-img.ts`).

**Qué se ve sin scroll.** A 1440 × 900, 1280 × 720, 1920 × 1080, 768 × 1024 y 390 × 844: todo
(caras, nombres, rótulo, fecha, sitio, «Y con» con los siete y la compra). A 375 × 667 y
320 × 568: las cuatro caras con sus nombres, el rótulo, NAVARES, la fecha y la compra (la barra
fija); el sitio queda a medias tras la barra y «Y con» baja al primer scroll. No se encoge el
cartel para meterlo: los nombres bajarían de 22 px.

**Desde la ronda 37 cada nombre se ve como el logo de su DJ** (el texto sigue en el marcado; ver «Ronda 37 · Los logos del reparto», al final). Lo que sigue sobre la mesa del cartel, los sitios y la entrada vale igual para los logos.

**El reparto es una imagen; los nombres, texto.** `scripts/compone-cartel.mjs` monta el plano de
fotos con las capas de Astra (el cielo generado sin personas y los cuatro recortes reales en
tratamiento frío) siguiendo su receta de posiciones y fundidos. Los retratos solo se escalan y se
colocan: ninguna cara se genera ni se retoca. Dos cambios sobre los pósteres que entregó: la isla
no va impresa (es un elemento aparte: flota en reposo y es la que viaja al deshielo; impresa
dejaba una copia pegada al cielo) y solo se compone la franja de fotos (lo de abajo es noche lisa
y va en CSS), más ancha y al doble de resolución en escritorio (3360 × 940; el póster entregado
era 1440 × 900 a 1×). Una sola imagen por formato, en AVIF (47 kB la del teléfono a 780 px), con
su precarga delante de las tipografías: es el LCP.

**Sin vídeo en la portada.** Los dos bucles existentes enseñan la isla en otra composición (sola,
grande, sin retratos) y el primer fotograma del vídeo era el LCP de 4,3 s de la ronda 7. La vida
de la portada la ponen la nieve (WebGL sin librería, `src/motion/nieve.ts`), la isla, que flota entre los cuatro, y la entrada. Los MP4
siguen en `public/video/` sin usarse; el botón de pausa no se pinta porque no hay nada que parar.
Para recuperar un bucle haría falta un plano nuevo de cielo sin isla (lo describe CARTEL.md).

**Entrada, en el verbo (crujir y soltarse).** En CSS, para que todo se pinte con el primer
fotograma. Las fotos (el LCP), la cabecera y la compra no se mueven.
| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
|---|---|---|---|---|---|
| Rótulo (WINTER · FEST) | protagonista | 180 ms | 140 ms + 1,1 s | las dos palabras dan el golpe seco hacia fuera (8 px; 12 en el teléfono) por la raja que las separa y vuelven despacio | — |
| Raja de luz entre las dos palabras | decoración | 180 ms | 140 ms + 1,1 s | se enciende con el golpe y se apaga | con el rótulo |
| Cuatro nombres | apoyo | 320 ms (+0, 60, 105, 135) | 700 ms | suben 0,45 em y aparecen | salen con el impacto del golpe; ola que se acorta |
| Isla | apoyo | 320 ms | 1,2 s | crece de 0,84 a 1 y baja a su sitio; luego flota | con el impacto |
| Edición, NAVARES, ficha, créditos | decoración | 400 ms | 600 ms | solo aparecen, a la vez | juntos |
| Fotos, cabecera, compra | quietos | — | — | — | — |
Con movimiento reducido o sin JS no hay entrada: el cartel está entero. Quien llega desde la 404
(`html.de-paso`) tampoco la ve otra vez.

**El relevo: la isla del cartel es la que se rompe.** Sustituye al de la ronda 7 (fundido de un
póster fijo con la isla del vídeo debajo). El cartel sube con la página como una hoja. La isla no:
`src/motion/deshielo.ts` pone la isla del escenario encima de la de la portada (mismo dibujo, en
su sitio, a su tamaño y con su mismo vaivén; la pequeña deja de pintarse en ese fotograma, cuando
la grande está decodificada y la entrada ha terminado) y desde ahí la lleva al centro del
escenario creciendo (`power2.inOut` sobre toda la salida de la portada: sale despacio y llega
parada). Viene hacia delante. El rótulo, que está pegado a ella desde el reposo y es letra
grande, pasa por detrás y se apaga mientras lo cruza (del 3 % al 20 % de la salida): ese cruce
se ve, como profundidad. La ficha y los créditos, que son letra pequeña, van por distancia y no
por tiempo: cada bloque empieza a apagarse cuando el borde de abajo de la isla está a un 11 % de
pantalla y ha desaparecido 10 px antes de que lo toque, así que no queda una línea a medio
tapar. En escritorio la compra de la portada está a la derecha, fuera del camino de la isla, y
no se apaga; en el teléfono y la tableta de pie es la barra fija.
Si alguien baja antes de que la isla del escenario esté (aún se descarga, o la entrada no ha
terminado), la pequeña hace el mismo viaje, y el relevo llega en el mismo sitio y al mismo
tamaño (medido a media entrada en escritorio: 0,1 px de diferencia). Antes de que arranque el
script la isla sube con el cartel, como cualquier imagen; al arrancar se coloca. Al llegar al centro cruje, como antes. No hay caja medida a mano:
el origen es la caja de maquetación de la isla de la portada, y la misma caja es el destino del
trozo que cruza al volver de la 404 (`islaEnPortada()`), que ahora aterriza sobre la isla de
verdad: mientras cruza, la de la portada no se pinta.
| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
|---|---|---|---|---|---|
| Isla | protagonista | scroll 0 | toda la salida de la portada | se queda en la pantalla, viaja al centro y crece | — |
| Cartel (fotos y nombres) | quieto | — | — | sube con la página, sin efecto | lo lleva el scroll |
| Rótulo | apoyo | 3 % | 17 % | se apaga | mientras la isla lo cruza |
| Ficha | apoyo | isla a 11 % de pantalla | hasta 10 px antes del contacto | se apaga | la marca la isla, no el reloj |
| Créditos («Y con») | apoyo | isla a 11 % de pantalla | hasta 10 px antes del contacto | se apagan | después de la ficha |
| Compra de la portada (escritorio) | quieta | — | — | — | nunca se apaga |
| Esquirlas, luz, frase | — | al llegar | — | lo de siempre | en secuencia: primero llega, luego cruje |

**El line-up es la ficha.** La portada presenta a los cuatro por la cara, con su nombre. La
sección ya no puede ser otra lista de nombres con foto pequeña: enseña el plano abierto de prensa
de cada uno (la chaqueta de Javi Boss, los brazos de Dany BPM, las manos de Di Carlo, las gafas y
el tatuaje de Rosee M), grande. En el teléfono cada DJ es una ficha: el retrato al 80 % del ancho
y el nombre montado sobre su borde, alternando de lado. En escritorio el retrato ocupa la mitad
izquierda, fijo, y cambia con el scroll, el puntero o el teclado (los mismos botones de antes);
a la derecha, los once nombres en una columna: los cuatro y, debajo, «Y con» y los siete. Las
fotos llevan el tratamiento frío del cartel (un tercio de su color bajo azul noche y plata;
antes, duotono entero) y siguen recortadas en esquirla con su filo.

### Prueba de genericidad
Un modelo genérico haría: degradado azul con copos, portada centrada, tarjetas iguales por DJ y una
cuenta atrás en cajas. Cambiado: portada con tipografía colgada a la izquierda y la isla real del
cartel; el line-up es una lista tipográfica, no tarjetas; la cuenta atrás vive en una línea de la
portada y en la barra móvil, sin cajas; el único efecto es la isla que se parte, sacada del cartel.

## Medios que pide este concepto
- Para las esquirlas hace falta la **isla del cartel recortada sobre fondo transparente** en alta
  resolución (añadida al bloque "Generado" del brief). Mientras no exista, se usa el recorte del
  cartel sobre `ground`.
- El bucle de la portada y su imagen fija, los fondos de hielo y la imagen para redes, como ya
  pedía el brief.

## Ronda 9 · La recompensa del deshielo (gpt-6.3-astra, 2026-12-16)

1. Narrativa: la portada presenta el reparto, la rotura revela «11 DJs / para romper el hielo / sáb 9 ene · 19:30» y el line-up desarrolla el cartel. La cifra se calcula a partir del reparto real.
2. Coreografía, gobernada por `deshielo.open` y reversible: la cifra entre el 42 % y el 69 % de apertura, el lema entre el 56 % y el 82 %, la fecha entre el 68 % y el 94 %. Sin otro ScrollTrigger. **Sustituido en la vuelta de la pasada 7 (abajo): la frase ya no va atada al scroll fotograma a fotograma, entra por umbral y por tiempo.**
3. Compra: la regla «nunca falta una compra entera» se comprueba también durante las transiciones. La compra fija se repone al instante; en escritorio sale en 0,25 s.
4. Movimiento ambiental: la nieve y la flotación comparten un control de pausa (WCAG 2.2.2) en la cabecera, con `aria-pressed`. El estado se conserva entre páginas y el control desaparece con movimiento reducido. La portada no tiene vídeo.
5. Cuenta atrás: cuenta días de calendario en Madrid y muestra «Hoy a las 19:30» o «Mañana a las 19:30». Tras el inicio queda vacía. Hay texto estático de respaldo y la refresca `gsap.delayedCall`.
6. Resiliencia: la entrada CSS de la portada se completa sola y el motor activa lo que depende de JS. El escenario reserva su sitio desde el primer pintado (CLS 0,001).
7. Imagen para redes: `public/og-winter-2027.jpg` (1200×630), con el reparto real, la isla y el rótulo. Se regenera con `node scripts/compone-redes.mjs`.
8. Presupuesto: solo se animan transform, opacity y clip-path. En móvil, la nieve baja a unos 30 fps pasado el escenario.

## Ronda 9 · vuelta de la pasada 7 (2026-12-16)

Arreglos sobre el build `ff112a4`, a partir de dos críticas a ciegas (7,0 y 7,8). Evidencia en
`.shots/pasada9-vuelta/` (`antes/` y `despues/` con las mismas capturas).

### Anton con tildes: la regla de interlineado
Medido en navegador (em): altura de mayúscula 0,859; una mayúscula con tilde (É, Á) sube hasta
1,109 y la Ñ hasta 1,078; la coma baja 0,125. Con interlineado 0,92, la tilde de una segunda línea
se mete 0,19 em en la línea de arriba (era «PRIMEBO»).
- Un titular en Anton de más de una línea que pueda llevar tilde en la segunda usa
  `.display--tildes` (interlineado 1,2: quedan 0,10 em entre la tilde y la línea de arriba). Lo
  lleva «Primero la Tapa, después la Carpa». El titular del 404 lo aplica solo por debajo de
  360 px, donde parte en tres líneas y «PÁGINA» cae en la segunda.
- Las cifras (14:00, 19:30) llevan tracking +0,02 em (era −0,04 em: los ceros se fundían y los dos
  puntos tocaban las cifras).
- La grieta de la hora parte el último cero y no el 3. La de «11 DJs» va en diagonal: nace en
  el hueco entre «11» y «DJs» y sube hacia la derecha cruzando las tres letras a media altura;
  «11» queda entero. Se probaron tres rajas de arriba abajo dentro de una letra y las tres
  cambiaban la palabra (por la S, «DJ$»; por la D, «I)»).
- «Copas a» se separa del «4 €» gigante con un hueco calculado sobre el cuerpo de la cifra
  (`.barra__titulo`, `row-gap`).
- Comprobación: `tinta` (script de la sesión; mide la tinta real de cada glifo entre líneas,
  entre cifras vecinas y contra el resto de textos) en inicio y 404, de 320 a 1440 px.

### El tramo fijo de «11 DJs»: cada fase cambia algo
El pin se acorta: 1,15 pantallas en escritorio (era 1,45) y 0,85 en el teléfono (era 1,0). Una
sola variable (`deshielo.open`, del progreso del pin) sigue moviéndolo todo.

| Elemento | Papel | Empieza (progreso del pin) | Dura | Movimiento | Relación |
|---|---|---|---|---|---|
| Isla → 7 esquirlas | Protagonista | 0,08 (0,06 móvil) | golpe de 0,14 s y, después, con el scroll hasta 0,60 (0,58) | crujido y apertura en capas | — |
| Luz de las grietas | Decoración | con el crujido | hasta el 14 % de apertura | solo opacidad | junto al crujido |
| Cifra «11 DJs» | Apoyo | al 50 % de apertura (o cuando ninguna esquirla pisa su zona) | 0,5 s | sube 24 px y aparece, por tiempo | solapa con las esquirlas, que siguen abriéndose |
| Lema | Apoyo | al 62 % de apertura, nunca a menos de un 7 % de la cifra | 0,5 s | igual, menos recorrido visual por tamaño | solapa con la cifra |
| Fecha | Apoyo | al 72 % | 0,5 s | igual | solapa con el lema |
| Esquirlas de abajo | Apoyo | al terminar de abrirse | 0,26 del pin | caen y salen del encuadre (`power1.in`) | secuencia: dejan el sitio al line-up |
| Raja de la cifra | Acento | 0,64 (0,60 móvil) | golpe de 0,14 s; luego con el scroll hasta soltar el pin | el trozo de abajo de «DJs» se separa y gira (`--suelta`) | cae con la salida de las esquirlas de abajo |
| Line-up | Apoyo | asoma hacia 0,80 (1440 × 900) y 0,65 (390 × 844) | — | sube con la página | secuencia tras la caída |
| Esquirlas de arriba | Estático relativo | — | — | se quedan enmarcando la frase y derivan un 14 % más | — |

- La frase ya no se funde con el scroll: quien se para a mitad no encuentra una fecha al 30 %.
  Al volver atrás por debajo del umbral (con 5 % de histéresis) se va en 0,2 s.
- **Zona segura.** `despeja()` calcula con las medidas de maquetación el polígono de cada
  esquirla a cada apertura y alarga su recorrido lo necesario para que ninguna entre en la caja
  de la cifra, el lema o la fecha más 16 px (más lo que deriva en reposo y, con ratón, lo que la
  mueve el puntero). El umbral de cada parte se retrasa si su zona aún no está libre.
  Comprobado en píxeles: 0 px de esquirla dentro de la zona en 320 × 568, 360 × 640, 390 × 844,
  430 × 932, 768 × 1024, 1280 × 720 y 1440 × 900.
- Con movimiento reducido no cambia nada: isla quieta y la frase entera.

### Relevo de la isla: los nombres se van con sus retratos
Las fotos del cartel, sus cuatro nombres y «Primera edición» se apagan juntos mientras suben,
entre el 14 % y el 55 % del alto del cartel (`R_CARTEL`, por distancia de scroll). Cuando la
cabecera corta las caras ya no queda ni foto ni nombre. La isla viaja con `power2.out` (crece
desde el primer píxel; con `inOut`, a un tercio del camino seguía pequeña sobre un campo vacío).

### Cambio de página 404 ↔ inicio
| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
|---|---|---|---|---|---|
| Placas (copia de la página) | Soporte | 0 | 0,14 s | crujido: se separan 5 px y se enciende la grieta | — |
| (llega el DOM nuevo; el scroll vuelve aquí) | | ~0,18 s | | | |
| Lo que llevan las placas (fotos, titular, texto) | Decoración | 0 de la entrada | 0,16 s | se apaga: placas de noche lisa | junto a la salida de la isla |
| Trozo de isla | Protagonista | 0 | 0,40 s | cruza a su sitio en la otra página (`power2.inOut`); encoge hasta un 30 % a mitad de camino | sobre las placas cerradas |
| Placas | Apoyo | 0,38 s | 0,40 s (la de abajo, 50 ms después) | se sueltan y descubren la página nueva | secuencia: la isla ya está puesta |
| Luz de la grieta | Decoración | 0,40 s | 0,30 s | se apaga | con las placas |
| Isla de la portada | — | 0,40 s | 0,20 s | el trozo se funde sobre ella | relevo en el mismo sitio |

- Parte visible: unos 0,7 s desde que llega el DOM nuevo (medido: el telón desaparece 0,95 a
  0,99 s después del clic, con la salida incluida). Antes, 1,5 a 2,2 s, y el scroll seguía parado todo ese tiempo.
- El scroll vuelve en cuanto llega el DOM nuevo (medido: 0,17 a 0,22 s después del clic):
  `enter()` arranca Lenis antes de la transición de entrada, no después.
- **Interrupción.** Si quien mira mueve la página durante la entrada, el trozo que cruza se
  apaga en 0,12 s, la isla de la página aparece en su sitio y las placas terminan al triple de
  velocidad.
- **Si la página no llega:** a los 1,9 s se recoge el telón y a los 2,0 s vuelve el scroll (antes
  6 y 6,5 s). Si llega después, entra sin transición, como una navegación normal.
- **Compra durante el cambio.** Con las placas cerradas sobre la portada, la píldora de la
  cabecera se queda puesta y usable (`placas-cerradas`) hasta que la placa de abajo ha
  descubierto la del cartel; en el teléfono la barra fija pasa por encima de las placas
  (`entrando`). La página nueva nace con las dos marcas puestas. Medido fotograma a fotograma
  (`.shots/pasada9-vuelta/paso-scroll.txt`): en escritorio, del 404 a la portada, la píldora de
  la cabecera está entera todo el cambio, y durante unos 60 ms conviven ella, que se va, y la
  del cartel, recién descubierta; de la portada al 404 quedan unos 50 ms sin píldora entre que
  se apaga la copia de la portada y llega la cabecera del 404. En los dos sentidos hay unos
  100 ms en los que el navegador cambia el DOM: el botón sigue pintado, pero un clic no lo
  alcanza. El 404 en el teléfono no tiene píldora de compra (lleva un enlace de texto): ahí la
  barra aparece al llegar la portada.
- No se mueven: la cabecera, la nieve y la página nueva (no repite su entrada).

### Píldoras de compra: la grieta
La acción principal responde en el verbo, no solo con el relleno: al señalar, enfocar o pulsar,
una cuña de noche con dos quiebros (el dibujo de las grietas de los cortes) baja por el extremo
derecho de la píldora en el golpe seco de 0,14 s (`.pill::after`, `clip-path`) y corta la punta
como una esquirla; al soltar se recoge en 0,4 s. Va pasada la última letra: no toca el texto. Vale
para la píldora de la portada, la de la cabecera, la gigante de Entradas (más a la derecha y más
de pie, `--raja-x` y `--raja-d`: su etiqueta llega casi al borde), la de la barra fija
(`:active` y `.is-pulsada`, que aguanta el toque corto) y «Volver al inicio» en el 404. Con
movimiento reducido la grieta aparece sin transición.

### 320 px, alturas bajas y tableta
- **Cabecera a menos de 365 px:** la marca sigue en una línea («WINTER FEST NAVARES»), con el
  cuerpo un punto menor y el menú más junto; el botón de pausa mide 36 × 44.
- **Barra fija a menos de 360 px:** «Mañana 19:30» / «Hoy 19:30» (el «a las» va en un span que se
  esconde); la etiqueta nunca parte línea.
- **Teléfono bajo** (`max-width: 767px` y más ancho que la mitad de su alto): el montaje de
  retratos tiene escala propia (`--kc`, entre 0,85 y 1 veces la del teléfono) y los espacios del
  bloque de texto se cierran. La fecha y las tres líneas del lugar quedan por encima del velo
  de la barra (medido: 5 a 9 px de margen en 320 × 568, 360 × 640, 375 × 667 y 390 × 664), y
  «Y con» empieza ya detrás de la barra: no queda una etiqueta a medio apagar.
- **Tableta de pie:** el montaje ocupa el 80 % del ancho (79 % a 768 × 1024); el texto va a la
  escala de la pantalla, con el lugar en una línea y los siete nombres en dos filas (4 + 3).

### Técnico
- El `<h1>` contiene solo el nombre accesible («Navares Winter Fest», una vez) y el rótulo
  vectorial con `aria-hidden`. «NAVARES», que es adorno del rótulo, sale del titular.
- Los retratos del line-up se codifican a calidad 62 (van bajo el duotono): las imágenes de la
  portada bajan de 1436 a 1243 KB y la página de 1629 a 1439 KB (`audit.txt`).
- Contrastes que axe deja «para revisar» (texto sobre foto o degradado): medidos a mano contra el
  fondo real, tabla en `.shots/pasada9-vuelta/contraste.txt`. De ahí salen dos cambios:
  «Primera edición» sube a 11 px como mínimo y lleva un halo de noche pegado a la letra (sobre el
  cielo del montaje, el píxel más claro tras el texto daba 2,1:1); y en el teléfono el pie de cada
  retrato del line-up se deshace en su placa de hielo en sombra, porque el nombre monta encima
  y caía sobre ropa clara (1,2:1 sobre la chaqueta blanca). «Y con» (12,7:1), los
  nombres atenuados (`muted` sobre `ground`, 8,2:1) y el pie gris (8,2:1) pasan AA sin cambios.
  Resultado: 59 textos medidos, ninguno por debajo de AA en el percentil 5 de sus píxeles; en
  tres (los dos «Primera edición» y un enlace del 404 con una mota de nieve detrás) algún píxel
  suelto queda por debajo.

## Ronda 10 · El cartel suelta la isla (gpt-6.3-astra, 2026-12-17)

Mientras se apagan el título y los nombres más próximos, la isla acompaña al papel durante el primer 6,5 % del recorrido. Después se suelta y crece. Su borde inferior gobierna la salida de la ficha y de toda la franja de créditos, incluida la línea. En ese umbral la compra pasa a la cabecera en un solo cambio de estado, reversible. Al entrar en Entradas manda la geometría de la píldora completa. La 404 comparte la compra fija. Cabecera y barra móvil quedan fuera de las placas.

El pin recorre 95 svh en escritorio y 85 svh en móvil. El mismo driver de deshielo mide el hueco entre las siete esquirlas. Primero aparece «11 DJs», después el lema y después la fecha. La placa inferior se desplaza 1 px a la derecha y 2 px hacia abajo. Al 90 % la palabra ya se lee entera. Con movimiento reducido se compone en una sola pieza desde el principio. En escritorio, el rótulo del line-up comparte fila con el primer retrato. En El día, el título y las dos horas forman una sola composición a partir de 1100 px.

En el viaje entre la 404 y la portada se cruzan dos versiones del dibujo, el recorte de la esquirla y la isla con su transparencia original. El golpe inicial de las placas es vertical. Los controles conservan su posición durante el cambio. La pausa responde inclinando el símbolo interior. El cartel usa los cuatro recortes v2 y prolonga el cielo lateral para cubrir también las pantallas bajas.

### Coreografía del cartel y el pin

En la tabla, q es la fracción recorrida de la portada y p la del pin. Las parejas de valores indican escritorio y móvil. La columna de duración distingue desplazamiento de tiempo real. Los umbrales de lectura dependen también del espacio disponible.

| Elemento | Papel | Empieza | Dura | Movimiento | Relación | Qué no se mueve |
| --- | --- | --- | --- | --- | --- | --- |
| Título y pareja cercana | Despejar el centro | q = 0 | 6,5 % de portada | Opacidad de 1 a 0 | Acompañan la isla antes de crecer | Posición dentro del cartel |
| Retratos, edición y nombres exteriores | Despedir el cartel | 10 % del alto del cartel | 43 % de ese alto | Opacidad de 1 a 0 | Salen con el papel | Recorte relativo de cada cara |
| Isla | Conducir al escenario | q = 0,065 | Hasta q = 1 | Traslación y escala con power2.out | Parte de la posición del recorte de portada | Centro final del escenario |
| Ficha y créditos | Evitar solapes | Cuando el borde inferior se acerca a cada bloque | 11 % del alto de pantalla | Opacidad hasta 0 con 10 px de margen | La línea sale con los créditos | Distancias internas |
| Compra | Mantener una acción entera | Cuando empiezan a salir los créditos o al límite de visibilidad | Un cambio de estado | Alternancia sin interpolación | En Entradas manda la caja completa | Posición de la cabecera y la barra |
| Siete esquirlas | Abrir la isla | p = 8 % / 6 % | Golpe de 140 ms, apertura hasta 52 % / 53 % | Traslación, escala y giro | La luz se apaga al despejar el centro | Centro de la frase |
| Cifra, lema y hora | Revelar tres líneas | Apertura de 62 %, 78 % y 90 %, tras despejar cada zona | 500 ms por línea, vuelta en 200 ms | Suben 24 px y aparecen | Mismo progreso que las esquirlas | Eje de lectura |
| Raja de DJs | Acento corto | p = 54 % / 52 % | Golpe de 140 ms, cerrada en p = 90 % | Traslación de 1 × 2 px sin giro | Se cierra antes de salir | El 11 y la parte alta |
| Esquirlas inferiores | Abrir paso al reparto | 24 / 22 puntos de pin antes de que asome el line-up | Hasta esa entrada | Caída acelerada | El borde del line-up fija el final | Frase y eje del retrato |

### Coreografía del cambio de página y la pausa

Los tiempos de entrada se cuentan desde el intercambio de documento. La salida con copia dura 180 ms. Si se navega desde media página, las placas lisas cierran primero en 320 ms y después crujen.

| Elemento | Papel | Empieza | Dura | Movimiento | Relación | Qué no se mueve |
| --- | --- | --- | --- | --- | --- | --- |
| Placas | Crujir | Salida 0 | 140 ms | ±5 px en vertical | Luz de la grieta al mismo tiempo | Laterales, cabecera y compra |
| Texto saliente | Dejar sitio | Entrada 0 | 160 ms | Opacidad a 0 | Solapa el inicio del viaje | Contenido nuevo |
| Esquirla e isla | Conectar las dos páginas | Entrada 0 | 400 ms | Viaje, giro, reducción del tamaño en un 30 % y fundido de siluetas | Lee el destino en movimiento | Contorno alfa de cada imagen |
| Placas y luz | Soltar la vista nueva | 380, 430 y 400 ms | 400, 350 y 300 ms | Separación, giro y extinción de luz | Ambas placas terminan a los 780 ms | Navegación y compra |
| Isla de tránsito | Entregar al cartel | 560 ms | 200 ms | Opacidad a 0 | La isla real está debajo. Al interrumpir, fundido de 120 ms y placas a velocidad triple | Isla de destino en su propio recorrido |
| Pausa | Mostrar respuesta | Puntero, foco visible o pulsación | 140 ms de entrada y 360 ms de vuelta del icono | Giro de 24° y escala 1,16. Pulsación a 0,9 | Sigue el estado accesible | Caja interactiva en el flujo |

El ticker de GSAP gobierna el movimiento programático. Sin escucha de scroll ni rAF nuevos en producción. Con reducción de movimiento se omiten viaje, pin animado y pausa ambiental. Toda la información permanece legible.


## Ronda 11 · Una compra a la vista, el cartel en un tramo (2026-12-18)

Ocho arreglos de la pasada 9. Las pruebas están en `.shots/pasada11-vuelta/` (lo de antes, en `antes/`).

### La compra: una a la vista

- **La gigante de Entradas manda en cuanto asoma.** Desde su primer píxel por encima del borde de abajo (en el teléfono, por encima de la barra fija) hasta que el último pasa bajo la banda de la cabecera: la cabecera no lleva compra y la barra del teléfono se aparta (`en-entradas`). Antes la cabecera solo se iba con la gigante entera y se veían las dos.
- **El pie de la portada mide casi una pantalla en escritorio** (`.pie--inicio`, `min-height: calc(100svh - 120px)`). Con el scroll al tope, la gigante ya ha pasado entera bajo la cabecera y la compra está en la cabecera. Antes la última pantalla enseñaba la gigante cortada por la banda y ninguna compra entera. El aire va entre la grieta y los enlaces.
- **Al terminar un cambio de página** la cabecera queda en el estado de su scroll: `sync` vuelve a mirar los triggers tras el refresh.
- **Lo que queda:** mientras la gigante entra o sale por la banda (unos 220 px de scroll a cada lado) se ve un trozo de ella y ninguna otra compra. Es el precio de «nunca dos a la vista». La alternativa, un umbral único del 50 % visible, deja la cabecera con la compra mientras la gigante enseña menos de media altura.

### La cuenta va con la compra

En escritorio la cuenta atrás deja de flotar encima del botón. La caja de compra de la portada (`.hero__taquilla`) es una píldora con filo de hielo: «Faltan / 23 días» a 16 px en dos líneas cortas a la izquierda, el botón a la derecha, como la barra del teléfono. Cuando la compra pasa a la cabecera se va la caja entera, sin dejar un marco vacío. Los siete créditos parten en dos líneas repartidas (`text-wrap: balance`) cuando no caben en una; nunca queda un nombre solo. El cartel sigue midiendo una pantalla: los 10 px de la caja salen del margen de abajo.

### La grieta del 404

La última O de «DERRETIDO» va partida con la misma grieta de «EN|E», «19:3|0» y «4 €»: la mitad izquierda es el texto real, la otra es su copia desplazada 0,016 × 0,012 em y girada 0,5°. Los quiebros van por el 92 % al 96 % del ancho de la palabra, dentro de la O, medidos de 320 a 1440 px. El golpe llega a 0,62 s, cuando las líneas del titular han hecho casi todo su camino. El partido en líneas (`src/engine/reveal.ts`) rehace el titular al cargar la fuente: la clase `is-rota` va entonces en el titular, que no se rehace, y el CSS la lee como `.is-rota .rota`. Con movimiento reducido la O ya está partida.

### Enlaces del pie y El día con foco

Los enlaces del pie, «El día» y «Volver arriba» ya tenían la línea quebrada al pasar el puntero y con foco. Con foco visible ahora también cambian al color de acento, como la marca.

### Contraste del nombre activo

El 2,94:1 del nombre activo del line-up lo daba la grieta de su propia fila: se dibuja centrada en el borde de abajo y, al encenderse, entraba 2 px en la caja del nombre. El padding de abajo de cada fila es ahora al menos media grieta más 3 px. Sin la grieta el mismo nombre da 17,3:1.

### Coreografía de la entrada de la portada

Los tiempos van desde el primer pintado. Todo termina a 1,22 s (antes, 1,5 s).

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Rótulo WINTER FEST | Lead | 120 ms | 1,1 s | Golpe seco de las dos palabras por la raja (120 ms) y suelta lenta | — |
| Raja del rótulo | Decoración | 120 ms | 1,1 s | Se enciende y se apaga | Junto con el rótulo |
| Cuatro nombres | Support | 240 ms + 0 / 50 / 85 / 110 ms | 600 ms | Suben 0,45 em y aparecen | Con el impacto del rótulo; huecos que encogen |
| Isla | Support | 240 ms | 950 ms | Crece hasta su tamaño y se queda flotando | Junto con el primer nombre |
| «Primera edición» y NAVARES | Decoración | 240 ms | 450 ms | Solo opacidad | Junto con los nombres |

**Qué no se mueve.** Las fotos (son el LCP). La ficha con fecha y lugar y los créditos: son la información, están desde el primer pintado (antes aparecían a 0,4 s). La compra y la cuenta: se pueden pulsar desde el principio. La cabecera.

### Coreografía del relevo del cartel

`y` es el scroll en px. A 1440 × 900 el tramo de la letra dura 42 px (de 16 a 58).

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Toda la letra del cartel: rótulo, cuatro nombres, edición, ficha, créditos y caja de compra | Despejar | y = 16 (el píxel en que la cabecera se hace barra) | Hasta 6,5 % del alto de la portada | Opacidad de 1 a 0, curva suave | Un solo tramo: ningún fotograma tiene un nombre sin rótulo |
| Compra | Mantener una entera | y = 17 | Un cambio de estado | La cabecera la recibe, la caja de la portada se esconde | Pasa justo cuando la letra empieza a apagarse |
| Fotos | Despedir el cartel | y = 16 | Hasta 53 % del alto del cartel | Opacidad de 1 a 0 | Más largas que la letra: son la imagen grande |
| Isla | Lead | y = 0, se suelta a 6,5 % | Hasta el escenario | Sube con el papel, luego crece al centro | La letra se ha ido cuando la isla empieza a crecer |

**Qué no se mueve.** La posición de cada letra (solo se apaga). La cabecera, salvo la píldora. En el teléfono la barra fija, que no cambia.

### Feel check

- **Entrada:** en una grabación, mira de 0,1 a 0,5 s. El golpe del rótulo y la suelta de los nombres tienen que leerse como un solo gesto, no como dos.
- **Relevo:** baja la rueda despacio de y = 10 a y = 120. La letra entera tiene que irse a la vez y dejar las caras y la isla. Mira si el fotograma de y = 60 (caras, isla y la mitad de abajo vacía) se lee como el cartel sin letra o como un hueco.
- **Compra:** baja de 4000 a 4400 a 1440. Comprueba que el trozo de gigante que asoma se lee como el botón llegando, aunque la cabecera ya no tenga compra.
- **404:** mira de 0,5 a 1 s tras la carga. El golpe de la O tiene que caer cuando el titular ya está quieto, no a la vez que sube.

### Técnico

Un reloj (el ticker de GSAP) y un driver (deshielo) para el relevo. Solo se animan `transform`, `opacity` y `clip-path`. Con movimiento reducido todo está a la vista y las grietas ya están rotas. `ARRIBA` (16 px) vive en `src/motion/deshielo.ts` y lo comparte la cabecera.

### Medido (después)

- Entrada sin nieve: la última animación de la portada acaba 1,20 s después del primer pintado (antes, 1,50 s). Con nieve y flotación paradas, `settledMs` baja a 3,5 s y el resto es la ventana de shoot.mjs (tres capturas quietas cada 400 ms). Con nieve o con flotación, la portada nunca está quieta. Es una decisión: el concepto respira en reposo. El 6,3 s de shoot sale de ahí, no de la entrada.
- Compra: cero fotogramas con dos compras a la vista a 1440, 1280 y 390, y cero con dos enteras. Quedan 17 pasos a 1440 y 17 a 1280 con solo un trozo de la gigante, de 7 a 215 px, al entrar y al salir por la banda. Con el scroll al tope, la compra está en la cabecera.
- Relevo: ningún fotograma con medio cartel, de 1440 a 375.
- Contraste del nombre activo: 17,30:1 en el peor píxel (antes, 2,94).

## Ronda 12 · La isla al centro, el pie a su medida (2026-12-18)

Ocho arreglos de la pasada 10. Las pruebas están en `.shots/pasada12-vuelta/`, y lo de antes (el commit 1053089) en `antes/`.

### El relevo: la isla baja al centro enseguida

La isla ya no sube con el papel hasta el 6,5 % de la portada para luego viajar durante toda la portada. Se suelta en y = 16, a la vez que empieza a apagarse la letra. Llega a la altura del centro de la pantalla cuando la letra ya se ha ido (y = 58 a 1440 × 900) y crece hasta su tamaño del escenario en un tercio de pantalla más (tres cuartos de eso en el teléfono). Entonces empieza el tramo fijo. El relevo dura ahora 358 px a 1440 × 900 (antes, la portada entera: 900). Ningún fotograma deja la isla arriba y pequeña con media pantalla vacía debajo. El escenario mide lo mismo de tramo fijo; lo que se acorta es la entrada (`--relevo-alto`).

### La compra: la regla del 50 %

La gigante de Entradas manda mientras se ve al menos la mitad de su alto: desde que su centro sube por encima del borde de abajo (en el teléfono, de la barra fija) hasta que pasa bajo la banda de la cabecera. El umbral es el mismo al entrar y al salir. Con menos de media gigante a la vista, la compra entera es la de la cabecera (o la de la barra). Siempre manda una, nunca dos, y si se ven dos, una es como mucho media gigante. El precio es este: mientras la gigante entra o sale con el 50–99 % a la vista, la que manda no está entera. Son 10 pasos de 25 px a 1440 y 9 a 1280, unos 125 px de scroll a cada lado. Con un umbral único eso no se puede quitar. Para que siempre hubiera una compra entera, la cabecera tendría que llevarla hasta que la gigante estuviera entera (umbral del 100 %), y entonces se verían dos compras con la gigante hasta al 99 %.

### El pie, a la medida de lo que lleva

Fuera el `min-height` de casi una pantalla. El pie mide lo que su contenido, y la esquirla queda a la altura de la fila de enlaces. Solo hay un caso en el que crece: con el scroll al tope, la gigante no puede quedarse con media píldora o más a la vista, cortada por la cabecera. `src/motion/ui.ts` mide en cada refresh lo justo para que se vea menos de la mitad (`--pie-extra`) y lo pone como margen encima del pie, entre Entradas y la grieta, nunca bajo la última línea. Vale 0 a 1440 × 900, 1280 × 720, 1366 × 768 y 1024 × 768, 8 px a 1920 × 1080 y 128 px a 1920 × 1200.

### Portada de 1024 a 1280

- En pantallas más altas que 1440 × 900 el ancho mandaba y sobraba alto, que se repartía en huecos (90 px muertos entre NAVARES y la fecha a 1024). Ahora ese alto lo toma el cartel, que crece (`--kc`) hasta llenar la pantalla sin que Rosee M se salga por la derecha. El resto del bloque mantiene su escala.
- Hasta una proporción de 3:2 (1024 × 768, 1180 × 820, 1152 × 864), «Y con» y los siete nombres van en su propia fila, a todo el ancho y en una línea. Debajo, al centro, va la caja de la cuenta y la compra. A 1280 × 720 y 1366 × 768 la fila de créditos ocupa el 87,5 % del ancho de la pantalla, así que «Y con» cabe en una línea al lado de la compra.

### Copas a 4 €

El precio también mira el alto: `min(42vw, 62svh)`. La sección entera (rótulo, cifra y frase) cabe bajo la cabecera a 1280 × 720 (574 px de 645). Antes medía 652 px y nunca salía entera.

### La nieve, después del primer pintado

La nieve espera al evento `load` y a la entrada `first-contentful-paint`. Después espera 0,4 s más en el reloj de GSAP (`gsap.delayedCall`) y el primer hueco libre del hilo, y solo entonces se baja su script y se compila el shader. No hay rAF propio. Medido en la ronda 12, el FCP de 1,9 s de la pasada 10 no venía de la nieve. La primera página de este sitio en un Chrome recién abierto pinta tarde: de 1,3 s a 1,7 s. Pasa con nieve y sin ella (módulo bloqueado), sin JS, sin imágenes y sin fuentes, y en la build de antes igual. Abrir antes una página de prueba (`data:`) no lo quita. Desde la segunda página del sitio, el FCP es de unos 0,35 s con nieve y sin ella. La medida de la pasada 10 era esa primera página. Las fotos de la portada ya eran AVIF (`<source type="image/avif">`, el WebP queda de respaldo en el `<img>`).

### Grietas

- **La fecha del pie** se parte por el 0 de 2027 (del 79 % al 83 % del ancho, con la inclinación de la cursiva), no por la N de ENE. Un cero partido se sigue leyendo como cero. A 390 ya no se lee «EN/E».
- **El titular del 404** salía con suavizado de subpíxel en Chrome de Windows: un filo naranja de 1 px a la derecha de cada letra. Ahora tiene su propia capa (`will-change: transform`) y se pinta en escala de grises. Los píxeles naranjas que quedan en su caja son todos de la flor de la esquirla.

### Coreografía del relevo del cartel (ronda 12)

`y` es el scroll en px, a 1440 × 900. En el teléfono (390 × 844) el tramo de la letra va de 16 a 55 y la isla crece hasta y = 266.

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Toda la letra del cartel: rótulo, cuatro nombres, edición, ficha, créditos y caja de compra | Despejar | y = 16 | 42 px (hasta y = 58) | Opacidad de 1 a 0, curva suave | Un solo tramo, como en la ronda 11 |
| Compra | Mantener una entera | y = 17 | Un cambio de estado | La cabecera la recibe y la caja de la portada se esconde | Justo cuando la letra empieza a apagarse |
| Isla: altura | Lead | y = 16 | 42 px (hasta y = 58) | Baja del sitio del cartel al centro de la pantalla, `power2.out` | Junto con la letra: cuando la letra se ha ido, la isla ya está en el centro |
| Isla: tamaño | Lead | y = 16 | 342 px (hasta y = 358) | Crece de 235 a 975 px de ancho, `power2.out` (a y = 60 ya mide 485) | Mismo gesto y misma curva que la altura, más largo: lo grande se mueve más despacio |
| Fotos | Despedir el cartel | y = 16 | Hasta el 53 % del alto del cartel (y ≈ 240) | Opacidad de 1 a 0 | Se apagan detrás de la isla, que ya está en el centro |
| Escenario fijo | Static | y = 358 | — | Empieza el pin | Llega cuando la isla ya tiene su tamaño |

**Qué no se mueve.** La posición de cada letra: solo se apaga. La cabecera, salvo la píldora. En el teléfono, la barra fija. Las fotos no suben más que el papel: no se mueven aparte, solo se apagan. El vaivén de la isla sigue en el mismo reloj y no se añade ningún otro movimiento en reposo.

### Coreografía de la compra al final de la página

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Gigante de Entradas | Lead | Su centro cruza el borde de abajo | Hasta que su centro cruza la banda | Sube con la página | Manda en ese tramo |
| Píldora de la cabecera | Support | Cuando la gigante pierde la mitad | Un cambio de estado | Aparece o se va (la transición de siempre) | Relevo en el umbral del 50 %, en los dos sentidos |
| Barra fija del teléfono | Support | Igual que la cabecera | Un cambio de estado | Se aparta (`en-entradas`) | Igual que la cabecera |

**Qué no se mueve.** El pie: no se anima nada para hacer sitio; el margen se mide en el refresh.

### Feel check

- **Relevo:** baja la rueda despacio de y = 10 a y = 120 a 1440. Entre y = 16 y y = 58 la isla baja al centro mientras la letra se apaga. Mira el fotograma de y = 30: la isla está a medio camino sobre un rótulo al 75 %. Tiene que leerse como la isla saliendo del cartel, no como dos capas que se pisan.
- **Compra:** baja de 3600 a 3750 y sube de 4450 a 4300 a 1440. En el umbral, la píldora de la cabecera tiene que entrar justo cuando la gigante queda por debajo de la mitad. Mira si el tramo con la gigante al 50–99 % y la cabecera vacía se lee como «el botón está aquí».
- **Final:** a 1920 × 1200, con el scroll al tope. Comprueba si los 128 px de margen sobre la grieta se leen como aire entre secciones y no como un hueco.

### Técnico

Un reloj (el ticker de GSAP), y un driver para el relevo (deshielo) y otro para la compra (`cabecera` en `ui.ts`). Solo se animan `transform`, `opacity` y `clip-path`. Con movimiento reducido todo está a la vista, las grietas ya están rotas y no hay nieve. `--relevo-alto` y `--pie-extra` son medidas de maquetación que se escriben en el refresh, nunca durante el scroll.

### Medido (antes → después)

- **Relevo:** ningún fotograma con medio cartel ni con encuadre vacío, de 1440 × 900 a 375 × 667. Antes eran 50. A 1440 × 900, en y = 120 la isla está centrada en 447 px y mide 725 de ancho (antes, centro en 341 y 386 de ancho). Llega a su ancho final, 975, en y ≈ 360 (antes, en y ≈ 840). Una sola isla en todo el relevo, de 1440 a 320.
- **Compra (regla del 50 %):** 0 pasos sin ninguna que mande y 0 con dos que manden, a 1440, 1280 y 390 (antes, 7 y 8 pasos sin ninguna). Con dos a la vista, la gigante enseña como mucho el 49 %. Contada como «entera» en sentido estricto: 10 pasos sin ninguna entera a 1440 y 9 a 1280 (antes, 17 y 17), y 0 con dos enteras.
- **Final de página:** una compra entera en las 12 pantallas probadas, de 360 × 640 a 1920 × 1200. Entre la grieta del pie y los enlaces hay ahora de 47 a 64 px (antes, de 128 a 493).
- **Copas:** la sección entera bajo la cabecera a 1440 × 900, 1280 × 720, 390 × 844 y 375 × 667 (antes, no a 1280 × 720).
- **Nieve:** se pide 0,4 s después del primer pintado (antes, a la vez que el `load`, a veces antes del FCP). FCP desde la segunda página: 0,32–0,48 s con nieve, 0,38 s sin ella.
- **404:** 0 píxeles naranjas en las letras del titular (antes, 1622).
- **shoot.mjs:** LCP móvil de 1,35 s en inicio y 1,11 s en el 404, CLS de 0 a 0,001, 57–60 fps, 0 violaciones de axe, `noHoverChange` 0 e `idleMotion` true. **audit.mjs:** 0 FAIL, 0 WARN.

## Ronda 13 · Una compra entera, siempre; el telón de una pieza (2026-12-18)

Ocho arreglos de la pasada 11 (las dos críticas a ciegas: `landing-critico` 7,65 y gpt-6.3-astra 7,6). Las pruebas están en `.shots/pasada13-vuelta/`, y lo de antes (el commit e53e29b) en `antes/`.

### La compra: umbral del 100 %, en los dos sentidos

Cambia la regla de la ronda 12. Ahora siempre hay una compra entera a la vista. La gigante de Entradas manda solo mientras está entera: desde que su borde de abajo sube por encima del suelo (el borde de la pantalla o, en el teléfono, la caja de la barra fija) hasta que su borde de arriba pasa bajo la banda de la cabecera. Fuera de ese tramo la compra la lleva la cabecera (o la barra). Mientras la gigante entra o sale se ven las dos: la cabecera entera y la gigante a medias. Al final de la página la gigante queda entera o fuera del todo, nunca cortada por la cabecera. `finDePagina` (en `ui.ts`) mide en cada refresh qué hace falta. Si basta con acortar el pie (el aire bajo la grieta y sobre la fecha, hasta un mínimo de 24 px), la gigante entra entera (`--pie-menos`). Si no, el pie crece lo justo para que salga (`--pie-extra`).

### El cambio de página, de una pieza

- **Sin View Transition nativa.** El router de Astro envolvía el cambio de DOM en `document.startViewTransition`. Durante el cambio, el navegador congelaba la pantalla en una foto de la página vieja, de 120 a 210 ms. No pintaba fotogramas del telón y la compra no se podía comprobar. Eso eran los «188 ms sin compra» y el fotograma de 250 ms que enseñaba la portada antes de tiempo: p7-paso hace una navegación por muestra, y la foto congelada caía en unas sí y en otras no. Un script en línea, antes del router, le oculta `startViewTransition`, y el router cambia el DOM a la vez (`fallback="swap"`). Es una desviación de `references/astro.md`, que solo pone `transition:animate="none"`: eso quita el fundido de Astro, pero no la foto congelada.
- **El telón espera a la página.** En frío, el primer fotograma de la página nueva carga con su maquetación y sus medidas, hasta medio segundo. La entrada ya había empezado y GSAP se comía ese salto: la apertura de las placas no se veía. Ahora la entrada espera, con las placas cerradas y la compra a la vista, a dos fotogramas ligeros seguidos (como mucho 0,6 s), y después corre entera.
- **La compra pasa de la cabecera al cartel en un fotograma.** La compra del cartel ya no se esconde bajo las placas cerradas: está en su sitio, tapada por ellas. En el fotograma en que la placa de abajo la deja entera a la vista (se mira su polígono, movido como lo mueve GSAP), la de la cabecera se va. Nunca hay dos compras enteras más de un fotograma y nunca ninguna.
- **El icono de pausa.** No estaba a medio cambiar: su transformación es `none` en todos los fotogramas. Era un copo de nieve que se veía a través del marco vacío del botón. El marco es ahora una placa opaca de ground.

### La raja del rótulo se queda

La raja entre WINTER y FEST es un trazo fino y fijo de 1,5 px en accent, al 75 %. En la entrada se enciende con el crujido (al 100 %) y vuelve a ese reposo, no a cero. Sin movimiento, al llegar desde el 404 y en cualquier fotograma, está a la vista: el rótulo es como 19:3|0 y 20|27, una pieza que se ha partido y se queda partida.

### Pantallas bajas: primero se leen los créditos

A 320 × 568 y 375 × 667, «Y con» y los siete nombres quedaban bajo la barra de compra, y a 60 px de scroll ya se había apagado todo. Ahora el driver mide cuánto quedan los créditos por debajo del suelo (más 12 px de aire, como mucho 140 px). La hoja sube entera esa distancia, como papel, con la isla en su sitio entre las fotos. Después empieza el relevo de siempre. La lectura mide 106 px a 320 × 568 y a 375 × 667, 104 a 360 × 640 y 113 a 390 × 664. A 390 × 844 y en la mesa mide 0.

Además, la isla no se suelta del papel con el primer píxel del apagado. Se suelta cuando la letra ya está al 25 % (al 70 % del tramo), y el último cuarto de la letra se va mientras la isla baja. Antes, a y = 30, la isla crecía sobre un rótulo al 46–75 % (lo pide la regla «la isla nunca sobre letra encendida», y ahora lo mide la prueba).

### Teléfono: la frase en su hueco, los nombres en línea

- **11 DJs.** La frase se centra en el hueco entre la cabecera y la barra, no en la pantalla entera. Las esquirlas se abren menos, en vertical (0,2 de la pantalla, antes 0,29) y hacia los lados (1,5 veces su recorrido, antes 2,2). La cifra espera a 0,75 de apertura (antes 0,62), así que las esquirlas de arriba no tienen que irse bajo la cabecera para dejarla libre. Se quedan encima de la cifra, y las de abajo enmarcan las esquinas. Con 0,85 el hueco quedaba igual y el centro pasaba más rato vacío: a 320, la cifra entraba en el 40 % del pin en vez del 33 %. Con 0,75 entra en el 36 %.
- **«Y con» del line-up.** Los siete nombres van en línea, con la esquirla de la mesa entre ellos, en un cuerpo que deja dos por línea (`min(--t-l, 6,4vw)`). Antes iban en columna, uno por línea, con media pantalla vacía a la derecha.

### El enlace del pie

Cada enlace del pie va en una línea (`nowrap`), y su cuerpo cede lo justo para caber en el ancho de la pantalla. Partido en dos, la línea de debajo, que va a media altura de la caja, tachaba «Navares». A partir de 768 el segundo bloque ocupa de la columna 5 al final, no solo hasta la 10.

### La rotura del centro

Cada grieta de la isla va del centro al borde por cuatro quiebros que se tuercen unos grados a un lado y a otro, con tramos de largo distinto. Antes tenía un solo quiebro y las siete grietas eran casi radios. Cada una tiene su grueso en la luz (de 0,75 a 1,3), y cinco ramas cortas salen de los quiebros sin llegar a partir el hielo. El trazo de luz y el corte de las esquirlas salen de los mismos puntos: lo que se enciende es por donde se parte. Mismo encendido y mismo coste: 24 trazos en vez de 3, en la misma capa y con la misma opacidad.

### Menores

- El recorte del foco en `p11-hover` se mide otra vez después del foco, porque el navegador mueve la página al enfocar.
- `.entradas__soporte` pasa del gris del pie (muted) a `#aec4dc`, muted con un 30 % de ink. Sobre el hielo de Entradas, el gris del pie daba un P5 de 6,62; ahora da 8,46.

### Coreografía del cambio de página (ronda 13)

Tiempos desde el clic, a 1440 × 900 con el navegador ya caliente. En frío el cambio de DOM y el primer fotograma de la página nueva tardan más, y la espera lo absorbe con las placas cerradas.

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Placas (copia de la página que se va) | Lead | 0 ms | 140 ms | Golpe seco: se separan 5 px en vertical, `ease.crack` | La causa: el clic parte la página |
| Luz de la grieta | Decoration | 0 ms | 140 ms | Opacidad de 0 a 1 | Junto con el golpe |
| Cambio de DOM | Static | Tras el golpe (180 ms) y la carga de la página nueva | Un fotograma | Debajo de las placas, sin foto congelada | Tapado: no se ve |
| Espera | — | Tras el cambio | De 1 a 3 fotogramas, como mucho 600 ms | Nada | Hasta dos fotogramas ligeros seguidos de la página nueva |
| Lo que llevan las placas | Support | Al acabar la espera | 160 ms | Opacidad a 0 | Quedan de noche lisa antes de que cruce el trozo |
| Trozo de isla | Lead | Al acabar la espera | 400 ms | Cruza y encoge un 30 % a mitad de camino, `power2.inOut` | Sobre las placas cerradas |
| Placas | Lead | +380 ms | 400 ms (la de abajo empieza 50 ms después y acaba a la vez) | Se sueltan arriba y abajo, `power3.inOut` | Solapan con la llegada del trozo |
| Luz | Decoration | +400 ms | 300 ms | Opacidad a 0 | Se apaga mientras se abren |
| Compra de la cabecera → compra del cartel | Mantener una entera | Cuando la placa de abajo deja entera la del cartel | Un fotograma | La de la cabecera se va (`placas-cerradas` fuera) | Atada a la placa, no a un reloj |
| Trozo sobre la isla del cartel | Support | +560 ms | 200 ms | Se funde sobre la isla de verdad | Aterriza en su sitio |

**Qué no se mueve.** La cabecera (es la misma en las dos páginas y queda por encima de las placas). La nieve, que sigue cayendo delante de todo. La página nueva, que no repite su entrada. El icono de pausa, que ahora es una placa opaca. Y la compra: no se anima, pasa de una a otra en un fotograma.

### Coreografía del relevo en pantallas bajas (320 × 568)

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Hoja entera del cartel, con la isla | Support | y = 0 | 122 px (lectura de 106 más los 16 de siempre) | Sube con el scroll, sin apagarse | Los créditos llegan a verse sobre la barra |
| Letra del cartel | Despejar | y = 122 | Al 25 % en y ≈ 141, a 0 en y ≈ 172 | Opacidad, curva suave y después lineal | El último cuarto se va mientras baja la isla |
| Isla: altura | Lead | y ≈ 141 | 28 px | Al centro de la pantalla, `power2.out` | Se suelta cuando la letra ya está al 25 % |
| Isla: tamaño | Lead | y ≈ 141 | Hasta y = 292 | Crece hasta su tamaño del escenario | El mismo gesto, más largo |
| Fotos | Despedir el cartel | y = 122 | Hasta el 53 % del alto del cartel | Opacidad | Detrás de la isla |
| Escenario fijo | Static | y = 292 | — | Empieza el pin | Con la isla ya a su tamaño |

**Qué no se mueve.** La barra fija, que lleva la compra todo el tiempo. La posición de cada letra: solo se apaga.

### Feel check

- **Cambio de página:** pasa fotograma a fotograma el tramo en que se abren las placas, que da cada línea de `paso-*-cont.txt`. En la captura guardada de `paso-d-ida-cont-*.png`, la primera navegación en frío, va de 1250 a 1550 ms; en `paso-m-ida-cont-*.png`, de 800 a 1050 ms. Las placas tienen que leerse como un solo gesto que se abre, no como un salto. Mira el fotograma en que la placa de abajo destapa «Comprar entradas» del cartel: la píldora de la cabecera tiene que irse en ese mismo fotograma, sin que el ojo vea dos botones ni ninguno.
- **Pantallas bajas:** a 320 × 568, baja de y = 90 a y = 180. Comprueba si la hoja que sube y luego se apaga se lee como una sola página que deja paso a la isla, o como una pausa que se nota.
- **Raja del rótulo:** recarga la portada y espera a 1,3 s. La raja tiene que leerse como parte del rótulo en reposo, no como un resto de la animación.

### Técnico

Un reloj (el ticker de GSAP). Hay un driver para el relevo y el escenario (deshielo), otro para la compra (`cabecera` en `ui.ts`) y otro para el cambio de página (`paso.ts`). La espera de la entrada es una función en ese mismo ticker que se quita sola, sin rAF propio. Solo se animan `transform`, `opacity` y `clip-path`. La espera y el paso de la compra son cambios de estado, no animaciones. Con movimiento reducido todo está a la vista, la raja del rótulo y las grietas ya están rotas y no hay nieve ni placas. `--relevo-alto`, `--pie-extra` y `--pie-menos` son medidas de maquetación que se escriben en el refresh, nunca durante el scroll. La View Transition nativa está apagada a propósito: es la desviación de `references/astro.md` explicada arriba.

### Medido (antes → después)

- **Compra (umbral del 100 %):** pasos sin ninguna compra entera, 10 → 0 a 1440 × 900, 9 → 0 a 1280 × 720 y 0 → 0 a 390 × 844. Pasos con dos enteras: 0 → 0. Pasos con dos a la vista, la gigante a medias: 6 → 18, 8 → 17 y 2 → 3. Es el precio de la regla: mientras la gigante entra o sale se ven las dos. **Final de página:** una sola compra entera en las 12 pantallas probadas, de 360 × 640 a 1920 × 1200.
- **Cambio de página, serie continua (`paso-*-cont`, 3 navegaciones por serie, ida y vuelta, 1440 y 390; la ventana de la prueba pasó de 1,6 a 2,6 s entre antes y después, para que una primera navegación en frío lenta no cuente como apertura sin verse):** antes fallaban 3 de 3 en las cuatro series. La pantalla quedaba congelada en la View Transition 120–210 ms y en frío no se veía la apertura. Después pasan las 12: 0 ms congelados, 0 ms sin compra entera y un solo tramo de telón. Las placas se abren en 22–35 fotogramas pintados, con un hueco máximo de 11–54 ms. Dos compras enteras a la vez, como mucho 11 ms. El icono de pausa no se mueve en ningún fotograma. La primera navegación en frío abre las placas a 1,27–1,43 s del clic, según la carga de la máquina; en caliente, a 0,76–0,9 s. La primera tanda de después, corrida mientras otras pruebas cargaban la máquina, falló 1 de 3 en d-ida porque la apertura cayó fuera de la ventana de 1,6 s. Con la ventana de 2,6 s y la máquina libre, pasan las 12.
- **Relevo:** antes había 12 fotogramas malos de 1440 a 375 y 11 en los tamaños bajos: la isla sobre el rótulo encendido en y = 20–30, y los créditos sin leerse a 320 × 568 y 375 × 667. Ahora hay 0, en los seis tamaños.
- **11 DJs en el teléfono:** la frase queda centrada en el hueco entre la cabecera y la barra (0 px de desvío). Hueco de cielo entre la esquirla más baja de arriba y la cifra, a mitad del pin: 114 → 76 px a 320 × 568, 125 → 80 a 375 × 667 y 138 → 81 a 390 × 844. Se mide en las capturas `pin-*-0.5.png`: la fila más baja con 10 píxeles brillantes por encima de la cifra. Los tres golpes de la frase siguen separados: a 320 entran en el 36, el 40 y el 44 % del pin.
- **«Y con» en el teléfono:** siete nombres en tres líneas (2, 2 y 3) a 320, 375 y 390. Antes iban en siete líneas.
- **Enlace del pie:** en una línea de 320 a 1440, sin desbordar (a 768 mide 316 px y termina en x = 593).
- **Contraste:** `.entradas__soporte`, P5 6,62 → 8,46.
- **shoot.mjs:** LCP móvil de 1,36 s en inicio y 1,06 s en el 404. CLS 0,001. FPS de 54/60 en inicio y 60/60 en el 404. 0 violaciones de axe, `noHoverChange` 0, `colorOnly` 0 e `idleMotion` true. El único «error» del 404 es su propio estado 404, como en las pasadas 11 y 12. **audit.mjs:** 0 FAIL, 0 WARN.


## Ronda 14 · La lona (2026-12-18)

Vicente cambia el momento estrella (ver la Concept Card de arriba). gpt-6.3-astra dejó hechas la lona, los haces de la portada y tres arreglos menores (commit c8ba836). Esta ronda los revisa, termina lo que faltaba y lo comprueba todo. Las pruebas están en `.shots/pasada14-vuelta/`, y el código de la ronda 13 compilado, en `antes/`.

### La lona (A)

**Sustituido: hoy la tela se mueve solo en CSS (`lona.css`) y `lona.ts` lleva la isla y los focos.** Un solo driver, `src/motion/lona.ts`, llevaba el tramo fijo de la carpa. El progreso p del ScrollTrigger (`start: 'top top'`, `end: 'bottom bottom'`, `invalidateOnRefresh`) mueve los dos paños, el techo, el fondo, las bombillas y los cuatro rótulos de la sala, así que nunca se contradicen. Los paños se deforman con `matrix(1,0,c,1,x,0)` y origen arriba: al abrir, la tela se recoge más abajo que arriba, como una lona atada a los mástiles.

Lo que cambia sobre lo de astra:

- **La portada no se apaga detrás de la rendija.** Antes la portada se fundía de p .01 a .17 y, mientras la tela cerraba, se veía un cartel fantasma entre los paños. Ahora la portada sigue entera hasta p = .18 (la tela cerrada del todo) y en ese fotograma se cambia por la sala, bajo tela opaca. Nadie ve el cambio.
- **Los rótulos entran cuando caben.** Cada rótulo mide su ancho y su altura en el paño, y el driver calcula en qué p la abertura, a esa altura, le deja 16 px de aire por cada lado. Su entrada empieza ahí (o en su base de .35, .38, .45 y .51, lo que llegue después) y dura .13. En el teléfono, «19:30» quedaba tapado por la tela de y = 360 a 480; ya no.
- **En el teléfono la tela abre antes.** La abertura acaba en p = .62 en vez de .77. Con .77 pasaban unos 400 px de sala sin mensaje en la serie de 390 × 844. Ahora «19:30» está entero en y ≈ 600.
- **El degradado del suelo va con la sala.** Estaba en el escenario y, a y = 0, oscurecía los créditos y la píldora de compra de la portada.
- **Imágenes más ligeras.** Calidad por formato (AVIF 50, WebP 70; los paños, 52). La sala horizontal pasa de 218 a 102,5 KB y la vertical de 154 a 75,5 KB; los paños, de 42 y 27,5 KB a 20,4 y 14 KB. Sin cambio visible en la serie.
- **«19:30» de la sala con aire entre cifras.** Tenía `letter-spacing: -0.025em` y el 3 tocaba el 0 (p9-tinta: 12 colisiones). Ahora lleva el 0,02 em de `.dia__hora`, y la tinta da 0.

### Los haces de la portada (B)

Cuatro conos de luz en `mix-blend-mode: screen`, detrás de los DJs. Una máscara de luminancia (`sombra-d.png`, 47 KB; `sombra-m.png`, 15,8 KB) los deja a cero sobre las caras y las bandas de los nombres. Se encienden 0,42 s después de que la foto del cartel esté decodificada, con un fundido de 0,75 s, y nunca antes del LCP. En reposo se balancean unos grados en el ticker. El botón de pausa los para, con la nieve; con movimiento reducido no existen.

### Entradas, copas, foto, pausa y pie (C1 a C5)

- **C1. La franja de aforo y soporte, al pie de la gigante.** La píldora y sus dos líneas van en un bloque (`data-fin-compra`) alineado al borde izquierdo de la píldora. `finDePagina` mide ese bloque, no solo la píldora: al final de la página, la franja sale entera con la gigante o queda fuera, nunca suelta bajo la cabecera. El texto no cambia.
- **C2. «Copas a 4 €» equilibrado.** En la mesa, el texto de la derecha cuelga de la altura de mayúscula del «4» (`margin-top` calculado sobre `--t-l`) y crece con la pantalla, hasta 4 rem. A 1440 empiezan los dos en y = 272.
- **C3. La foto del line-up en el teléfono** mide 226 × 284 a 390 (217 a 375, 185 a 320). No hacía falta tocarla.
- **C4. Pausa.** El botón lleva `data-ayuda` y su nombre accesible es ahora el mismo que el texto visible: «Pausar nieve y luces» / «Reanudar nieve y luces».
- **C5. El pie** ya no repite el enlace a la Tapa: está en El día.

### 404 ↔ inicio: se queda el hielo

El cambio de página sigue siendo el crujido de placas con el trozo de isla que cruza (ronda 13). El hielo es la identidad de la página entera: el cartel, la isla, las cifras rotas, la raja del rótulo y las esquirlas del pie y del 404. La lona es el momento estrella y pasa una vez, dentro del inicio. Un telón también al cambiar de página repetiría la firma hasta gastarla, y obligaría a copiar la lona y los retratos en cada salida. Astra añadió los haces del cielo a lo que copian las placas arriba del todo; a media página las placas son noche lisa, como desde la ronda 9.

### Metas y contraste (C6)

`metas.txt` recoge title, description, canonical, robots, JSON-LD, Open Graph, Twitter, favicon, sitemap y robots.txt del inicio y del 404. `contraste.txt` mide ahora los nombres del cartel con las luces encendidas (también 2 s después, con los haces en otro punto del balanceo), el cian de «Ya a la venta en Fourvenues» y la cuenta atrás de la mesa.

### Coreografía de la portada (al cargar)

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Cartel (fotos, rótulo, isla) | Lead | Como en la ronda 13 | Como en la ronda 13 | Entrada y crujido de siempre | Sin cambios |
| Haces del cielo | Decoration | 0,42 s tras decodificar la foto | 0,75 s | Opacidad de 0 a 1, `power2.out` | Después del LCP; detrás de las caras por la máscara |
| Haces en reposo | Decoration | Al encenderse | Continuo | Giro de ±11° y opacidad .69 a .97, onda lenta | En el ticker; quietos con la pausa |
| Isla en reposo | Decoration | Al cargar | Continuo | 2,5 px de vaivén y el puntero | Solo mientras se ve la portada |

### Coreografía de la lona (por progreso del tramo fijo)

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Paños | Lead | p 0 | Hasta .18 | Cierran desde los lados sobre el cartel encendido | La causa: el scroll corre la lona |
| Portada → sala | Static | p .18 | Un fotograma | Cambio de opacidad bajo la tela cerrada | No se ve |
| Filo de luz entre paños | Decoration | p .153 | Hasta .31 | Opacidad, sube y baja | Anuncia la apertura |
| Paños | Lead | p .2 | Hasta .77 (.62 en el teléfono) | Se abren con sesgo, más abajo que arriba | El gesto principal |
| Fondo y techo | Support | p .2 | Con los paños | Escala de 1,175 a 1,09 (fondo) y de 1,32 a 1,09 (techo) | Juntos: la sala se asienta al abrir |
| Techo | Support | p .24 | Hasta .68 | Opacidad de .2 a 1 | Se enciende mientras abre |
| Bombillas | Decoration | p .30 | Por pares, cada .054 (la segunda del par, +.014) | Opacidad | Cadena que corre por la guirnalda |
| Rótulos: día, hora, lugar, frase | Support | Cuando caben (base .35, .38, .45, .51) | .13 cada uno | Opacidad y 13 px de subida (24 la hora) | Nunca bajo la tela; desfase de .03 como mínimo |
| Focos de la cabina | Decoration | En la sala | Continuo | Giro de ±19° y opacidad | En el ticker; quietos con la pausa |

### Coreografía del paso al line-up

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Sala | Support | p = 1 | Hasta salir | Sube con el scroll, sin animar | Se suelta el pin |
| Line-up | Lead | Al soltar el pin | Con el scroll | Entra desde abajo con su reveal de siempre | El título asoma bajo la sala |

### Coreografía de la transición entre páginas

Igual que en la ronda 13 (ver su tabla): golpe de placas, cambio de DOM tapado, espera, trozo de isla, apertura y compra que pasa en un fotograma.

**Qué no se mueve.** Los rótulos de la sala no cambian de sitio con la tela: solo aparecen cuando ya caben. La cabecera y la barra de compra. La portada mientras la tela la tapa: no se apaga a medias. Las caras de los DJs, que la máscara protege de los haces.

### Feel check

- **El cierre:** a 1440 × 900, baja de y = 0 a y = 240 (`lona-d-y0000` a `lona-d-y0240`). La tela tiene que leerse como una lona que se corre sobre el cartel encendido, sin ver el cartel apagarse detrás.
- **La apertura en el teléfono:** a 390 × 844, de y = 240 a y = 660 (`lona-m-y0240` a `lona-m-y0660`). Comprueba que «19:30» llega con la tela todavía abriéndose y no después de una sala vacía.
- **Los haces:** recarga la portada y espera 1,5 s. El encendido tiene que sentirse como luces de la carpa que se prenden detrás de los DJs, no como un filtro.

### Técnico

Un reloj (el ticker de GSAP). Un driver para la lona y la portada (`lona.ts`), otro para la compra (`ui.ts`) y otro para el cambio de página (`paso.ts`). Solo se animan `transform` y `opacity`. Las medidas (inicio, recorrido, entradas de los rótulos) se toman en `refreshInit`, nunca durante el scroll. Con movimiento reducido no hay haces ni tela: la sala se ve abierta con sus rótulos, y todo el texto está a la vista. Las imágenes del tramo van por `astro:assets` en AVIF y WebP, con carga diferida; no hay vídeo.

### Medido (antes → después)

`antes` es el código de la ronda 13 compilado; `después`, esta ronda.

- **shoot.mjs:** LCP móvil 1,30 → 1,39 s en inicio y 1,07 → 1,15 s en el 404. CLS 0,001 → 0 en inicio (0,001 en el 404). FPS de 60/59 (mesa/teléfono) en inicio y 60/60 en el 404. `settledMs` es null, como en la ronda 13: la nieve y los haces siguen moviéndose en reposo. 0 violaciones de axe; `noHoverChange` 0, `colorOnly` 0, `idleMotion` true. **audit.mjs:** 0 FAIL, 0 WARN; página más pesada, 1443 → 1599 KB (las imágenes de la sala y las sombras de los haces).
- **Lona (`lona.txt`, cada 60 px a 1440 × 900 y 390 × 844, cada 300 px a 320, 768 y 1366):** ningún rótulo bajo la tela, la portada entera o apagada, nunca a la vez que la sala. La pausa para los haces y los reanuda en los cinco tamaños.
- **Relevo (seis tamaños más 320 × 568 y 375 × 667):** ningún fotograma con medio cartel ni rótulos bajo la tela; una sola compra entera en cada uno; los créditos se leen enteros.
- **Compra:** 0 pasos sin una compra entera y 0 con dos enteras, a 1440, 1280 y 390. Dos a la vista (la gigante a medias): 18 → 10, 17 → 18 y 3 → 2.
- **Final de página:** a 1440 × 900 la franja de aforo quedaba sola bajo la cabecera (pie extra de 199 px); ahora sale entera con la gigante. En las demás pantallas, entera o fuera.
- **Cambio de página (`paso-*-cont`):** pasan las 12 navegaciones (ida y vuelta, 1440 y 390): un solo tramo de telón, 0 ms sin compra entera, dos compras a la vez 8 ms como mucho.
- **Contraste:** las 90 filas pasan. Nombres del cartel con las luces encendidas: Rosee M a 1440, peor píxel 9,38 → 9,41 y P5 11,75 → 11,75 (antes, sin haces). «Ya a la venta en Fourvenues», P5 10,95 → 11,18 a 1440. Cuenta atrás de la mesa, 14,95.
- **Tinta:** 0 colisiones en el inicio y el 404 (antes del arreglo de «19:30», 12).
- **Ancho y teléfono:** sin desbordes de 320 a 1280, en el inicio, el 404 y tras el cambio de página. En el teléfono, los nombres del cartel dentro y la barra entera de 320 × 568 a 430 × 932.

## Ronda 15 · Arreglos de la crítica a ciegas de la pasada 13 (2026-12-18)

Parte de 08325d2. La crítica dio 7,65; estos son sus diez arreglos, en el orden en que más nota mueven.

### 1. La lona deja de pixelarse
Los paños eran fotos de 700 a 940 px estiradas a pantalla completa: bloques de 8 a 16 px en los bordes. Ahora la tela sale de `scripts/tela-lona.mjs`, que calcula los pliegues como una superficie con altura y la sombrea con la luz que entra por el cierre. Hay dos versiones: una de 1920 × 1680 para la mesa (más del doble de lo que se ve) y una alta de 640 × 1720 para el teléfono, para no estirarla en vertical. Se sirven con `object-fit: cover`, en AVIF a 33–35 KB y en WebP como respaldo. El borde del cierre es vectorial (`cordon.svg`: dobladillo, pespunte, ojales de latón y el cordón en zigzag) y se repite en vertical, así que queda nítido a cualquier escala. Encima va un grano muy suave (`grano.svg`) y la sombra del mástil arriba.

### 2. Una sola voz para las cifras
La hora de la sala va en la condensada de «14:00» y «19:30» de El día, en cian y con el 0 partido como allí: la grieta se abre cuando el rótulo termina de entrar. La fecha de la sala va en la cursiva de la marca (`.fecha`), la misma de la portada y el pie.

### 3. El tramo fijo, más corto
La lona mide 185svh en la mesa (antes 217) y 175svh en el teléfono (antes 203). Recorrido: 749 px a 1440 × 900 (antes 1037) y 617 a 390 × 844 (antes 853). La tela se cierra en p .16 y se abre desde .18. Los rótulos entran en cuanto caben en la abertura, hacia p .40 en la mesa y .45 en el teléfono, no en .30. Lo que se cumple es la alternativa: el tramo de tela sola baja a unos 300 px a 1440 (0,33 H; antes unos 590) y a unos 290 a 390. Ningún rótulo queda bajo la tela.

### 4. La página acaba en la fecha
- **Mesa baja (1280 × 720, 1366 × 768, 1536 × 864):** la gigante, sus dos líneas y el pie no cabían juntos bajo la cabecera, y el pie crecía en negro (154 y 182 px) para sacarla por arriba. Ahora `finDePagina` (ui.ts) prueba antes otra cosa: baja el cuerpo de la gigante y de la fecha lo justo (`--fin-k`, con un mínimo de 0,6) y la píldora se ciñe a su etiqueta.
- **Teléfono (de 560 a 800 px de alto):** el pie ya no deja el hueco de la barra, que al final está apartada.
- **Teléfono tumbado (667 × 375):** la gigante sale por arriba, la barra vuelve y el pie mantiene su hueco.
- **Esquirla del pie:** la recorta un marco al borde del pie. Girada, bajaba de 14 a 20 px más que la página.

### 5. Teclado en el teléfono
La barra de compra va la primera dentro de `main`: tras el salto, el siguiente Tab es «Comprar entradas» a 390 como a 1440. `main` deja de ser capa (sin z-index); la capa del contenido la lleva un envoltorio interior (`data-layer="content"`). Por eso la barra sigue por encima del pie y del telón del cambio de página. Es un `div` sin región, porque un `aside` dentro de `main` sería una región anidada.

### 6. Tableta de pie a sangre
Detrás del montaje vertical va su propio velo: la misma imagen a 64 px, estirada y desenfocada de borde a borde. Pesa 0,9 KB y solo la pide esa consulta. La foto se funde con él en el 22 % de cada lado. Ya no quedan las dos bandas de noche plana con corte duro.

### 7. Dos compras a 1280
No hay regla nueva en `cabecera()`: es la de 1440. Las 18 posiciones con dos a la vista bajan a 6. Las 9 del final (de y = 3828 a 4028) venían del aire del pie (arreglo 4), que sacaba la gigante por arriba, y desaparecen. Las de la entrada bajan de 9 a 6, probablemente porque la gigante es más baja (166 px de alto frente a 219), aunque no está medido. Lo que queda es el relevo al entrar la gigante, igual que las 10 de 1440. Nunca hay dos enteras ni ninguna. Al volver de la 404 (`d-91-after-nav`) se ve una sola compra, igual que en 08325d2: esa captura ya estaba bien en la ronda 14.

### 8. Copas
El «4» y el «€» van juntos (`word-spacing: -0,11em` sobre el espacio duro, que medía 0,23 em). La frase se apoya en la línea de base de la cifra (`align-items: last baseline`) y crece hasta llenar la columna. El aire queda arriba, junto a «Copas a», y la sección se lee en diagonal.

### 9. Metas
- **Iconos:** `apple-touch-icon.png` (180 px, con aire) y `favicon-32.png`, sacados de `favicon.svg` con `scripts/iconos.mjs`.
- **404:** sin canonical.
- **JSON-LD:** sin `endDate`, `price` ni `organizer`. Los datos publicables no dan hora de fin, precio ni quién organiza; queda pendiente de confirmar.

### 10. `skipLinkFirst: false`
Es un falso negativo. `shoot.mjs` busca `skip|#main|#content` en el texto visible del primer foco, y el texto va antes que el `href`. El primer Tab es el salto, «Saltar al contenido» → `#main` (`salto.txt`). Hacerlo pasar exigiría un texto en inglés, oculto o no, y eso empeora la accesibilidad.

### Coreografía de la lona (por progreso del tramo fijo)

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Paños | Lead | p 0 | Hasta .16 | Cierran desde los lados sobre el cartel encendido | La causa: el scroll corre la lona |
| Portada → sala | Static | p .16 | Un fotograma | Cambio de opacidad bajo la tela cerrada | No se ve |
| Filo de luz entre paños | Decoration | p .135 | Hasta .28 | Opacidad, sube y baja | Anuncia la apertura |
| Paños | Lead | p .18 | Hasta .58 (.5 en el teléfono) | Se abren con sesgo, más abajo que arriba | El gesto principal |
| Fondo y techo | Support | p .18 | Con los paños | Escala, como en la ronda 14 | Juntos: la sala se asienta al abrir |
| Techo | Support | p .22 | Hasta .58 | Opacidad de .2 a 1 | Se enciende mientras abre |
| Bombillas | Decoration | p .26 | Por pares hasta .58 | Opacidad | Cadena que corre por la guirnalda |
| Rótulos: día, hora, lugar, frase | Support | Cuando caben (mínimos .26, .29, .34 y .39; medido a 1440: hacia .40, .42, .44 y .47) | .12 cada uno | Opacidad y subida | Nunca bajo la tela; desfase de .03 como mínimo |
| Grieta del 0 de la hora | Decoration | Al llegar la hora a opacidad 1 | La transición de `.rota` | Golpe seco y suelta lenta | Cae con la cifra; se quita al volver atrás |
| Focos de la cabina | Decoration | En la sala | Continuo | Giro y opacidad | En el ticker; quietos con la pausa |

### Coreografía del final de página

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Gigante, aforo y soporte | Lead | Con el scroll | Hasta el tope | Sin animar: la página acaba con la pieza entera | Manda en cuanto está entera |
| Cabecera y barra | Support | Al quedar entera la gigante | Un fotograma | La píldora de la cabecera se va y la barra se aparta | Una sola compra entera |
| Fecha del pie (se va en la ronda 36) | Static | Al entrar | La transición de `.rota` | Cruje una vez | Lo último que se lee |

**Qué no se mueve.** El cuerpo de la gigante y de la fecha: `--fin-k` se mide en el refresh y nunca durante el scroll. La tela: no anima nada al cambiar de pantalla. El velo de la tableta. La barra del teléfono, que solo cambió de sitio en el documento. La transición de la 404, que no se tocó.

### Feel check
- **La tela, de cerca:** a 1440 × 900, de y = 60 a y = 300. Los pliegues tienen que leerse como tela colgada, sin bloques ni bandas, y el cordón como cuerda que pasa por los ojales.
- **Cuándo entra el texto:** a 1440 × 900, de y = 250 a y = 450. «Sáb 9 ene 2027» tiene que asomar con la tela todavía abriéndose y «19:30» llegar sin una sala vacía antes.
- **El final a 1280 × 720:** baja hasta el tope. La página tiene que acabar en la fecha y «Volver arriba», con la gigante entera bajo la cabecera, sin franja negra.

### Técnico
Un reloj (el ticker de GSAP). Solo se animan `transform`, `opacity` y `clip-path`. `--fin-k` y las entradas de los rótulos se miden en `refreshInit`. La tela son dos imágenes por paño elegidas con `<picture>` y una consulta; el cordón y el grano son SVG. Con movimiento reducido la sala se ve abierta, con todos los rótulos a la vista.

### Medido (antes → después)
`antes` es 08325d2 compilado (copias en `.shots/pasada15-vuelta/antes/`); `después`, esta ronda.

- **shoot.mjs:** LCP móvil 1,39 → 1,42 s en el inicio y 1,15 → 1,21 s en el 404, con una pasada de cada uno. El 404 no lleva lona y sube más que el inicio, así que la diferencia parece ruido entre pasadas; el elemento LCP sigue siendo la foto del cartel. CLS 0 y 0,001. FPS 60/60 en las dos páginas. axe 0. `noHoverChange` 0, `colorOnly` 0, `idleMotion` true, sin desbordes ni texto oculto con movimiento reducido. **audit.mjs:** 0 FAIL, 0 WARN; la página pesa de 1599 a 1643 KB.
- **Lona (`lona.txt`):** ningún rótulo bajo la tela; la portada se ve entera o apagada, nunca a la vez que la sala. Recorrido de 1037 a 749 px a 1440 y de 853 a 617 a 390.
- **Compra:** 0 pasos sin una compra entera y 0 con dos enteras. Dos a la vista: 10 → 10 a 1440, 18 → 6 a 1280 y 2 → 2 a 390.
- **Final de página (18 tamaños):** pie extra de 154 → 0 a 1280 × 720 y de 182 → 0 a 1366 × 768. Bajo el pie quedan 100 → 24 px a 375 × 667 y 360 × 640. Siguen 100 a 667 × 375, que es el hueco de la barra.
- **Salto:** a 390, el Tab tras el salto va a «Ir a la web de la Tapa» → «Comprar entradas».
- **Contraste:** 92 filas, todas pasan. La frase de las copas se mide con la sección centrada: 11,94 de peor píxel a 1440 y 11,58 a 1280.
- **Tinta:** 0 colisiones en el inicio y en el 404. **Cambio de página:** pasan las 12 navegaciones.

## Ronda 16 · Arreglos de la crítica a ciegas de la pasada 14 (2026-12-19)

Parte de 828542b. La crítica dio 7,65 (Diseño 7,5, Usabilidad 8, Creatividad 7,5, Contenido 7,5). Estos son sus ocho arreglos, en el orden en que más nota mueven, y dos añadidos de la crítica de Astra sobre la pasada 13 (9 y 10).

### 1. La tela del momento estrella
La tela calculada de la ronda 15 se leía como terciopelo de teatro: plana, con grano de ruido y pliegues borrosos. La versión fija tenía una lona fotográfica, y la animada se veía peor que ella. Ahora los paños son una foto de esa misma lona: PVC azul noche con brillo húmedo, escarcha en las crestas, reflejos ámbar y, en el borde del cierre, el dobladillo cosido con ojales de acero y la cuerda en zigzag. Sin personas ni texto. La generó gpt-6.3-astra (Codex) a partir de un recorte de la foto de la sala. Hay dos: una apaisada de 1536 × 1024 para la mesa y una alta de 1024 × 1536 para el teléfono (prompts y registros en `.shots/pasada16-vuelta/tela/`; fuentes en `src/assets/lona/pano-{d,m}.webp`).

- Un solo archivo sirve para los dos paños. El derecho lo lleva girado media vuelta: en espejo, los dos paños cerrados se leían como una mancha de Rorschach. Así los ojales quedan a destiempo, como en una lona de verdad.
- `object-fit: cover` con `object-position: right center`, para que el dobladillo quede siempre en el borde del cierre.
- Se sirve en dos anchos por formato: 960 y 1536 en la mesa, 512 y 1024 en el teléfono. La foto cubre el paño, y en casi todas las pantallas manda el alto, así que `sizes` lo cuenta: `(min-aspect-ratio: 231/100) 65vw, 150vh` en la mesa y `(min-aspect-ratio: 1026/1000) 65vw, 67vh` en el teléfono. Con `65vw` a secas, a 1440 × 900 bajaba el archivo de 960 y se estiraba 1,29 veces. Ahora baja el de 1536 (AVIF de 221 KB; una sola descarga sirve para los dos paños). A densidad 1 la foto se pinta de 0,47 a 1,1 veces su tamaño en todos los tamaños medidos (`escala-lona.txt`): a 1440 × 900, 0,8; a 1920 × 1200, 1,1. Con densidad alta se estira: 1,61 veces en un portátil de densidad 2 a 1440 y 1,4 en un teléfono de densidad 3 a 390. No llega a pixelar, pero pierde algo de grano. Es el tamaño máximo que da el generador.
- Se quitan `cordon.svg`, `grano.svg`, las cuatro `tela-*.webp` y `scripts/tela-lona.mjs`. Encima de la foto solo queda la sombra del mástil arriba y el reflejo cálido abajo.
- Comprobado a 1:1 en la serie (`lona-d-*` y `lona-m-*`) frente a `reducido-d` y `reducido-m`: es la misma lona, y se ve más grande y más cerca.

### 2. Portada
- **Bordes limpios.** Los hibiscos helados y las esquirlas de los dos lados venían en el entorno generado. `scripts/compone-cartel.mjs` los quita del cielo antes de colocar los retratos. Cada borde se rellena con el cielo limpio de su lado, reflejado en espejo desde el límite y fundido en la costura, y se oscurece un poco hacia fuera. Nunca se toca el reparto ya montado, así que ninguna cara pasa por el retoque. En la mesa el límite cae en el 22,2 % y el 74,2 % del lienzo; en el teléfono, en el 31 % y el 69 %.
- **La raya entre WINTER y FEST.** Se quita el trazo dibujado de 2 px. El rótulo queda partido como el 0 de 19:30: FEST es el trozo suelto, con el mismo salto corto (2,2 y 1,6 unidades de la letra) y medio grado de giro. La entrada da el golpe y deja FEST en su reposo, desplazado.
- **«Primera edición».** La placa de noche que lleva detrás es más tupida (0,95 de opacidad) y más ancha que la palabra. Con los haces encendidos, el peor píxel pasa de 5,44 a 13,11.
- **La isla del centro** se queda: es la que viaja al deshielo del 404 y la que flota en reposo.

### 3. Aire entre secciones en el teléfono
Por debajo de 480 px, el final del line-up y el de las copas reservan 64 px en vez del hueco de la barra fija (84 px). El día reserva 44, porque su última fila ya trae 20 px. De la última tinta a la grieta siguiente quedan 62 a 69 px a 320, 375, 390 y 430 (antes 82, 109 y 79, que es lo que sigue midiendo a 480). El final de la página conserva su hueco entero.

### 4. Salida de la lona
Ya no quedan sueltos «11 DJs / Para romper el hielo» en la franja de suelo. Los créditos de la sala se apagan con el scroll durante el primer 30 % de la subida del escenario. Solo cambia la opacidad, en el mismo gesto: si se vuelve atrás, se encienden otra vez. El line-up arranca 56 px por debajo del borde de la sala, en la mesa; en el teléfono sigue como estaba.

### 5. Grieta de la píldora
En la píldora de la cabecera y en la de la barra, la grieta cae donde acaba la etiqueta (`100% - 1,45em`) y baja casi de pie (3 %). En la gigante pasa del 98,6 % al 95 % arriba y al 92,8 % abajo. Antes la curva de la punta la recortaba por arriba y por abajo; ahora se ve de arriba abajo y roza el final de la S.

### 6. Contraste de la sala
El lugar (en accent) y «11 DJs» caían sobre los haces de la cabina. En el peor fotograma, el píxel más claro bajo la letra daba 1,58:1 a 1920 y 1,8:1 a 1366. Cada una de esas líneas lleva ahora su placa de noche, ceñida al texto, con la sombra abierta 0,9 em y el borde fundido. La luz pasa por los lados y por encima, no detrás de las letras. Peor píxel, en cinco tamaños y dos fases del barrido: el lugar, de 11,33 a 12,37; «11 DJs», de 15,71 a 16,87.

### 7. Barra en el teléfono tumbado
Por debajo de 768 px de ancho y en apaisado, solo queda la píldora, en la esquina de abajo a la derecha: sin caja, sin cuenta y sin velo. A 667 × 375 ocupa 52 px de alto (13,9 %) y 164 de ancho, en vez de una franja de lado a lado con velo (17 %). Las secciones reservan ese alto.

### 8. Ayuda del botón de pausa
No era un fallo del botón. La serie lo pulsaba con el ratón y dejaba el puntero encima, así que la ayuda seguía a la vista con la página al final. Ahora la serie aparta el puntero y quita el foco, y comprueba la opacidad de la ayuda en cada paso. Por ejemplo, a 768: puntero encima 1, puntero fuera 0, sin foco 0.

### 9. La primera navegación en frío desde el 404
Pedido: ningún hueco de más de 50 ms entre fotogramas pintados en la primera ida 404 → portada, con el navegador recién abierto (en la pasada 13 eran 507 ms en la mesa y 325 en el teléfono). Se midió con `p16-frio.mjs`, que registra los Long Animation Frames y los eventos del router, y con una traza de Chrome (`p16-traza.mjs`). Salen dos costes distintos.

**El cambio y el arranque caían en el mismo fotograma (arreglado).** `astro:after-swap` leía `scrollY`, lo que obligaba a maquetar ya la portada entera (unos 50 ms). `astro:page-load` arrancaba la página en esa misma vuelta: medidas, ScrollTrigger y el driver de la lona, otros 45 ms. En total, de 100 a 150 ms seguidos sin pintar. Ahora el scroll solo se lee al volver atrás, que es cuando hace falta, y la página nueva arranca en el fotograma siguiente (`gsap.delayedCall(0)`, en el mismo reloj; si llega otra navegación antes, no arranca). Con las placas cerradas no se ve la diferencia. El fotograma del cambio pasa de 95 a 150 ms (de ellos, de 80 a 120 de maquetación forzada) a 54 a 68 ms, con 8 ms de script. Está en `src/engine/astro.ts`.

**El primer rasterizado de la portada (abierto).** El hueco largo es trabajo de la GPU: el hilo principal está parado mientras el proceso de la GPU rasteriza las capas nuevas. Cae con las placas cerradas y quietas, esperando su primer fotograma ligero, así que lo que se congela a la vista es la nieve. Cuánto dura depende del rasterizador de Chrome:

| Primera ida, mesa 1440 × 900 | Hueco mayor |
| --- | --- |
| Rasterizado por software (SwiftShader, el de las pruebas) | 541 a 554 ms (teléfono, 421 a 504) |
| GPU de verdad con Graphite, el rasterizador por defecto de esta versión de Chrome | 521 a 807 ms (teléfono, 398 a 414) |
| Lo mismo, con el mismo perfil entre sesiones (caché de sombreadores caliente) | 509 a 615 ms |
| GPU de verdad con el rasterizador anterior (Ganesh) | 90 a 104 ms (teléfono, 61 a 88) |
| Idas siguientes en la misma sesión (SwiftShader) | de 50 a 61 ms (teléfono, de 36 a 64) |

Se midió sin ventana. Un Chrome de escritorio con Graphite sobre la misma tarjeta probablemente también se queda en cientos de milisegundos: falta grabarlo en un equipo real.

El coste no está en un efecto concreto. Quitar el desenfoque, las mezclas, las máscaras o las imágenes grandes del cartel no lo cambia. Descodificar antes las imágenes de la portada desde el 404 tampoco: son dos y tardan de 10 a 14 ms. Ocultar partes de la lona lo baja poco (de 400 a 520 ms). Lo que lo baja a unos 100 ms es no pintar nada de lo que hay bajo la portada: la lona, el line-up, el día, las copas, las entradas y el pie. Ocultarlo solo mientras las placas están cerradas no sirve, porque el mismo hueco salta a la apertura (a los 1,1 s), que es peor. El siguiente paso es aplazar el pintado de lo que va bajo la portada hasta después de la apertura, y por tramos: `content-visibility` con su tamaño reservado, o la lona encendida en el primer scroll. Las dos cosas tocan las medidas del pin y de los triggers, y no entran en esta ronda.

Diagnóstico con `animation-performance`. Lo que se mueve en el cambio son las placas, la luz de la grieta y la isla, con GSAP: `transform`, `opacity` y `clip-path`. Las propiedades no son la causa. Lo era el hilo principal ocupado durante la navegación (la causa 2 de la skill), y eso está arreglado. Pasar las placas a WAAPI no cambia el hueco que queda, porque cae con las placas quietas y lo para la GPU, no el hilo principal. Se comprobó con la traza; falta una grabación en un equipo real.

### 10. El final de la página a 1920 × 1200
La banda de la cabecera partía «Entradas promocionales» al final de la página. `finDePagina` ya dejaba la pieza de la gigante entera o fuera. Ahora `finSinCortes` (`src/motion/ui.ts`) mira también el título y «Ya a la venta…», línea a línea y de arriba abajo. Si una asoma a medias, el pie gana el aire justo para sacarla por arriba, siempre que la pieza siga entera; si no, se aprieta el aire que quede para que entre. A 1920 × 1200 el pie gana 18 px: el título sale entero por arriba y «Ya a la venta» queda entero debajo de la banda. `p12-fin.mjs` lo comprueba en los 18 tamaños.

### Caras del reparto
Al recomponer el cartel solo cambia el cielo de los bordes. Los retratos se colocan encima sin tocarlos (`compone-cartel.mjs`: se escalan y se colocan; ninguna cara se genera, se rellena ni se retoca). Se comparó el reparto de 828542b con el nuevo, píxel a píxel (`caras.txt` y `caras-reparto-*.png`: antes, ahora y la diferencia multiplicada por 4). Sobre las caras la diferencia es negra, solo el ruido de la compresión: de 0,9 a 2,3 de media sobre 255 en la mesa. Las cajas que miden más (hasta 10,8 en el teléfono) son las que recogen cielo a los lados de la cabeza.

### Coreografía de la salida de la lona (por scroll)

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Escenario de la lona | Lead | Al acabar el tramo fijo | Hasta salir | Sube con la página, sin animar | Carry: lo lleva el scroll |
| Créditos de la sala | Support | Con la subida del escenario | El primer 30 % de la subida | Solo opacidad, de 1 a 0 | Salida simultánea y corta; vuelve atrás con el scroll |
| Line-up | Static | 56 px bajo el suelo de la sala | — | — | Entra con el scroll |

### Coreografía de la entrada del rótulo

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| FEST | Lead | 0,12 s | 1,1 s | Golpe seco de 12 px (8 en la mesa) y vuelta a su reposo partido | El corte es el reposo, no un trazo |
| WINTER | Support | 0,12 s | 1,1 s | El mismo golpe hacia el otro lado y vuelta a 0 | Juntos: una sola pieza que se parte |

**Qué no se mueve.** Las placas de noche de la sala, que van con su rótulo y no tienen animación propia. La barra del teléfono tumbado. El aire entre secciones. La ayuda de la pausa: es opacidad de `:hover` y `:focus-visible`, sin transición. La grieta de la píldora conserva su golpe y su suelta: solo cambia dónde cae.

### Feel check
- **La tela a 1:1:** a 1440 × 900, de y = 120 a y = 300, y a 390 × 844, de y = 60 a y = 240. Tiene que leerse la misma lona que en la versión fija, con escarcha, cuerda y ojales, sin grano de ruido ni pliegues de terciopelo.
- **La salida:** a 1440 × 900, desde el final del tramo fijo hasta que el escenario sale. Los créditos tienen que haberse ido antes de que el titular del line-up asome, y al volver atrás tienen que encenderse a la vez que la sala baja.
- **FEST partido:** a 1440, en el primer segundo. El golpe tiene que leerse como un crujido y el reposo como el mismo corte del 0, no como un error de alineación.

### Técnico
Un reloj (el ticker de GSAP). La salida usaba un ScrollTrigger con el mismo `tramo()` del driver y solo toca `opacity`. Las placas son fondo y sombra en CSS. La limpieza de los bordes se hace al componer el cartel y no añade peso. La página nueva arranca un fotograma después del cambio de DOM, con el mismo reloj.

### Medido (antes → después)
`antes` es 828542b compilado (copias en `.shots/pasada16-vuelta/antes/`); `después`, esta ronda.

| Medida | Antes | Después |
| --- | --- | --- |
| LCP móvil (inicio / 404) | 1,42 / 1,21 s | 1,33 / 1,13 s |
| CLS (inicio / 404) | 0 / 0,001 | 0 / 0,001 |
| FPS (mesa / teléfono) | 60 / 60 | 60 / 60 |
| axe / audit | 0 / 0 FAIL 0 WARN | 0 / 0 FAIL 0 WARN |
| Desbordes | ninguno | ninguno |
| Peso de la portada (audit, carga completa) | 1643 KB | 1825 KB (la foto de la lona, diferida: 221 KB en AVIF a 1440) |
| «Primera edición», peor píxel | 5,44 | 13,11 (1440) y 14,11 (390) |
| Sala: lugar / «11 DJs», peor píxel | 1,58 a 1,8 / 2,24 | 11,33 a 12,37 / 15,71 a 16,87 |
| Contraste | 92 filas, todas pasan | 127 filas, todas pasan |
| Aire bajo «Y con» / El día / Copas (320 a 430) | 82 / 109 / 79 px | 62 a 63 / 68 a 69 / 58 a 64 px |
| Barra a 667 × 375 | franja de lado a lado, 17 % | solo la píldora, 52 × 164 px (13,9 %) |
| Final a 1920 × 1200 | título partido por la banda | título fuera, «Ya a la venta» entero |
| Fotograma del cambio de DOM (primera ida) | 95 a 150 ms | 54 a 68 ms |
| Hueco mayor en la primera ida (mesa: SwiftShader / GPU con Graphite / GPU con Ganesh) | 507 / sin medir / 110 a 151 ms | 541 a 554 / 521 a 807 / 90 a 104 ms |
| Dos compras a la vista (1440 / 1280 / 390) | 10 / 6 / 2 | 10 / 6 / 2 |

Pasan el relevo (mesa y teléfono), el pin (4 tamaños), la lona y la versión reducida, la compra, el final de página (18 tamaños), las copas, la tinta (inicio y 404), el ancho, el teléfono, el salto, el hover, la vuelta desde el 404, los metadatos, la entrada, el aire y las 12 navegaciones del cambio de página.

## Ronda 17 · Arreglos de la crítica de la pasada 15 (2026-12-21)

Parte de df2ff75. La crítica a ciegas dio 7,4 (Diseño 8, Usabilidad 7, Creatividad 7, Contenido 7; las técnicas, 8) y la de Astra 7,6. Las dos bajaban Usabilidad sobre todo por el fotograma congelado al volver del 404. Estos son los nueve arreglos, en el orden en que más nota mueven.

### 1. El fotograma congelado del 404 a la portada
Pedido: menos de 100 ms con Graphite, el rasterizador por defecto de Chrome. Antes eran de 508 a 556 ms en la mesa y de 398 a 414 en el teléfono, también con la caché caliente.

**La causa.** La traza de Chrome con las categorías de Skia, Graphite y Dawn (`p17-traza.mjs`, y `traza-pipes2.mjs` para leerla) lo dice sin rodeos. Los tres fotogramas largos tras el clic coinciden, uno a uno, con la compilación de programas de la GPU (pipelines de Graphite, compilados por FXC sobre D3D11). No es la maquetación, ni las imágenes, ni el área de las capas. Cada tipo de degradado es un programa distinto según su tipo (lineal, radial, cónico), su número de paradas (hasta 4 o hasta 8) y cómo se dibuja (rectángulo recto o girado). Se compila una vez por sesión del navegador. La portada usa seis que el 404 no usa:

| Programa | Lo pide | Compilación |
| --- | --- | --- |
| Cónico de 8 paradas, girado | Los haces de luz (`.haces i`, girados por el driver) | 226 ms |
| Lineal de 4 paradas, girado | La máscara de esos haces | 203 ms |
| Radial de 4 paradas, girado | El resplandor de la isla, que flota | 128 ms |
| Lineal de 8 paradas | La sombra de los paños de la lona | 124 ms |
| Radial de 4 paradas | La placa de «Primera edición» y el fondo de la sala | 108 ms |
| Trazado relleno con un lineal | El rótulo WINTER FEST | 89 ms |

En total, 1149 ms de compilación tras el clic, en tres tirones. La ronda 16 lo había medido ocultando partes de la página. Esas pruebas no sumaban (ocultar cualquier sección dejaba unos 500 ms) y una de ellas ocultaba todo, no solo lo de debajo de la portada. La conclusión de entonces («la lona pesa 400 de 550») no se sostiene.

**El arreglo** (`src/motion/calienta.ts` y el bloque `.calienta` de `site.css`). En el 404, 1,4 s después de la carga, con su entrada acabada, se pintan una vez unas muestras de 12 px casi transparentes (opacidad 0,004) con esos mismos tipos: cónico girado con su máscara, lineales y radiales de 4 y de 8 paradas, rectos y girados, un trazado SVG con degradado, un relleno girado, una sombra difusa, la máscara de luminancia del cielo y una foto opaca de 16 px que se descodifica como las de la portada. Van todas a la vez, así que las compilaciones corren en paralelo y el 404 paga un solo tirón. Se quitan 1,2 s después. Si alguien pulsa antes, no pasa nada: el coste vuelve a caer en el cambio, como antes. Vive en `onPage`, así que se limpia al salir. No añade descargas salvo la máscara del cielo (16 KB), que la portada usa igual.

**Medido** (`frio-*.txt`, navegador recién abierto en cada vez):

| Primera ida 404 → portada | Antes | Después |
| --- | --- | --- |
| GPU de verdad, Graphite, mesa 1440 × 900 | 508 a 556 ms | 55 a 61 ms |
| Lo mismo, teléfono 390 × 844 | 398 a 414 ms | 42 a 46 ms |
| Graphite con el mismo perfil (caché en disco caliente), mesa | 509 a 615 ms | 62 a 64 ms |
| GPU de verdad, Ganesh, mesa / teléfono | 90 a 104 / 61 a 88 ms | 64 a 73 / 56 a 71 ms |
| SwiftShader, mesa / teléfono | 541 a 554 / 421 a 504 ms | 54 a 69 / 41 a 45 ms |
| `paso-*-cont`, ida (SwiftShader, 3 navegaciones), mesa / teléfono | 554 / 454 ms (vez 1) | 50 a 71 / 35 a 45 ms |
| Programas compilados tras el clic (traza, Graphite) | 1149 ms en 39 | 142 a 193 ms en 29 a 30, ninguno de más de 45 ms |

**Y el arranque, un fotograma más tarde** (`src/engine/astro.ts`). Sin los programas, el hueco que quedaba (de 101 a 138 ms en la mesa, con los tres rasterizadores) eran dos fotogramas seguidos del hilo principal: el del cambio de DOM (unos 55 ms, 45 de estilo y maquetación) y el del arranque de la página (unos 58 ms, 50 de maquetación forzada por las medidas). `delayedCall(0)` dejaba el arranque en la vuelta del reloj pegada al cambio, sin un fotograma pintado en medio. Ahora espera dos vueltas del ticker: entre los dos se pinta uno, y cada hueco es el de uno solo. Las placas siguen cerradas y la apertura llega 16 ms después.

**El coste se mueve, no desaparece**: el 404 tiene ahora un fotograma largo de 299 a 399 ms a los 1,5 a 1,7 s de cargar, cuando ya está quieto (solo se para la nieve ese momento). Antes ese coste caía en el cambio, con las placas cerradas y el visitante esperando. Falta una grabación en un equipo real; esto es Chrome sin ventana sobre una RTX 5070 Ti (con ventana sale igual: 519 a 545 ms antes del arreglo).

Diagnóstico con `animation-performance`: las propiedades animadas en el cambio son `transform`, `opacity` y `clip-path` (causa 1, descartada). El hilo principal no estaba ocupado (causa 2, descartada; ya se arregló su parte en la ronda 16). La causa es una que la skill no lista: la primera compilación de programas de la GPU. El arreglo es pagarla antes, cuando no hay nada que mirar.

### 2. Rótulos de la sala a media luz
Cada rótulo entraba en el 12 % del tramo (unos 90 px de scroll en la mesa) y los créditos salían en el 30 % de la subida (270 px). Si el scroll se paraba ahí, «19:30» quedaba al 50 % y «11 DJs» al 16 %. Ahora entran en 70 px (`ENTRA_PX`, convertido a progreso en cada refresh, con el tope del 12 % de antes) y salen en 70 px (`SALE_PX`). Mismo `tramo()`, misma curva; solo cambia la distancia. Y si el scroll se para con un rótulo dentro de esos 70 px, se completaba solo (`asienta()`, en el `scrollEnd` de ScrollTrigger; ya no existe): 0,3 s hasta entero, en su sitio, y se queda entero hasta que el scroll vuelve a dejarlo fuera. En el pin, a 0,55 del tramo a 320, 375 y 390, los cuatro rótulos están a 1 (antes, «19:30» a 0,97 y «11 DJs» de 0,35 a 0,56). Solo entra un rótulo cuando ya cabe en la abertura, así que completarlo no lo deja nunca bajo la tela (`lona.txt`).

### 3. Una letra partida en reposo
En la ronda 16, FEST quedaba 2 px desplazado respecto a WINTER y nadie lo leía como una grieta. Ahora la grieta parte la T de FEST por el palo, con los quiebros del cero de 19:30. El trazo de FEST va dos veces, cada copia recortada a un lado de la grieta (`clip-path` en la caja del trazo, antes de la inclinación). La copia de la derecha (la mitad del palo y el brazo derecho) salta 2,6 × 1,8 unidades y gira medio grado desde muy abajo. El salto va en un grupo propio: un `translate` en el trazo anulaba su atributo `transform`. Está así también sin JS y con movimiento reducido. FEST entero vuelve a su sitio en reposo; la entrada (`hero-cruje`) sigue dando el golpe.

### 4. Pie
- **La esquirla de la derecha se quita.** Colgaba girada junto a la grieta y se leía flotando, sin anclar. El pie queda con la grieta, Instagram, la fecha y la línea legal.
- **La tilde de SÁB.** Subía por encima de la caja de la línea (interlineado 0,95) y tocaba el subrayado de Instagram en la mesa. Ahora la fecha lleva su hueco dentro (`padding-top: 0.2em` desde 768 px). `finDePagina` lo cuenta al medir. `p17-pie.mjs` mide la captura: de 29 a 48 px de aire de 1280 a 1920; en el teléfono no cambia (19 a 37 px).

### 5. La grieta de las píldoras pequeñas
La raja caía a 1,45 em del borde y, al tumbarse, cruzaba la última letra. Ahora la píldora le reserva su sitio: el relleno derecho (`--pad-d`) es el izquierdo más el hueco de la raja, y la raja baja a `--raja-hueco` (12 px como mínimo, 0,5 em en las grandes) de donde acaba la etiqueta, casi de pie (`--raja-d: 0.24em`). La etiqueta se desplaza unos 3 px a la izquierda del centro en la píldora de la cabecera. La gigante conserva la suya.

### 6. La lona cerrada del todo
La pantalla quedaba solo tela unos 60 px de scroll en la mesa y 50 en el teléfono: la curva suave (`smoothstep`) se demoraba al final del cierre y al principio de la apertura. Ahora la tela cierra acelerando (`x²`, llega de golpe, como un telón del que se tira) y abre de un tirón que se frena (`1 − (1 − x)²`). Solo tela queda unos 20 px. La sala sigue apareciendo bajo tela opaca, en el fotograma en que cierra. `cuando()`, que calcula cuándo cabe cada rótulo en la abertura, invierte la nueva curva. No se estarce «SÁB 9 ENE» en la costura: la sala lo dice un instante después y se habría leído dos veces.

### 7. La ida de la transición
El telón se iba a los 1738 ms en la ida (la crítica de la pasada 15) y a los 985 en la vuelta; en pasada16-vuelta/paso-d-ida-cont.txt, a los 1604 la primera vez y a los 1076 a 1100 las siguientes. La diferencia era el fotograma congelado: las placas esperaban su primer fotograma ligero. Sin él, el telón se va a los 1086 a 1098 ms en la mesa y a los 1030 a 1039 en el teléfono (`paso-*-ida-cont.txt`); la vuelta, a los 983 a 991.

### 8. Volver al inicio, en el 404
En el teléfono «Volver al inicio» y «Comprar entradas» eran dos píldoras iguales. Ahora volver es un enlace (`.enlace.enlace--fijo.enlace--quebrado`) con su línea ya quebrada, como una grieta del hielo, a `--t-m`. La única píldora de la página es la compra, en la cabecera o en la barra.

### 9. Metadatos
`theme-color` (#031127) y el `apple-touch-icon` ya estaban en `Base.astro`. `metas.mjs` los lee ahora y descarga el icono, así que salen en `metas.txt`.

### Coreografía de la sala (por scroll)

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Paños | Lead | Con el tramo fijo | Cierran en el 16 %, abren del 18 % al 58 % (50 % en el teléfono) | Cierran acelerando y abren de un tirón que se frena | Carry: el scroll los lleva |
| Día, hora, lugar, «11 DJs» | Support | Cuando cada uno cabe en la abertura, en orden de lectura | 70 px de scroll cada uno; si el scroll se para dentro, 0,3 s hasta entero | Opacidad y 13 a 24 px de subida | Overlap con la apertura; en reposo, ninguno a medias |
| Créditos de la sala, al salir | Support | Con la subida del escenario | 70 px | Solo opacidad | Salida corta; vuelven atrás con el scroll |

### Coreografía del cambio 404 → portada

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Placas | Lead | Al clic | Golpe de 0,14 s; se sueltan a los ~700 ms, fuera a los ~1090 | Golpe seco y salida girada | La página nueva ya está debajo y pintada |
| Trozo de isla | Support | Con la entrada | 0,4 s | Cruza de la esquirla a la isla | Las placas se abren cuando llega (0,38 s) |
| Muestras de la GPU | Static | En el 404, 1,4 s tras cargar | 1,2 s | Ninguno (opacidad 0,004) | No se ven; pagan la compilación antes del clic |

**Qué no se mueve.** La T partida del rótulo: el reposo es el corte, sin animación propia. El enlace de volver del 404: su línea quebrada está quieta en reposo y responde como todos los enlaces. La grieta de las píldoras: solo cambia dónde cae.

### Feel check
- **La ida en frío**, en un Chrome de escritorio recién abierto, con la GPU de verdad: del clic a la apertura, la nieve no debe pararse. El tirón del 404 (unos 330 ms, a los 1,5 s de cargar) debe pasar sin que se note, con la página quieta.
- **La sala**, a 1440 × 900 y 390 × 844, parando el scroll a mitad del tramo: ningún rótulo a medias.
- **El cierre de la lona**: tiene que leerse como un tirón, no como un corte. Mirarlo a 1440 de y = 120 a y = 200.

### Técnico
Un reloj (el ticker de GSAP): las muestras del 404 se ponen y se quitan con `gsap.delayedCall`, dentro de `onPage`; el arranque de la página nueva espera dos vueltas del mismo ticker; `asienta()` era un tween de GSAP sobre un proxy, en el `scrollEnd` de ScrollTrigger. Solo `transform`, `opacity` y `clip-path`. Con movimiento reducido la sala está abierta y los rótulos a la vista, como antes.

### Medido

| Medida | Antes (df2ff75) | Después |
| --- | --- | --- |
| LCP móvil (inicio / 404) | 1,33 / 1,13 s | 1,31 / 1,16 s |
| CLS (inicio / 404) | 0 / 0,001 | 0 / 0,001 |
| FPS (mesa / teléfono) | 60 / 60 | 60 / 60 |
| axe / audit | 0 / 0 FAIL 0 WARN | 0 / 0 FAIL 0 WARN |
| Desbordes | ninguno | ninguno |
| Peso de la portada (audit, carga completa) | 1825 KB | 1708 KB (sin la esquirla del pie) |
| Contraste | 127 filas, todas pasan | 127 filas, todas pasan |
| Primera ida 404 → portada, hueco mayor (Graphite, mesa / teléfono) | 508 a 556 / 398 a 414 ms | 55 a 61 / 42 a 46 ms |
| Telón fuera en la ida, primera vez (mesa, paso-d-ida-cont.txt) | 1604 ms | 1086 ms (1087 y 1098 las siguientes) |
| Rótulos de la sala a 0,55 del pin (320 / 375 / 390) | a medias (0,35 a 0,97) | todos a 1 |
| Solo tela en pantalla (mesa / teléfono) | unos 60 / 50 px de scroll | unos 20 px |
| Aire entre el subrayado de Instagram y la tilde de SÁB (1280 a 1920) | se tocaban | 29 a 48 px |

Pasan el relevo (mesa y teléfono), el pin (4 tamaños), la lona (`lona.txt`: ningún rótulo bajo la tela), la compra (`compra.json`), el final de página (18 tamaños), las copas, la tinta (inicio y 404, 0 colisiones), el ancho, el teléfono, el salto, el hover, la vuelta desde el 404, los metadatos (con `theme-color` y `apple-touch-icon`), la entrada, el aire, el aire del pie y las 12 navegaciones del cambio de página.

## Ronda 18 · Arreglos de la crítica de la pasada 16 (2026-12-21)

Parte de la ronda 17, todavía sin commit. La crítica a ciegas dio 7,5 (7,5 en las cuatro áreas; Markup 9, SEO y Accesibilidad 8,5, el resto 8) y la de Astra 7,6 (Diseño 8, Usabilidad 7, Creatividad 8, Contenido 7; Animaciones 7). Siete arreglos, en el orden en que más nota mueven.

### 1. La carpa, sin tramos quietos
A 1440 la sala estaba completa en el 0,45 del tramo fijo y no cambiaba hasta el 1: unos 410 px de scroll sin nada nuevo (280 en el teléfono). El tramo pasa de 185 svh a 150 svh (recorrido de 0,48 H en la mesa y en el teléfono) y lo que pasa en él se reparte de punta a punta:

| Progreso | Mesa | Teléfono |
| --- | --- | --- |
| 0 a 0,18 | La tela cierra sobre la portada | Igual |
| 0,2 a 0,68 (0,4 en el teléfono) | La tela abre; entran el día (0,35) y la hora (0,45) cuando caben | La tela abre; el día y la hora empiezan a entrar hacia el 0,33 y están enteros hacia el 0,45 |
| 0,46 y 0,6 | El lugar y «11 DJs» (lo antes posible: si no caben, cuando caben) | Igual |
| 0,22 a 0,92 | Las bombillas, por pares del centro a los lados | Empiezan con la tela (0,22; antes 0,28) |
| Salida | El escenario sube con los rótulos encendidos y se enciende el borde | Igual |

`p18-quieto.mjs` mide, cada 10 px desde arriba hasta que acaba el tramo, la posición de la portada, la apertura, la opacidad de cada rótulo y de las bombillas, el escenario y el borde: el tramo más largo sin cambio mide 40 px en 1440 × 900, 10 en 1280 × 720, 20 en 390 × 844 y 10 en 375 × 667 y 320 × 568 (`quieto.txt`). La medida cuenta como novedad el 1 % de luz de una bombilla: a ojo, en la mesa, de `pin-1440-0.65` a `pin-1440-1` (unos 150 px) solo se encienden bombillas. Ese tramo sigue abierto.

### 2. El teléfono, sin fotogramas vacíos
- **m-02 era la salida, no la entrada.** Los rótulos se apagaban en los primeros 70 px de la subida (ronda 16) y quedaban 535 px de foto sin texto. Ahora suben con la sala y salen por arriba, bajo la cabecera, como cualquier texto.
- **El día y la hora entran con la apertura.** Antes los dos medían 262 y 269 px a 390 y solo cabían con la tela a 0,9 de apertura (0,45 del tramo). Ahora el día lleva líneas de 0,7 em (antes 1,6), la hora va a 26vw (antes 32) y la tela se recoge más en el teléfono (deja el 7 % a cada lado, antes el 10,5 %). Empiezan a entrar hacia el 0,33 del tramo (unos 130 px de scroll; antes, unos 280) y están enteros hacia el 0,45; la tela empieza a abrir en el 0,2. El hueco oscuro sin rótulos dura unos 40 px (`relevo-m-y0135` y `y0150`). No entran bajo la tela: `caben()` sigue mandando (`lona.txt`).

### 3. El paso de la sala al line-up
La foto y la tela acababan en recto contra el line-up (d-03, y≈447). El fundido que había (`.lona__sala::after`) quedaba debajo de los paños. Ahora el escenario tiene un borde (`.lona__borde`): los últimos 120 px se funden con la noche y la grieta de los cortes (variante c) queda en el borde, como entre las demás secciones. Se enciende en los primeros 70 px de la subida: durante el tramo fijo no oscurece la sala.

### 4. Volver al inicio, en el 404
Deshace el punto 8 de la ronda 17 en lo que tocaba la línea: «Volver al inicio» lleva el subrayado recto en reposo y al señalarlo se quiebra y se enciende, como los demás enlaces (`.enlace--fijo`, sin `.enlace--quebrado`). Sigue siendo un enlace y no una píldora.

### 5. El cambio de página, sin hueco de noche lisa
- **El hueco.** Lo que llevan las placas se apagaba en 0,16 s y las placas no se soltaban hasta los 0,38: de 300 a 400 ms con solo estrellas y la grieta. Ahora la página vieja se apaga de 0,06 a 0,30, rápido al principio, y las placas se sueltan a los 0,20: la vieja, a menos de un tercio de luz, se va mientras la nueva asoma por el hueco.
- **Las astillas.** El golpe separa las placas 10 px y por la rendija asomaban letras de la página nueva. La grieta lleva ahora una junta de noche (`.paso__junta`, 18 px, bajo la luz). Y las placas se sueltan de golpe y frenan (`power3.out`; antes `power3.inOut`): con el arranque lento el hueco pasaba varios fotogramas en unos pocos píxeles. La junta solo tapa los 10 px del golpe; no viaja con las placas. En `paso-d-ida-cont-0600ms` y `0650ms` la abertura ya es ancha y enseña la página nueva cortada por la grieta (caras, «JAVI BOSS», «DANY BP» y un trozo del título): es la apertura, no una rendija, y dura dos fotogramas de captura.
- **La isla que desaparecía** (cont-0100ms). El trozo que cruza se mostraba con la imagen sin decodificar y su primer fotograma salía vacío, con la esquirla de la copia ya oculta. Ahora la imagen se decodifica a la vez que se pinta (`decoding = 'sync'`) y la esquirla de la copia se oculta dos fotogramas después.
- **La isla cruza en 0,30 s** (antes 0,4) y llega cuando el hueco se abre. Pasa sobre el titular del 404, que ya está a un cuarto de luz (`paso-d-ida-cont-0550ms`): es el coste del solape y queda a la vista en la evidencia.
- **La salida es solo el golpe** (0,14 s, antes 0,18). El scroll vuelve con el cambio de DOM, 40 ms antes.
- El telón se va a los 867 a 871 ms en la ida en la mesa (antes 1086 a 1098), a los 817 a 823 en el teléfono (antes 1030 a 1039) y a los 755 a 764 en la vuelta (`paso-*-cont.txt`). Los huecos en frío y la compra entera se mantienen (tabla de abajo).

### 6. La compra gigante, a todo el ancho en el portátil
En pantallas bajas (`fin-justo`) la píldora se ceñía a su etiqueta: 784 px de 1184 a 1280 × 720 y 896 de 1270 a 1366 × 768. Ahora ocupa siempre el ancho de la columna; lo único que baja con `--fin-k` es la letra (y con ella el alto), y la raja sigue a la etiqueta (`--raja-x: calc(52% + 43% * k)`, que a k = 1 es el 95 % de siempre). La página sigue acabando en la fecha con la gigante entera (`fin.txt`, 18 tamaños).

### 7. Peso, primer pintado y scroll
- **Imágenes.** La lona y la sala ya iban en AVIF. La isla grande del cambio de página (139 KB) se pedía en la portada aunque nadie llegara del 404: ahora solo se pide en el 404 o si se llegó a la portada desde él. Los paños pasan de AVIF 58 a 48. Medido con `p18-pesos.mjs` (scroll hasta el final): 800 KB en la mesa (antes 1009) y 601 KB en el teléfono a DPR 3 (antes 815); los paños, de 216 y 220 KB a 146 cada uno (`pesos.txt`). La cifra de `audit.txt` (1510 KB de imágenes) no cambia porque no es lo que se descarga: suma, para cada `<img>`, su respaldo WebP de 1440 px o más, sin mirar los AVIF ni si la imagen se pide. El paño del teléfono a DPR 3 baja el de 1024 px: 512 se vería borroso a 565 px de ancho.
- **El FCP en frío de 1408 ms no es peso.** La portada termina de cargar a los 270 ms. En un Chrome recién abierto, una página con solo «hola» pinta a los 440 ms, el 404 a los 620 y la portada a los 1170 a 1280 (`p18-fcp.mjs`). La traza (`p18-traza-carga.mjs`, GPU de verdad) da 1260 ms de compilación de programas de la GPU antes del primer pintado, en 30 programas: los de la propia portada (degradados, texto con degradado, rectángulos redondeados, trazados). Ocultar todo lo que hay debajo de la portada no lo mueve. Es el mismo coste que la ronda 17 pagó antes en el 404; en la primera página de una sesión no hay dónde adelantarlo. Queda abierto.
- **Los 180 ms de scroll parado** son la salida del cambio de página (parado al pulsar, libre al cambiar el DOM), no la carga. Bajan a 142 a 151 ms con la salida de 0,14 s (`paso-scroll.txt`). Más corto no: el DOM nuevo no puede cambiar debajo del golpe sin que el golpe tropiece.

### Coreografía de la sala (por scroll)

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Paños | Lead | Con el tramo fijo | Cierran en el 18 %, abren del 20 % al 68 % (40 % en el teléfono) | Cierran acelerando y abren frenando | Carry: el scroll los lleva |
| Día y hora | Support | Cuando caben en la abertura | 70 px de scroll cada uno | Opacidad y 13 a 24 px de subida | Overlap con la apertura |
| Lugar y «11 DJs» | Support | 0,46 y 0,6, o cuando caben | 70 px | Igual | Llegan después, en orden de lectura |
| Bombillas | Decoration | 0,22 | Hasta el 0,92 | Solo opacidad, por pares | Llenan el final del tramo |
| Borde (fundido y grieta) | Decoration | Al empezar la subida | 70 px | Solo opacidad | Cose la sala con el line-up |

### Coreografía del cambio 404 → portada (entrada)

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Trozo de isla | Support | 0 | 0,30 s | Cruza y se completa | Llega cuando el hueco se abre |
| Lo que llevan las placas | Support | 0,06 s | 0,24 s | Se apaga, rápido al principio | Overlap con la apertura |
| Placas | Lead | 0,20 s | 0,40 s (la de abajo, 50 ms después) | Se sueltan de golpe y frenan | La página nueva ya está debajo |
| Luz de la grieta y junta | Decoration | 0,22 s | 0,30 s | Se apaga | La junta tapa la rendija mientras hay luz |

**Qué no se mueve.** La cabecera y la nieve en el cambio. Los rótulos de la sala en la salida: no se apagan, los lleva el escenario. La píldora gigante: solo cambia su letra en pantallas bajas.

### Feel check
- **La sala a 390 × 844**, despacio: la fecha y la hora tienen que llegar con la tela abriéndose, no después.
- **La ida 404 → portada** en un equipo real, a cámara lenta entre los 0,2 y los 0,5 s de la entrada: la vieja se va a media luz mientras la nueva asoma; que se lea como un solo gesto y no como dos páginas encima.
- **La subida de la sala** a 1440: el fundido y la grieta tienen que leerse como el corte de siempre.

### Técnico
Un reloj (el ticker de GSAP): la esquirla de la copia se oculta con un contador de vueltas del ticker; el borde iba en el ScrollTrigger de la salida. Solo `transform`, `opacity` y `clip-path`. Con movimiento reducido la sala está abierta, los rótulos a la vista y el borde fundido, sin grieta animada.

### Medido

| Medida | Antes (ronda 17) | Después |
| --- | --- | --- |
| Tramo fijo de la sala (recorrido / alto) | 0,83 H en la mesa, 0,73 en el teléfono | 0,48 H en los dos |
| Tramo más largo sin cambio en la sala | unos 410 px en la mesa, 280 en el teléfono | 40 px en la mesa, 20 en el teléfono |
| Día y hora en el teléfono, enteros (scroll desde el principio del tramo) | unos 280 px | unos 180 px |
| Rótulos en la subida (m-02) | apagados en 70 px | encendidos hasta salir por arriba |
| Telón fuera en la ida, mesa / teléfono | 1086 a 1098 / 1030 a 1039 ms | 867 a 871 / 817 a 823 ms |
| Primera ida 404 → portada en frío, Graphite, mesa / teléfono | 55 a 61 / 42 a 46 ms | 59 a 79 / 41 a 45 ms |
| Lo mismo, Graphite con caché, mesa | 62 a 64 ms | 57 a 66 ms |
| Lo mismo, Ganesh, mesa / teléfono | 64 a 73 / 56 a 71 ms | 64 a 75 / 55 a 64 ms |
| Lo mismo, SwiftShader, mesa / teléfono | 54 a 69 / 41 a 45 ms | 59 a 65 / 42 a 45 ms |
| Dos compras enteras a la vez en el cambio (mesa, ida) | 0 ms | 13 a 14 ms (un fotograma; el límite es 120) |
| Scroll parado al pulsar un enlace interno | 188 ms | 142 a 151 ms |
| Gigante a 1280 × 720 / 1366 × 768 | 784 / 896 px de ancho | 1184 / 1270 px (la columna entera) |
| Imágenes descargadas, mesa / teléfono DPR 3 | 1009 / 815 KB | 800 / 601 KB |
| FCP en frío (primera página de un Chrome nuevo) | 1408 ms | 1384 ms (página con solo «hola»: 440) |
| LCP móvil (inicio / 404) | 1,31 / 1,16 s | 1,37 / 1,16 s |
| CLS (inicio / 404) | 0 / 0,001 | 0 / 0,001 |
| FPS (mesa / teléfono) | 60 / 60 | 60 / 60 |
| axe / audit | 0 / 0 FAIL 0 WARN | 0 / 0 FAIL 0 WARN |
| Contraste | 127 filas, todas pasan | 127 filas, todas pasan |

Pasan el relevo (mesa y teléfono), el pin (4 tamaños), la lona (`lona.txt`: ningún rótulo bajo la tela, portada entera o apagada, nunca con la sala), la compra, el final de página (18 tamaños), las copas, la tinta (inicio y 404, 0 colisiones), el ancho, el teléfono, el salto, el hover, la vuelta desde el 404, los metadatos, la entrada, el aire, el aire del pie (16 px o más en los 10 tamaños) y las 12 navegaciones del cambio de página.

## Ronda 19 · Arreglos de la crítica de la pasada 17 (2026-12-21)

Notas de la pasada 17: landing-critico 7,9 (8/8/8/7) y Astra 7,6 (8/7/8/7). Once arreglos, por lo que suben la nota. Evidencia en `.shots/pasada19-vuelta/`.

### Qué cambia

1. **Line-up con un solo color.** Antes cada retrato traía el suyo: Dany BPM violeta, Javi Boss gris frío, Di Carlo turquesa pálido. Ahora los cuatro pasan por el mismo duotono (`.duotono` en site.css): la foto en grises con un poco más de contraste (`brightness(1.12) contrast(1.22)`), las luces multiplicadas por el blanco hielo `#e4f2ff` y las sombras levantadas con pantalla hacia el marino (90 % `--c-bg` con escarcha). Solo color: ni recorte, ni retoque, ni caras nuevas. `p19-caras.mjs` compara cada retrato renderizado con su foto fuente en la zona de la cara: Pearson de 0,987 a 0,996 y residuo medio de 4 a 7 sobre 255 tras un ajuste lineal (`caras.txt`). Compara con el mismo archivo servido, así que prueba que el CSS solo cambia el color; las fotos no se tocan (ningún cambio en `src/assets` ni en `public`). Difiere del método de la ronda 16 (`pasada16-vuelta/caras.txt`), que restaba píxel a píxel dos versiones del mismo archivo: aquí el color cambia a propósito y hace falta el ajuste.
2. **La flor del 404 en la mesa** ya no flota arriba a la derecha: sangra por el borde derecho (`top: 0; right: -20vw; width: min(110vw, 170svh)`) y pasa por detrás del titular, como en el teléfono. Se pinta a unos 877 px a 1440: `ESQUIRLA_SIZES` pasa de 30vw a 60vw en la mesa (antes bajaba un archivo de 432 px ampliado al doble; ahora 864 a 1440 y 1152 a 1920).
3. **«Y para comer…»** deja la grotesca de 63 px. Ahora va en la condensada, en mayúsculas, a `--t-l`, la voz de «COPAS A».
4. **Final de la mesa con un solo máximo.** El 4 € baja un 17 % (`clamp(10rem, min(35vw, 51.5svh), 43rem)`). Desde 1100 px la gigante se limita a `min(11cqi, 7.25rem)` de letra: 195 px de alto a 1440 (antes 239). La fecha del pie queda como la mayor escala. La raja de la gigante se coloca a la derecha de la etiqueta (`min(95%, 50% + 3.68em + hueco)`), sin meterse en la curva a 1100. La página sigue acabando en la fecha, con la gigante entera o fuera (`fin.txt`).
5. **Portada en reposo:** el filete de 1 px entre el titular y la franja de créditos y compra pasa a ser la grieta de las secciones (`.hero__grieta`, solo en la mesa): el mismo trazo, al mismo alto (`--grieta`) y recortado (`slice`) como allí. Las ramas se cortan cortas (`clip-path: inset(24% 0 26% 0)`): enteras quedaban a 5 px de «Caravaca de la Cruz», rozaban el contorno de la taquilla a 1440 y cruzaban los nombres por debajo de 1280.
6. **El relevo de la compra en la mesa** espera a que la lona empiece a tapar la zona de compra. `lona.compraHasta` sale de la geometría: el canto del paño derecho (x² del cierre) llega al borde derecho de `.hero__taquilla`. A 1440 pasa de 20 a 45 px de scroll, y la cuenta atrás sigue a la vista hasta entonces. Siempre hay una compra entera (`relevo.txt`).
7. **Píldora y gigante a la vez (no hecho como se pedía).** Ocultar la píldora con la gigante al 50 % deja el tramo del 50 al 100 % sin ninguna compra entera: es la regla que la ronda 13 quitó. Se mantiene la de la ronda 13 (la gigante manda solo entera). Con la gigante a 195 px de alto, el tramo con las dos a la vista baja a 1440 de 225 a 175 px, y el que se pedía quitar (gigante por encima del 50 %) de 5 a 4 pasos de 25 px (`compra.txt`). Si se quiere la regla del 50 %, hace falta aceptar un tramo sin compra entera.
8. **Teléfonos bajos (320 × 568, 375 × 667).** Donde los créditos empiezan tapados por la barra más de 40 px, la portada sigue en su sitio un tramo de lectura (`--lectura`: lo que falta más 80 px, como mucho 260) antes de que la lona cierre. A 320 y a 375 × 667 los créditos se leen de los 105 a los 240 px de scroll o más (antes, de 105 a 135). «Primera edición» y los nombres de arriba se apagan al llegar bajo la cabecera, en vez de quedar cortados por ella. La última fila de artistas queda por encima del degradado de la barra. A 390 × 844 el tramo no cambia (les faltan 3 px).
9. **Cambio de página más ligero.**
   - `lona.ts` mide todo antes de escribir: `caben()` agrupa escrituras, lecturas y restauración, y `--lectura` y la opacidad de los rótulos se escriben al final, solo si cambian.
   - `ui.ts`: la medida del final ya no corre dos veces (el refresh del motor la hace siempre) y no reescribe en `<html>` lo que ya vale lo mismo.
   - Resultado en la GPU de verdad: el segundo fotograma largo del cambio (forzado 44 a 53 ms en el FrameRequestCallback) desaparece. Queda solo el del intercambio, que es la primera maquetación de la página nueva (41 ms, 560 objetos). Hueco mayor en la ida en mesa (Graphite): de 59 a 79 ms a 43 a 48.
   - Los fotogramas largos «hacia los 215 ms» y «entre 1465 y 1722 ms» son del 404 antes del clic, no de la portada. El de ~215 ms es el primer pintado del propio 404 en un Chrome recién abierto (compilación de la GPU, unos 400 ms): sigue abierto. El de ~1,47 s es el precalentado de `calienta.ts`. Se probó repartirlo en tres tandas separadas 0,5 s: el fotograma más largo bajaba de ~330 a ~240 ms, pero el bloqueo total subía a ~635 ms y un clic a los 1,7 s del 404 pagaba 216 a 236 ms en el cambio (a los 2,1 s, 137 a 140). Se deja en una tanda: con ella el cambio se queda en 49 a 53 ms pulse cuando pulse quien visita.
10. **Pie a 667 × 375:** la reserva bajo la línea legal pasa de 100 a 72 px e Instagram baja de 6 a 22 px de la cabecera.
11. **`og:url` del 404:** fuera. Solo se emite en las páginas indexables.

12. **Encontrado al medir: la grieta de la portada con Ganesh.** El rasterizador anterior de Chrome tardaba ~90 ms más en el primer pintado de la portada por la grieta nueva (hueco de 155 a 165 ms en la ida, frente a 70). No era un programa por compilar: una muestra en el precalentado no lo arreglaba. Con su propia capa (`will-change: transform` en `.hero__grieta`, 56 px de alto) vuelve a 73 a 74 ms.
13. **Abierto: el teléfono apaisado (667 × 375).** El tramo de lectura llega a su tope (260 px) y la lona cierra con el cartel a medias: los créditos de la portada no llegan a leerse en esa postura (la sala lleva fecha, hora y lugar). Con menos lectura la lona cerraría antes; se deja así.
### Medido

| Medida | Antes (ronda 18) | Después |
| --- | --- | --- |
| Retratos del line-up | tres tintes (violeta, gris frío, turquesa) | un duotono; Pearson con la fuente en la cara 0,987 a 0,996 |
| Gigante a 1440 / 1280 × 720 (alto) | 239 / 152 px | 195 / 143 px |
| Flor del 404 a 1440 (archivo / pintada) | 432 / 877 px | 864 / 877 px |
| Relevo de la compra a 1440 | a los 20 px | a los 45 px |
| Píldora y gigante a la vez a 1440 | 3035 a 3235 (225 px), 5 pasos por encima del 50 % | 2950 a 3100 (175 px), 4 pasos |
| Créditos legibles a 320 × 568 y 375 × 667 | de 105 a 135 px de scroll | de 105 a 240 px o más |
| Reserva bajo el pie a 667 × 375 / Instagram bajo la cabecera | 100 px / 6 px | 72 px / 22 px |
| Fotograma forzado tras el cambio (FrameRequestCallback) | 44 a 53 ms | ninguno (2 ms) |
| Ida 404 → portada en frío, Graphite, mesa / teléfono | 59 a 79 / 41 a 45 ms | 43 a 48 / 41 a 43 ms |
| Lo mismo, Graphite con caché, mesa | 57 a 66 ms | 44 a 50 ms |
| Lo mismo, Ganesh, mesa / teléfono | 64 a 75 / 55 a 64 ms | 73 a 74 / 55 a 73 ms (sin la capa de la grieta, 155 a 165 en mesa) |
| Lo mismo, SwiftShader, mesa / teléfono | 59 a 65 / 42 a 45 ms | 49 a 50 / 43 a 46 ms |
| Tramo más largo de la sala sin cambio (`quieto.txt`) | 40 px | 30 px |
| Precalentado del 404 | un fotograma de 307 a 393 ms | igual (probado en tres tandas y descartado) |
| Primer pintado del 404 en un Chrome nuevo | 400 a 428 ms | 398 a 417 ms (abierto) |
| og:url en el 404 | «/404/» | no se emite |
| LCP móvil (inicio / 404) | 1,37 / 1,16 s | 1,34 / 1,16 s |
| CLS (inicio / 404) | 0 / 0,001 | 0 / 0,001 |
| FPS (mesa / teléfono) | 60 / 60 | 60 / 60 |
| axe / audit | 0 / 0 FAIL 0 WARN | 0 / 0 FAIL 0 WARN |
| Contraste | 127 filas, todas pasan | 127 filas, todas pasan |

Pasan el relevo (mesa y teléfono), el pin (4 tamaños), la lona (`lona.txt`), la compra (ningún tramo sin compra entera ni con la gigante a medias y sola), el final de página (18 tamaños), las copas, la tinta (inicio y 404), el ancho, el teléfono, el salto, el hover, la vuelta desde el 404, los metadatos, la entrada, el aire, el aire del pie y las 12 navegaciones del cambio de página.

## Ronda 20

Notas de la pasada 18: el crítico dio 7,65 y Astra 7,75 (Responsive, 7). Los arreglos van de la nota más baja a la más alta.

**Teléfono apaisado (500 px de alto o menos).** Usa la composición de la mesa:
- los cuatro retratos en una fila a un 40 % del alto (`--kc: 40svh / 450`, en cualquier apaisado de 500 px o menos);
- el rótulo, la fecha y el lugar dentro de la primera pantalla;
- la compra en la cabecera, porque la barra fija desaparece;
- la lona de la mesa, con la carpa recortada y sin aplastar.

La consulta es la misma en `site.css`, `lona.css`, `lona.ts`, `Lona.astro` y `hero-img.ts` (el montaje ancho): `(orientation: landscape) and (max-height: 500px)`. La composición de teléfono se queda para el teléfono de pie y para los apaisados de más de 500 px de alto.

También en el apaisado la portada se queda fija durante todo el tramo de lectura (`lona.ts`, `corto`), así que los créditos se leen antes de que cierre la tela. Otros cambios:
- por debajo de 700 px de ancho, los siete van en su propia fila y la compra debajo;
- las partes del lugar no se parten por dentro;
- el pie acaba en la línea legal, sin el hueco de la barra.

**Copas.**
- El 4 € baja otro 10 %: `clamp(9rem, min(31.5vw, 46.4svh), 38.75rem)`.
- La frase de la comida cuelga de la altura de mayúscula de «Copas a». Las dos cajas se recortan con `text-box: trim-start cap alphabetic`. Sin `text-box` (Firefox), lo hace un margen calculado con las medidas de Anton.
- La frase llena la columna de la derecha a `clamp(2rem, min(6.6vw, 10.4svh), 7rem)`, en tres o cuatro líneas.
- En el teléfono también va en la condensada, en mayúsculas.

**Fecha del pie.** Un 10 % menor (12,8 vw, hasta 14,4 rem), para dar más aire bajo Instagram. La página sigue acabando en ella.

**Cortes.** Quedan tres: la T del rótulo, el 0 de 19:30 (en El día y en la lona) y el 0 de 2027. Los tres tienen el mismo gesto:
- el trozo se aparta en horizontal `clamp(4px, 0.03em, 6px)` (en el rótulo, en unidades del dibujo: 12 en el teléfono de pie, 9 en el apaisado, donde el rótulo se pinta a media escala, y 5,5 en la mesa);
- se levanta 0,4 grados desde el pie de su grieta (`transform-origin: var(--pie) 100%`), así que nunca baja de la línea de base.

El € de las copas y la O de «DERRETIDO» ya no van partidos.

Las cifras se parten al llegar al 82 % de la pantalla, con `clamp()` en el disparo: si la página acaba antes (el 2027 del pie a 390 × 844 se quedaba justo en esa línea y no se partía), el disparo pasa al final del scroll.

**Portada en la mesa.** Pasa de cuatro pisos a dos grupos:
- el rótulo, con NAVARES pegado debajo (14 k);
- aire (36 k);
- la fecha, más grande (46 k), con el lugar justo debajo (8 k) en una línea más pequeña (15 k, con un mínimo de 14 px).

Los datos no cambian.

**404.**
- La esquirla se mueve un 8 % del ancho a la derecha (`right: -28vw`).
- Detrás del final de la primera línea del titular va una sombra de noche: `.derretida__sombra`, un elemento aparte en la celda del titular, por debajo de él, con un degradado radial.
- La sombra no viaja en las placas del cambio de página.
- El contraste del titular se midió en siete tamaños (`.shots/pasada20-vuelta/contraste.md`).
- Coste: el primer pintado del 404 en frío con Graphite sube unos 100 ms. Esto se mantiene igual con un degradado lineal o radial, ancho o pequeño, y dentro o fuera del titular. Sin la sombra, «SE» no pasa contraste a 1280 × 800, 1280 × 720 ni 1440 × 900 (P5 de 1,95 a 2,25), y con la flor a −33 vw sigue sin pasar a 1280 × 800 ni a 1440 × 900.

**Relevo de la compra.** Ya no salta. La compra recorre el camino entre el cartel y la cabecera (0,55 s, power2.inOut, solo transform), siempre por encima de la banda (`ui.ts`).
- Al subir, la de la cabecera aparece en el sitio y al tamaño de la del cartel, y sube.
- Al bajar, la de la cabecera baja hasta el sitio de la del cartel y, al llegar, se cambian.
- Si el sentido se invierte a mitad de camino, la compra sigue desde donde va.
- No hay vuelo con movimiento reducido, ni con las placas del cambio de página, ni en el arranque.

En el cambio de página, la copia de la portada ya no lleva la compra del cartel. La de la cabecera aparece en ese mismo fotograma, así que nunca se ven dos.

**Frío.** Los haces y el precalentado del 404 arrancan en el primer momento libre del hilo (`enLibre`: `requestIdleCallback` con un tope de 1 s); la nieve ya lo hacía. El fotograma del precalentado no cambia: el hilo ya está libre a 1,4 s, así que sigue rondando los 1,47 s. Queda abierto.

**Enlace de salto.** Es el primer elemento enfocable y apunta a `<main id="main">`. El `skipLinkFirst: false` de shoot sale de su expresión regular: busca «skip», «#main» o «#content» en el texto visible, y «Saltar al contenido» no coincide. No se cambia el texto ni se añade texto oculto para el script.

**Abierto tras la vuelta final.**
- En la primera bajada desde arriba hay un fotograma de 220 a 250 ms, con GPU y sin ella, justo cuando arranca el vuelo de la compra. Por eso la compra salta en esa primera bajada. No hay script dentro. No es el vuelo: sigue igual sin la compra de la cabecera. Es el primer pintado del techo de la lona (`.lona__techo`, una máscara en degradado sobre una capa grande): con el techo oculto, el fotograma baja a 82 ms.
- La sombra del titular del 404 hace que el 404 tarde unos 100 ms más en pintarse la primera vez.
- Ganesh: la ida a 1440 tarda de 75 a 85 ms.

## Ronda 21

Notas de la pasada 19: el crítico dio 7,3 (7/8/7/7) y Astra 7,75 (Animaciones, 7). Vicente decide que la píldora y la gigante pueden verse juntas antes que dejar un tramo sin compra entera; eso no se toca.

**El salto de la compra en la primera bajada.** La traza de Chrome (Graphite sobre Dawn) lo pone en la GPU: la primera vez que la página dibuja dos degradados de la lona, la GPU compila sus programas.
- Las bombillas del techo: degradado radial de cinco paradas en modo screen, ~220 ms.
- El filo de luz entre los paños: el mismo tipo de degradado con opacidad parcial (`BlendCompose[RadialGradient8, AlphaOnlyPaintColor, SrcIn]`), ~125 ms.

Ese fotograma caía en pleno vuelo y la compra saltaba 505 px. Ahora `lona.ts` precalienta: a los 1,2 s, en el primer momento libre y con la portada quieta, pone `.is-calienta` en la lona durante medio segundo. La sala con las bombillas encendidas, los paños en su sitio y el filo a media opacidad se pintan al 0,4 % (`lona.css`) y los programas quedan compilados. Las fotos de la sala y de los paños se pintan solo en una tira de 4 px (`clip-path` en el `img`): enteras contaban como el elemento más grande pintado y subían el LCP del teléfono de 1,4 a 4,4 s. Si bajas la lona fuera de la pantalla, la recortas entera o la encoges, vuelven los fotogramas de 120–220 ms: la GPU no dibuja lo que no se ve. Si llega el scroll antes, la clase se quita en ese mismo fotograma. El tirón de la compilación sigue existiendo, pero cae con la página quieta.

Con las bombillas o el filo a opacidad 1 el tirón sigue: falta el programa del degradado multiplicado por un alfa parcial. Lo comprobé quitando piezas con CSS inyectado y leyendo la etiqueta de cada programa en la traza.

**Una sola voz para la compra.** Las cuatro píldoras (cabecera, barra del teléfono, portada y cierre) van en la condensada, en mayúsculas, peso 400; solo cambia el tamaño (la de la cabecera y la de la barra, 18 px). En el vuelo entre el cartel y la cabecera ya no cambia la letra.

**La lona no corta texto.** Los créditos de la portada («Y con», los siete nombres y las partes del lugar) se apagan cuando el canto de la tela les llega a 48 px, y del todo a 8 px (`lona.ts`, `antesDeTela`). `antesDeTela` mide la caja del texto con un Range. Un texto a menos de 48 px del borde no se apaga en reposo: empieza con el primer px de tela. La compra de la portada sale 96 px antes de que llegue el canto, para no volar por encima de la cuerda.

**El titular del 404.** Fuera la sombra de la ronda 20. En la mesa, el titular y su caja se ciñen para acabar antes de la flor: `font-size: clamp(3.2rem, max(12.68vw, 22vw - 14.4svh) - 22px, 11rem)` y `max-width: 5.95em`. La cuenta sale de dónde asoma la flor (1,28 · ancho − 0,493 · su ancho) y de lo que mide la primera línea (5,87 em). De 1024 a 1440, «SE» acaba a 68–78 px de la flor y «DERRETIDO» a 53–57 px (`flor.txt`).

**Teléfono apaisado.**
- Arriba, una franja de 64 px para la navegación: ni la pausa ni la compra tocan los retratos.
- El cartel mide `min(40svh, max(100svh − 239px, 30svh))` y se deshace en la noche por los lados y por arriba.
- La fila de créditos empieza después de la primera pantalla y la portada mide una pantalla más esa fila (`--cred`).
- A 340 px de alto o menos, el lugar también baja con ella.
- La primera pantalla tiene la compra entera en la cabecera.

**El horario.** En la mesa, sin filetes entre las dos horas. Las une la grieta: baja desde debajo de «14:00» y entra en el cero de las 19:30, donde la hora se parte. Con movimiento, la grieta se abre de arriba abajo en 0,36 s y el cero se parte al llegar (0,3 s después): primero la Tapa, después la carpa. En el teléfono la grieta no aparece: ahí el texto de la Tapa va entre las dos horas.

**Detalles.**
- Copas en el teléfono: interlineado 1,18 (a 375 la coma de «BOCADILLOS,» quedaba a 0,8 px de la U).
- «Volver al inicio» lleva una flecha hacia atrás que salta 0,45 em a la izquierda al señalarlo, con el teclado o al pulsar.
- `main#main` ya tenía `tabindex="-1"`.

## Ronda 22

Notas de la pasada 20: el crítico dio 7,5 (7,5 en las cuatro) y Astra 7,6 (8/7/8/7). Objetivo, 8.

**Atrás desde el 404 a media página.** La cabecera volvía sin fondo y sin compra. La causa era un error de la ronda 21: en `lona.ts` el ScrollTrigger de la lona llamaba a `enfria()` antes de que existiera. Al cargar a media página (atrás desde el 404, una recarga, `/#lineup`) su `onUpdate` corre al crearse, lanzaba el error y el arranque se cortaba: ni `cabecera()` ni `is-loaded`. Ahora `enfria` va antes del ScrollTrigger. `p22-vuelta.mjs` comprueba los tres casos: cabecera con fondo, la compra en la cabecera, una compra entera y ningún error.

**Fotogramas largos.**
- El filo de luz entre los paños va en su propia capa (`will-change: opacity`): la opacidad la pone el compositor y el degradado se pinta entero. Con la opacidad dentro del pintado la GPU compilaba el programa del degradado por un alfa parcial, ~120 ms, y el precalentado de la portada lo pagaba a los 1,4 s de llegar: era el hueco de 127–139 ms de la ida en frío.
- El precalentado sigue siendo uno, a los 1,2 s y con la portada quieta (sala, paños y filo). Probé a repartirlo en tres fotogramas: el filo solo seguía costando ~120 ms, y sin el precalentado la primera bajada vuelve a 220–280 ms.
- Ida en frío 404 → portada, hueco de rAF mayor: de 127–139 ms a 51–65 ms (SwiftShader y GPU, 1440 y 390). Primera bajada a 1440: 4 de 6 bajadas sin fotogramas de más de 50 ms; las otras dos, 58–78 ms.
- Abierto: a 667 × 375 la primera bajada tiene dos fotogramas de ~100–114 ms. Es el precio del destino que sigue al cartel (abajo): con el destino fijo de la ronda 21 salían limpias (A/B, tres de tres). En los fotogramas el hilo no hace nada (sin scripts, `renderStart` a ~100 ms): espera a la GPU. No llegué a leer qué programa compila.
- Abierto: en el 404 en frío siguen los fotogramas de su carga (150–230 ms al empezar y ~415 ms a los 0,2 s) y el de su precalentado (`calienta.ts`, ~300–335 ms a los 1,47 s). No los toqué esta ronda.

**Una compra que no salta en el relevo.** Mientras la compra baja de la cabecera al cartel (0,55 s), su destino sigue al cartel: la portada sube con el scroll durante su lectura (es sticky con `top: -lectura`), y el desplazamiento sale de `scrollY`, sin medir cajas en cada fotograma. Mayor salto a 667 × 375: de 74–75 px a 9 px, con GPU y sin ella.

**Teléfono apaisado bajo.** Con 360 px de alto o menos, la cabecera deja «Line-up» y «El día» y la pausa va junto a la marca: a 568 × 320, de 2 a 104 px entre la pausa y la compra. Los rótulos del cartel no bajan de 12 px; a 568 × 320 «JAVI BOSS» y «DANY BPM» quedan a 7 px uno de otro.

**Copas y Entradas.** En la mesa, la frase de la comida baja de 94 a ~58 px (`clamp(1.75rem, min(4vw, 6.4svh), 4.5rem)`) y el titular de Entradas sube de 48 a ~64 (`clamp(2.25rem, 1.3rem + 3vw, 4.5rem)`). La escala sube hacia la compra. El 4 € no cambia.

**La fecha del pie.** Por encima de 1440 crece hasta llenar la columna, como la gigante, con tope en 19 rem: `min(100cqi / 6.12, clamp(2.6rem, 12.8vw + max(0px, (100vw - 1440px) * 0.25), 19rem))`. El texto mide 6,09 em; `.pie .rejilla` es el contenedor. A 1920 acaba a 9 px del borde de la columna (antes, a 421).

**La rendija de la lona.** Además de los créditos, ahora el rótulo, NAVARES, la fecha, la edición y los nombres del cartel se apagan entre 48 y 8 px antes de que llegue el canto de la tela. Por la rendija ya no se ven «ER», «AVARE» ni «IE 2027».

**El 404 en el teléfono.**
- La caja del titular se ciñe a la primera línea (`max-width: 5.95em`) en todos los anchos.
- En el teléfono de pie la esquirla se coloca desde abajo, donde empieza el titular, y encoge en un teléfono bajo para no meterse bajo la cabecera: `--w: min(250vw, 120svh, (100svh - 485px) / 0.404)` y `top: calc(100svh - 425px - 0.404 * var(--w))`. La punta de la flor queda ~40 px por encima de «ESTA».
- En la tableta de pie, interlineado 0,95 (antes 0,92).

**Las grietas entre secciones.** Ya no son el mismo trazo. Se abren cada vez más hacia la venta: la de después del line-up se separa del eje un 55 %, la de antes de las copas como siempre y la de antes de Entradas un 145 % (`APERTURA` en `src/data/grieta.ts`). Los fondos de hielo se recortan por el mismo trazo, y las puntas de las ramas se quedan dentro de la caja de 56 (de 1 a 55): no se cortan en recto. El borde de la lona usa la `c`.

## Ronda 23

Dos datos nuevos de Vicente y la lista del crítico de la pasada 21 (7,55: 7,5/7,5/7,5/8).

**Los autobuses.** En El día, bajo la fila de las 19:30 («En la Carpa Festera de Navares»), va un enlace secundario: «Autobuses de ida y vuelta: grupo de WhatsApp». Es el mismo `.enlace` que «Ir a la web de la Tapa» en la fila de las 14:00, con su flecha hacia fuera. Se abre en otra pestaña (`target="_blank" rel="noopener"`) y lo dice a los lectores de pantalla con un texto oculto. Sin horarios, paradas, precios ni número de autobuses (no están en el brief). La compra sigue siendo la única píldora.

**La web de la Tapa.** `TAPA_URL` es `https://fiestadelatapanavares.es/`. No queda ninguna referencia a `invierno.2027` en `src/` ni en `dist/` (metadatos y JSON-LD incluidos).

**Copas en la mesa.** La frase de la comida se apoya abajo (`align-items: last baseline`): su última línea comparte línea de base con el «4 €». La columna de la derecha ya no queda vacía bajo la frase. La prueba de aire medía la caja de la línea del «4 €», que lleva ~0,33 em de descendente sin tinta; ahora mide la línea de base: a 1440, 84 px hasta la grieta (antes salía −69).

**El 404 en la tableta de pie (768-1023).** Hereda la composición del teléfono: la esquirla se coloca desde abajo, con la punta 50-56 px por encima del titular (antes, ~370 px de vacío). Lo que va del titular hacia abajo mide 2,4 veces su cuerpo más 245 px; de ahí sale el sitio de la esquirla.

**El line-up desde 768.** La composición de la mesa (el retrato en el marco a la izquierda y los once nombres a la derecha) empieza en 768 px y no en 900. A 768 × 1024 ya no queda medio ancho vacío y la barra de compra no tapa el nombre. Los botones de los nombres y los `sizes` de las fotos siguen el mismo corte.

**El cambio de retrato pasa por la grieta.** La grieta del nombre que se pone cruza el retrato a su misma altura (entre el 15 y el 85 % del marco), con el trazo y el espejo de esa fila. El retrato que se va se parte por ella en dos mitades, que son copias suyas recortadas y desplazadas: la cara no se escala ni se deforma. El nuevo entra por la grieta como una franja que se abre hasta cubrirlo todo.

| Pieza | Papel | Empieza | Dura | Movimiento | Relación |
|---|---|---|---|---|---|
| Retrato nuevo | Protagonista | 0 | 0,9 s, expo.out | franja que se abre desde la grieta (clip-path) | — |
| Mitad de arriba del viejo | Apoyo | 0 | la misma | sube al 35 % de la apertura y se apaga | a la vez, siempre detrás de la franja |
| Mitad de abajo del viejo | Apoyo | 0 | la misma | baja al 35 % y se apaga | a la vez |
| Grieta de la fila | Apoyo | 0 | 0,5 s (CSS, la de antes) | se dibuja bajo el nombre | a la vez |

Un solo valor (lo abierto de la franja) en el reloj de GSAP. Las mitades se recortan también por el borde del marco: lo que se aparta se esconde tras él. Si llega otro cambio a medio camino, el anterior se corta, se quitan las mitades y el nuevo parte del retrato que entraba. Con movimiento reducido queda la cortinilla de CSS.

**Sin tirones en la bajada a 667 × 375.** A ese tamaño la compra empieza a bajar hacia el cartel, el scroll la adelanta y vuelve a la cabecera a medio camino. Siguiendo al cartel desde el primer fotograma, ese giro daba 100-114 ms (GPU real). Con el destino fijo no los daba, pero la compra saltaba 75 px al cambiarse. Las pruebas: con un desplazamiento constante de 20 o 40 px, limpio; con 75, 110 ms; con 75 repartido a lo largo del vuelo, limpio. Leer `scrollY` no cuesta nada. Pesa por dónde va la compra en el momento del giro, no el destino ni la lectura. La tercera vía: la compra sigue al cartel con peso p (desplazamiento · p², no · p). Llega al mismo sitio, sin salto, y en la primera mitad del vuelo va casi por el camino fijo. Medido: ningún fotograma de más de 50 ms en 5 de 5 bajadas con GPU (antes, 5 de 5 con 100-114 ms). No sé qué programa de la GPU se compila en ese giro; lo dejo medido y no explicado.

**La nieve, en pasos.** El arranque era una sola tarea de 150-195 ms en la portada en frío: crear el contexto, compilar y enlazar los shaders y montar la malla. Ahora va en pasos, uno por tick del reloj de GSAP. La compilación no bloquea: el enlazado se lanza con `KHR_parallel_shader_compile`, se espera 0,4 s sin preguntar (la pregunta es síncrona con la GPU y, si aún compila, espera) y el programa se enlaza después con los mismos fuentes, que el driver ya tiene. Crear el contexto es una sola llamada que espera a la GPU: a los 0,4 s del primer pintado costaba 89-197 ms porque la GPU seguía compilando el primer pintado y el precalentado. La nieve arranca 1,2 s después del primer pintado y el contexto cuesta 11-14 ms. En 12 cargas en frío (portada y 404, 1440 y 390) no queda ningún script de más de 50 ms después del primer segundo.

**Lo que no se puede trocear.** El fotograma de 360-430 ms a los ~200 ms de cargar el 404 en frío no es la nieve: sale igual con movimiento reducido (sin nieve) y con todo el `body` oculto. La traza lo sitúa en el proceso de la GPU, que entre los 181 y los 521 ms compila para `BrowserRasterWorker` (lo que dibuja el propio navegador recién abierto) antes de rasterizar la página. Una página mínima no lo tiene porque su primer pintado llega antes. No hay script de la página en ese fotograma. El precalentado del 404 (`calienta.ts`, ~310 ms a los 1,47 s) se queda en una tanda: la ronda 19 midió que en tres tandas el bloqueo total sube a ~635 ms y la ida vuelve a pagar.

**Pie a 1920.** La cursiva de la fecha sale de su caja: empieza 0,067 em dentro y acaba 0,067 em fuera. El tope pasa de `100cqi / 6.12` a `100cqi / 6.34`, y la tinta deja el mismo margen a los dos lados: a 1920, 67 y 67 px (antes, 68 y 2).

**320 × 568 y 390 × 664.** El lugar de la portada baja un punto en el teléfono bajo (`max(0.875rem, 15 · k)`, interlineado 1,3). «Carpa Festera de Navares, Caravaca de la Cruz» queda entero sobre la barra en los seis teléfonos de la prueba. «Y con» sigue detrás de la barra en los bajos, como estaba decidido.

### Ronda 23, segunda parte

**La etiqueta de los autobuses.** Ahora dice «Autobuses de ida y vuelta: WhatsApp». Con «grupo de WhatsApp» se partía en dos líneas a 390 y la flecha quedaba sola debajo. Así cabe en una línea desde 320 (288 px de 288). «Grupo de WhatsApp; se abre en otra pestaña» lo leen los lectores de pantalla.

**Dónde está la carpa.** La fila de las 19:30 dice «En la Carpa Festera, en el Salón Social de Navares.». Debajo van dos enlaces secundarios, cada uno en una línea a 320: «Cómo llegar al Salón Social», con el mapa de Google, y el de los autobuses. Los dos se abren en otra pestaña (`rel="noopener"`). El texto oculto del mapa nombra la Carpa Festera para quien no ve la línea de encima. No hay calle ni código postal: el brief no los da.

**El pie.** Instagram (@fiestasnavares) y Facebook (Fiestas Navares) van juntos, con la misma etiqueta y el mismo enlace secundario. Desde 768 están uno al lado del otro; en el teléfono, uno debajo del otro. La línea legal suma «Web hecha por Vicente Marín», con el nombre enlazado a su Instagram, entre el texto legal y «Volver arriba». La 404 no tiene pie y no lleva el crédito. La holgura del final de página (`--pie-extra`) se aplica ahora al bloque de las dos redes.

**Buscadores.**
- Título: «Navares Winter Fest · 9 de enero de 2027 · DJs y entradas».
- Descripción, 155 caracteres: fecha, hora, los cuatro cabezas de cartel y «7 DJs más», la Carpa Festera de Navares y Caravaca de la Cruz, y la compra en Fourvenues.
- `/` lleva `robots` index, follow, canonical, `hreflang` es y x-default, `og:url` y `og:locale` es_ES. La 404 lleva noindex, follow, sin canonical ni `og:url`.
- El sitemap solo tiene `/`, con la URL de producción y `lastmod`, la fecha de cada build. robots.txt apunta al sitemap.
- El JSON-LD `MusicEvent` añade:
  - `inLanguage` es;
  - el lugar «Carpa Festera, Salón Social de Navares», con dirección (Navares, Región de Murcia, ES), `containedInPlace` Caravaca de la Cruz y `hasMap`;
  - quién organiza: Peñas de Navares, con su web y las dos redes en `sameAs`.
- El JSON-LD ya tenía los 11 DJs y la oferta de Fourvenues (InStock, sin precio). Sigue sin `endDate`: la hora de cierre no se publica.
- La verificación de Search Console llega con el código de Vicente.

**El arranque de la lona en el teléfono.** Vicente vio un tirón en su teléfono al empezar a bajar. Lo medí a 390 × 844 y a 360 × 640: DPR 3, CPU 4x más lenta, GPU real y SwiftShader, primera bajada con un dedo de verdad (eventos táctiles). Medí en frío y recargando con la página 120 px más abajo.

El precalentado sí corría antes del dedo, en frío y con el dedo a los 3 s. Los fotogramas largos que quedaban (60-90 ms) no tenían script. La traza los pone en la GPU, en dos sitios.

1. **Las grietas del line-up.** Cada nombre tenía su grieta recortada con `clip-path` hasta activarse. Al entrar el line-up en pantalla, la GPU compilaba los programas de máscara de esos recortes y rasterizaba las cuatro grietas de golpe: ~85 ms. Ahora la grieta se descubre con dos `translate`. La caja tiene `overflow: clip`, un recorte recto sin máscara, y entra desde la izquierda; la grieta, dentro, se mueve lo mismo hacia la derecha. La grieta queda quieta y la ventana que la deja ver avanza: sigue descubriéndose, no se estira. Un `scale` la estiraba.
2. **Los rótulos de la sala.** La fecha, la hora, el lugar y el titular están dentro de la sala, pero el precalentado no los encendía. Sus placas (una sombra desenfocada sobre una píldora) y su sombra de texto son máscaras desenfocadas. La GPU compilaba sus programas (~35-43 ms cada uno) al aparecer la fecha: 60-72 ms. Ahora el precalentado también los enciende, al 0,4 % como el resto.
3. **Recargando con la página bajada.** El precalentado no corría si `scrollY > 0`. Ahora corre siempre que la lona no haya empezado: al 0,4 % no se ve, y las capturas con la clase y sin ella son iguales a 120 px. Si la sala ya está a la vista, que a 390 × 844 pasa desde unos 100 px, la sala no se toca. En su lugar se pintan un momento las muestras sueltas del 404 (`calienta.ts`): 12 px al 0,4 % en una esquina, con la placa de noche y la sombra de texto añadidas. Antes, esa bajada daba 58-72 ms; ahora, ninguno de más de 50 en 5 de 5.

La tabla de la ronda pasa a ser esta:

| Pieza | Papel | Empieza | Dura | Movimiento | Relación |
|---|---|---|---|---|---|
| Grieta de la fila | Apoyo | 0 | 0,5 s, la curva del crujido | se descubre desde la izquierda (dos `translate` y un recorte recto) | a la vez que el retrato |

**Medido**, primera bajada con el dedo a los 3 s, CPU 4x, cinco veces por caso:
- antes: 82-139 ms en todas;
- ahora: 38 de 40 bajadas sin ningún fotograma de más de 50 ms, y las otras dos, a 360 × 640 en frío, con uno de 53 y otro de 60.

Los datos están en `.shots/pasada23-vuelta/loaf-movil-*.txt`.

**Lo que queda abierto en el teléfono.** Con el dedo antes de ~1,5 s de la carga, el precalentado aún no ha corrido. Esa primera bajada compila los degradados de la lona durante el gesto: el cónico de los haces (~220 ms) y el radial de las bombillas (~105 y ~225 ms). Salen fotogramas de 230-360 ms. Probé dos arreglos:
- adelantar el precalentado (0,3 s): no llega antes, porque lo retrasan la espera a la tipografía y el primer momento libre;
- forzarlo desde el primer pintado: suma su compilación a la de la carga y sale un fotograma de ~1,1 s.

Lo dejé como estaba (1,2 s y el primer momento libre). Quitarlo del todo exige que la lona use los mismos programas que la portada: el haz como imagen, las bombillas con 4 paradas y sin girar. Eso cambia el dibujo y lo tiene que decidir Vicente. Las medidas son de una GPU de escritorio con la CPU 4x más lenta, no de un teléfono. Falta que Vicente lo confirme en el suyo.

**Correcciones a lo de arriba, tras repetir las medidas con el build final.**
- **Las muestras sueltas** solo se pintan si la lona está en marcha (0 < `anterior` < 1). Al recargar pasada la lona (en el line-up o más abajo) costaban un fotograma de ~250 ms a 1,1 s de la carga, para una lona que bajando ya no se abre; ahora no se pintan. Recargando a 120 px a 390 × 844 sí se pintan: cuestan un fotograma de ~150 ms con la página quieta, a 1,1 s de la carga, y a cambio la primera bajada sale limpia. Es el mismo trato que hace el precalentado de la sala.
- **«No se ve» vale para las muestras, no para el precalentado de la sala.** Lo comprobé recargando en cada posición y capturando con el flujo real, con la nieve, los haces y la isla ocultos:
  - las muestras: 1-2 niveles de diferencia, nada que se vea;
  - la captura tomada durante el precalentado de la sala: hasta 141 niveles en los bordes de la portada a 390 × 844 y 46 a 360 × 640, también arriba del todo. Sin la clase, la misma captura da 0.
  - Quitando por separado la sala, los paños, el filo, las fotos y los rótulos, la diferencia sigue.

  Viene de la ronda 21, porque arriba del todo ya pasaba. Puede que solo sea el fotograma que la captura fuerza mientras la GPU compila, pero no lo he podido separar. Hay que mirarlo en el teléfono.
- **La etiqueta de los autobuses es «Autobuses ida y vuelta: WhatsApp».** «Autobuses de ida y vuelta: WhatsApp» también se partía a 320. Lo vi contando las líneas del texto con un `Range` (`p23-fin-320.mjs`): la medida de antes era la de la caja, que no lo detecta. Ahora mide 251 px más la flecha, en una columna de 288. Los lectores de pantalla oyen «grupo de WhatsApp de los autobuses de ida y vuelta; se abre en otra pestaña».
- **El final de la página a 320 × 568.** Al llegar abajo, la gigante queda por encima, la barra no se aparta y tapaba la última línea del pie. «Volver arriba» ya quedaba tapado antes del crédito. Hice dos cambios:
  - el hueco del pie para la barra se quita desde 600 px de alto, antes desde 560;
  - en el teléfono estrecho, la separación de la línea legal baja a 1 rem, y el crédito y «Volver arriba» caben en la misma línea.

  A 320 × 568, 360 × 640 y 390 × 844, con movimiento y sin él, los dos quedan a la vista y se pueden pulsar.
- **Las cifras del «después» varían de una tanda a otra.** En la segunda tanda de 40 bajadas, 30 salen limpias y las otras 10 tienen un fotograma de 50-57 ms, y uno de 69. Antes salían 82-139 ms en todas.

## Ronda 24

La lista de los dos críticos ciegos de la pasada 22 (7,5 y 7,6). La evidencia está en `.shots/pasada24-vuelta/`.

**El primer gesto temprano en el teléfono.** Con el dedo a los 0,8 s de la carga, la primera bajada compilaba los degradados de la lona mientras el dedo se movía. Cada programa de la GPU tardaba 100-225 ms: el cónico de los haces, los radiales de las bombillas, el lineal de la sombra del paño y el del filo. Salían fotogramas de 180-364 ms. Hice cuatro cambios:
- **Los degradados de la lona son imágenes.** Los haces (cian, ámbar y cabina), la bombilla, el filo y la sombra del paño son WebP sin pérdida en `src/assets/lona/luz/` (seis archivos, 59 KB entre todos). Los calculé píxel a píxel con la misma mezcla que Chrome. La diferencia con el dibujo de antes es de 2 niveles en el cuerpo de la luz. En la cresta de los haces, junto al vértice, llega a 150 niveles en el 0,4 % de los canales, porque Chrome tramaba el cónico. Chrome las pinta con el programa de imagen que la portada ya ha compilado. Las comparaciones, lado a lado: `mira/lado-*.png` y `mira/zoom-cabina-*.png`.
- **El resplandor de la isla también es una imagen** (`resplandor-isla.webp`, 4,5 KB). A 360 × 640, con el dedo a los 0,8 s, la primera bajada compilaba su radial con antialias: 132-147 ms en 10 de 10 bajadas. Lo encontré quitándolo: sin él, ninguna. Con las animaciones CSS paradas, la captura de la isla difiere en 8-9 niveles a 360 y 1440. A 390 no tengo una comparación limpia: la isla flota, y dos capturas seguidas con la misma imagen difieren más (87-129 niveles) que la imagen frente al radial (40-71). Lado a lado, `mira/isla-par-390-hoja.png`. El visto bueno era para el haz y las bombillas; este cambio va más allá.
- **Las muestras de la portada.** `calientaMuestras()` pinta la placa y el texto al tamaño de los rótulos de la sala, una máscara lineal, la bombilla con alfa, una foto gris y una girada.
- **El precalentado de la sala corre a los 0,2 s de arrancar** en la primera carga, sin esperar a un momento libre. Antes llegaba a los ~1,65 s, después del dedo. Al llegar desde la 404 sigue esperando 1,2 s y el primer momento libre.

Lo medí en el build final (paños a 48 px), con CPU 4x y cinco bajadas por caso (`loaf-movil-final-*.txt`): 390 × 844 y 360 × 640; con GPU y con SwiftShader; con el dedo a los 0,8 s y a los 3 s; y recargando a 120 px. Con el dedo a los 0,8 s, 18 de 20 bajadas salen limpias, sin ningún fotograma de más de 50 ms después del gesto. En la pasada 23 salían 361-364 ms. Las otras dos, a 360 × 640 (una con GPU y otra con SwiftShader), dan 644-650 ms. En las dos, antes del gesto solo hay un fotograma largo (791-800 ms) y no los tres de siempre: la carga fue lenta y su segundo fotograma largo, el de la entrada de la portada con el precalentado, cayó después del dedo. Con el dedo a los 3 s y recargando, 37 de 40 limpias; las otras tres, 64-68 ms.

No he bajado los dos fotogramas largos de la carga: 640-870 ms (el primer pintado) y 520-660 ms (la entrada de la portada y el precalentado, que ahora caen juntos). En `carga.txt`, el segundo mide 564 ms a 390 (644 en la pasada 23). Al recargar a 120 px a 360 × 640 hay uno de 304-391 ms antes del gesto.

**El cartel aguanta hasta que llega la tela.** Antes, cada rótulo se apagaba de 48 a 8 px antes de que llegara el canto de la lona. WINTER FEST va de borde a borde y desaparecía con 10 px de tela. Ahora cada rótulo sigue entero hasta que la tela lo tapa, y se apaga cuando le queda a la vista menos de la mitad de su ancho (del 55 al 25 %). Así no queda una sílaba sola en la rendija. Al final, cuando la rendija mide menos del 30 % del ancho, lo que queda en ella se apaga con ella, hasta el 14 %. Sin ese paso, a 1440 quedaban en una rendija de unos 70 px «Primera edición», media palabra de NAVARES y «Jota · Saydu» (`mira/rendija-d.png`, sin y con). Antes del 30 % no cambia nada: los fotogramas de `mira/rendija-m.png` a 390 salen iguales con y sin él.

**El relevo de retratos.** Entre la foto que se va y la que llega pasa una franja de hielo opaca, del blanco al cian, con la esquirla del retrato nuevo. El hielo va 8 puntos del marco por delante de lo abierto y la foto nueva, 4 por detrás. Entre las dos queda siempre un canto de hielo de 12 puntos a cada lado. Cada toma enseña una sola cara, cortada por el hielo. A las fotos solo las recorto y las muevo.

| Pieza | Papel | Empieza | Dura | Movimiento | Relación |
|---|---|---|---|---|---|
| Retrato nuevo | Protagonista | 0 | 0,9 s, expo.out | franja que se abre desde la grieta, 4 puntos por detrás | manda |
| Hielo | Apoyo | 0 | la misma | franja 8 puntos por delante de lo abierto | a la vez: el mismo tween |
| Mitades del viejo | Apoyo | 0 | la misma | se apartan al 35 % y se apagan | a la vez |

**La T de FEST en el teléfono.** Por debajo de 480 px, la T va entera. Partida, su trozo suelto quedaba a 16 px del borde y se leía como astillas. El rótulo, además, es un 3 % más estrecho: a 390 quedan 25 px de margen a cada lado.

**La compra rodea el rótulo.** En el vuelo entre la cabecera y la taquilla, la compra se aparta a la derecha mientras está a la altura de WINTER FEST. Su borde izquierdo queda a 16 px de la T. Entra en el desvío de forma gradual, en los 48 px de antes y de después, y solo se desvía si cabe entera a la derecha.

**Rosee M al final del line-up.** El marco fijo aguanta medio marco más. Lo sostiene el relleno de la fila de «Y con», porque un sticky no sale de su celda de la rejilla. Mientras lees los once nombres, el retrato sigue entero bajo la cabecera, y después sale.

**Copas en la mesa.** «Y para comer: bocadillos, montaditos y hamburguesas.» va en cuatro líneas que se reparten el alto del título. «Y para comer:», en el gris azulado de la paleta, tiene la mayúscula a la altura de la de «Copas a». «y hamburguesas.» se apoya en la línea de base del «4 €». La columna empieza donde los nombres del line-up, en la columna 7. En el teléfono la frase sigue en línea.

**La lona abierta en el teléfono.** Al abrirse sale entera, un 1,5 % más allá del borde. Antes dejaba 20-27 px de tela y cuerda a cada lado. En la portada, antes de cerrar, cada paño espera 48 px fuera de la pantalla. Pegado al borde, asomaba 1 px de su canto con la cuerda, y su sombra (36 px de desenfoque) oscurecía los ~30 px del borde.

**La barra a 320.** La compra se salía 6 px de su caja. Con 13 px menos de relleno, entre la caja y la píldora y en la píldora misma, queda a 6 px del borde por arriba, por abajo y por la derecha.

**El fantasma del precalentado.** El cartel de la sala («19:30», «11 DJs») difería en 1-3 niveles, por debajo de lo que el ojo distingue. Los 141 niveles de la medida salían del borde de la portada: el canto de la tela asomaba 1 px y se apagaba durante el precalentado. Con el paño 8 px fuera quedaban 32 niveles en los 20 px de cada borde, de su sombra. Con 48 px, el precalentado cambia 3-4 niveles como mucho, a 390 × 844 y 360 × 640, recargando a 0, 60 y 120 px (`calor-visible.txt`). La franja de 18 niveles que salía a 360 también se va. En reposo, el borde de la portada pierde esa sombra: a 390, hasta 33 niveles en los 20 px de cada lado; a 1440, 7-8 niveles de media (`mira/borde-lado.png`, `mira/borde-lado-1440.png`). El filo, que ya es una imagen, se precalienta al 0,4 % como la sala. El caso de 390 recargando a 240 px da 208 niveles también sin precalentado: es el rótulo de la sala, que entra con su animación.

**El scroll durante el cambio de página.** El cambio para el scroll unos 140 ms. Ahora anoto lo que el visitante baja en ese rato con la rueda o con el dedo. Al quedar colocada la página nueva, Lenis lo recorre. Con el dedo lo aplica de golpe, porque el dedo sigue en la pantalla. Los oyentes son pasivos y solo están puestos mientras el scroll está parado.

**La 404 en la tableta de pie.**
- De 600 a 767 px, coloco la flor como en la tableta, con el cuerpo del titular de aquí. A 700 × 1000, su punta queda a 58 px de la tilde de PÁGINA (antes, a 1 px).
- De 1024 a 1400 px de pie, la 404 usa la composición de la tableta. A 1024 × 1366, la flor baja junto al titular.
- En toda la tableta, coloco la punta a 28 px de la tilde. Con 40 px fijos hasta la caja, a 1200 × 1600 quedaban 19 px hasta la tilde. Ahora quedan entre 40 y 58 px de 600 a 1400 de ancho, y `p23-404t` exige 24 o más.

**og:url en la 404.** Apunta a la portada. Quien comparte un enlace roto ve la vista previa de la página que existe, con la misma imagen y el mismo título. La 404 sigue sin canonical y con noindex.

## Ronda 25

Lo que señalaron los dos críticos de la pasada 23 (7,65 y 7,9). La evidencia está en `.shots/pasada25-vuelta/`. El borde de la portada sin la sombra de los paños, que quedó pendiente de Vicente, está aprobado desde la ronda 27.

**El final del line-up.** Rosee M y la lista «Y con» acaban a la misma altura, a 800 px. El marco fijo baja un cuarto de su alto (relleno arriba de la fila) y deja de llevar margen debajo. Del final de la lista a la grieta quedan 149 px a 1440 (antes, 429), 140 a 1280 y 168 a 1920. A 1024 y a 768, del final de la lista a la grieta quedan 123 y 107 px (`lineup25.txt`). La regla del teléfono, de 64 px, no cambia: la nueva solo vale desde 768.

**Copas: un solo bloque.** «Y para comer: bocadillos, montaditos y hamburguesas.» vuelve a ser un párrafo, en blanco, con el interlineado de 1,18 del teléfono. Quito el reparto en cuatro líneas de la ronda 24 y el gris de «Y para comer:». En la mesa y en la tableta, la rejilla alinea por la última línea de base: la base de «y hamburguesas.» coincide al píxel con la del «4 €» a 1440, 1280, 1024 y 768 (`barra25.txt`).

**La guirnalda en la barra.** Después de la sala, la página volvía al azul liso. La barra de copas es la barra de la carpa, así que en ella cuelga la guirnalda de la sala: un cable quieto de dos senos con diez bombillas. Las bombillas son `luz/bombilla.webp`, la misma imagen que enciende el techo de la lona. El cable sale del borde de arriba de la sección, bajo la grieta que la abre: así no empieza en el aire. En la mesa ocupa el cuarto de arriba a la derecha, que la frase apoyada abajo deja libre, y se sale por el borde derecho. En el teléfono cuelga de lado a lado sobre «Copas a». No toca ningún texto en ninguno de los siete anchos medidos (`barra25.txt`, `choca: false`). No la llevo a Entradas: allí manda la compra gigante y no quiero nada encima de ella. No añade ningún dato.

**El vuelo de la compra rodea los retratos.** Al volver arriba, en la mesa, la compra pasaba por encima de la cabeza de Rosee M. Ahora, en la franja de los retratos (la cara y un 42 % de su ancho por encima), va por el margen derecho, más allá del retrato con un 10 % de aire, y se encoge lo que necesita para caber: a 1440 queda al 85 %, y nunca baja del 60 %. A 1280 y a 1920 cabe sin encogerse. Al empezar y al terminar el recorrido, en el 12 % de cada punta, el desvío entra y sale suave: sale de su sitio y llega a él con su tamaño (`vuelo-1440x900/`, `vuelo-1280x720/`, `vuelo-1920x1080/`, `mira/vuelo25b-*`).

**La compra se queda en el cartel desde el primer pintado.** El crítico vio la taquilla del cartel sin su caja en el primer fotograma (d-00) y con ella en el segundo (d-01). La causa estaba en el arranque: `ScrollTrigger.create` avisa en el acto cuando el trigger nace activo, y en ese momento la lista de triggers aún estaba a medias: la compra se daba por libre, subía a la cabecera y, a ~1 s, bajaba volando a la taquilla. Ahora nada se decide hasta que están todos creados. En el arranque a 1440 ya no aparece `compra-fija` (`arranque-compra25.txt`). Quito el ancho fijo de la cuenta que puse al principio de la ronda: no arreglaba nada.

**Recargar a media sala.** El scroll que restaura el navegador no lo hace la mano. Hasta el primer gesto (rueda, dedo, puntero o tecla), cada rótulo de la sala que ese scroll deja a medio entrar sale entero y en su sitio desde el primer pintado. Antes, a 390 recargando a 240 px, «Carpa Festera de Navares» salía 6 px más abajo y a media luz, y subía después. `calor-visible-25.txt` da 0 canales cambiados en los diez casos, también en el de 240.

**La tela no corta nombres.** Los rótulos sueltos de la portada (los nombres del cartel, la edición, los créditos y cada parte del lugar) se apagan en los 40 px previos al canto de la tela, entre 48 y 8 px de él. Si en reposo ya están más cerca del borde, la cuenta empieza en ese hueco. Mido el canto que se ve, que va 48 px por detrás del calculado mientras el paño recupera lo que esperaba fuera. La coma tras «Carpa Festera de Navares» y el punto que separa las partes del lugar se apagan con lo que les sigue. En el teléfono, los nombres del cartel que ya apaga la cabecera toman la menor de las dos opacidades. El rótulo, NAVARES y la fecha siguen con la regla de la ronda 24. Ya no salen «AVI BOSS» ni «ergio Sánchez» a 1440, ni «CARLO» a 390 (`mira/pin25-*`).

**El hover de los enlaces de texto.** Son los que llevan la línea en reposo: los de El día y los del pie. La grieta sube y baja 5,5 px; antes, 3,4. Con el ratón se dibuja de izquierda a derecha en 0,24 s, con la curva del crujido, y la recta se recoge delante de ella por la derecha con el mismo tiempo: en cada fotograma, una acaba donde empieza la otra. Al salir se deshace al revés, en 0,45 s. Los enlaces del menú y la marca, que no llevan línea en reposo, siguen como estaban: la grieta sale de golpe (`mira/hover25-menu.png`, `mira/hover25-marca.png`). Pulsar y el teclado la rompen de golpe en todos (`mira/hover25-*.png`, fotogramas a 0, 60, 120, 240 y 600 ms).

**Las cifras: dos voces con un papel fijo.** La regla de la ronda 15 se queda. La fecha lleva la inclinación del rótulo WINTER FEST en la línea de fecha de la portada, en la sala y en el pie. La cifra suelta que se lee como dato va recta y con la grieta: 19:30 y 14:00 en El día, el 4 € de copas y la hora de la sala. En la portada, «/ 19:30» va inclinado porque forma línea con la fecha: partir esa línea en dos letras se leería peor que el cambio de voz entre secciones. La sala ya pone las dos juntas, la fecha inclinada sobre la hora recta.

**El aire en el teléfono.** Entre la comida y «Entradas promocionales» quedaban unos 141 px; ahora, 98: 36 hasta la grieta, la grieta y 26 hasta el titular (`ritmo25.txt`). Al final de la página hay dos casos. A 360, 375 y 390 la gigante cabe entera, la barra fija se aparta y el pie no cambia. A 320 × 568 no cabe: la gigante sale por arriba y la barra fija sigue a la vista, así que el pie guarda debajo el alto de la barra, como cada sección, y la línea legal acaba a 468 con la barra empezando a 494 (`fin25.txt`). La regla es la misma en todos los anchos: si la barra está a la vista al final, el pie le deja sitio. Pasa solo a 320 porque solo ahí no cabe la gigante.

**El rombo del DJ activo.** Ahora va a 26 px de la letra. Lo mido con el rombo pintado, activo y con el foco del teclado (escala 1,5 y giro). A 1440 quedan 31 px activo y 26 con el foco. De 768 a 1279 la lista empezaba a 7-10 px del marco y el rombo caía sobre la foto, al otro lado de su borde. La columna entera (rótulo, lista y «Y con») se aparta ahora 34 px en esos anchos, sin escalón entre los nombres (`rombo25.txt`, `mira/rombo25-*`, `mira/lineup-sangrado-*`).

**La 404 sin og:url.** Su URL es la que alguien escribió mal y no se conoce al construir. Apuntarla a la portada decía que la 404 era la portada.

**skipLinkFirst da false y el enlace está.** El primer elemento con foco es «Saltar al contenido», con `href="#main"`. `shoot.mjs` busca `/skip|#main|#content/i` en el nombre que da a cada parada del teclado (`a "Saltar al contenido"`), y ese nombre está en español y no incluye el href. El fallo está en el script.

**Los fotogramas largos del arranque siguen abiertos.** No los he bajado. Lo que sé (`carga-base.txt`, `mira/traza-390.json`, `loaf-movil.txt`):
- con todo el contenido en `display:none` siguen dos fotogramas largos (232 y 577 ms a 390), y sin JS uno de 674 ms;
- ocultar la lona, la sala, los paños, la foto del cartel o la nieve no cambia nada;
- una página vacía con un rAF da uno de ~300 ms en el mismo navegador recién abierto;
- en la traza, el hilo principal está libre y el proceso de la GPU encadena tareas de 25-200 ms hasta ~1,1 s;
- bloquear las imágenes de luz de la lona los parte en trozos de 200-400 ms, pero esas imágenes son las que precalientan el primer gesto de la ronda 24, y no las toco;
- en `loaf-movil`, a media página, también salen fotogramas de 190-330 ms, así que una parte es de la página y no solo del navegador en frío.

No lo he medido con el navegador caliente (otra pestaña del mismo proceso ya abierta). Hasta hacerlo, no afirmo cuánto es de la GPU en frío y cuánto de la página.

### Coreografía de lo que se mueve nuevo

**El hover de un enlace de texto** (`site.css`, bloque «Ronda 25: en los enlaces de texto»). Un solo objeto, la línea, que cambia de recta a quebrada.

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| La grieta (`::before`) | Protagonista | 0 ms | 240 ms | `scale` X de 0 a 1 desde la izquierda, curva del crujido | - |
| La recta (`::after`) | Apoyo | 0 ms | 240 ms | `scale` X de 1 a 0 hacia la derecha, misma curva | Juntas: una acaba donde empieza la otra |
| Salida | Las dos | 0 ms | 450 ms | lo mismo al revés, `ease-out` | Juntas, más despacio que la entrada |

**El vuelo de la compra al volver arriba** (`ui.ts`, `esquiva`). El vuelo ya existía; lo nuevo es el desvío, que va dentro del mismo tween.

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| La compra | Protagonista | 0 ms | la del vuelo | `x`, `y`, `scale` hacia la taquilla | - |
| El desvío | Parte del protagonista | con el vuelo | todo el vuelo | `x` hacia el margen y `scale` hasta 0,85 (mín. 0,6) en la franja de los retratos; entra y sale en el 12 % de cada punta | Juntos, en el mismo tween |
| La taquilla del cartel | Fija | - | - | - | Recibe la compra al final |

**Los rótulos de la sala al recargar a media página** (`lona.ts`). Hasta el primer gesto no se mueve nada: cada rótulo a medio entrar sale ya asentado. Con el primer gesto vuelve la regla de siempre.

Lo que no se mueve, y por qué:
- **La guirnalda de la barra:** es decoración. Una bombilla que parpadea al lado del «4 €» competiría con el precio.
- **La cuenta atrás:** cambia de «9 ene · 19:30» a «Faltan N días» sin transición; es un dato y no debe llamar la atención.
- **El rombo:** sigue con su golpe de siempre. Solo cambia dónde está.

Comprobación de sensación: mira en una grabación el fotograma de los 120 ms del hover (`mira/hover25-120.png`), en el que se ve la mitad de la grieta y la mitad de la recta, y el paso por la franja de Rosee M en `vuelo-1440x900/`, para comprobar que el encogido se lee como parte del vuelo y no como un tirón.

### Rendimiento de lo nuevo

| Elemento | Motor | Propiedades | Cuándo |
| --- | --- | --- | --- |
| Hover de enlace de texto | transición CSS | `scale` de los dos pseudo; al salir, el `clip-path` de la recta (una caja de 12 px de alto) | ratón |
| Desvío del vuelo | GSAP (hilo principal) | `transform` (x, y, scale) | al subir con la rueda |
| Rótulos al recargar | escritura directa del estilo | `opacity`, `transform` | el primer pintado |
| Guirnalda | - | quieta, sin capa propia | - |

No hay propiedades de layout ni sombras animadas, ni `transition: all`. El vuelo va en el hilo principal porque lo lleva el reloj de GSAP. Mientras vuela no hay carga de red ni de JS, y `shoot` mide 60/60 FPS en el recorrido de la portada. En el teléfono no hay vuelo. Comprobado en el código y en las medidas de Chrome de escritorio. Falta una grabación en un teléfono real.

## Ronda 26

Lo que señalaron los dos críticos de la pasada 24 (7,65 y 7,6). La evidencia está en `.shots/pasada26-vuelta/`. El borde sin la sombra de los paños, que quedó pendiente de Vicente, está aprobado desde la ronda 27.

**El final del line-up.** «Y con» entra justo debajo de Rosee M, a 2,5 u de su nombre, y no a 278 px como antes: el retrato y la lista salen juntos en el mismo fotograma (`mira/lineup-r26-hoja.png`). La última línea de la lista acaba en el borde de abajo del marco del retrato (804 = 804 a 1440) y de ahí a la grieta quedan 96 px; antes, 149. En los otros anchos quedan 90 a 1280, 108 a 1920 y 79 a 1024. A 768 el line-up va apilado y quedan 69 (`lineup26.txt`). En el teléfono, de DJ Llamas a la grieta quedaban ~82 px y ahora quedan 36, la medida de las demás secciones, a 390, 360 y 320 (`m04.txt`).

**La grieta del relevo de retratos.** La parte opaca mide la mitad: 4 px en el centro del corte en lugar de 8. El brillo va en una capa propia a los dos lados, 2,5 px más allá de la placa y al 38 % del acento (`ui.ts`, `.lineup__hielo b`).

**El scroll durante el cambio de página.** Con ratón, Lenis ya no se para al salir. La rueda mueve la página que se va desde el primer fotograma, por debajo del telón: a los 42-50 ms ya ha bajado (`paso-mueve.txt`, sin `lenis-stopped` en ningún fotograma). Lo que se mueve hasta el cambio de DOM se apunta y la página nueva lo recorre al llegar. En el cambio corto el viaje que Lenis llevaba, para que no siga hacia un destino de la página vieja.

Con el dedo no lo hago, y es una desviación de lo que pedía el crítico. Si el dedo movía la página que se va, el impulso del gesto cruzaba el cambio de DOM y seguía en la nueva: un arrastre de 300 px a 390 acababa entre 2.500 y 2.800 px, 10 de 10 veces. Probé a cortar ese impulso con `overflow: clip` en el documento, puesto en el toque y puesto en el clic, y no lo cortaba. En una pantalla táctil Lenis se para desde el clic, como en la ronda 25, y la página nueva recorre los 300 px al llegar.

Queda abierto un caso que ya estaba en la ronda 25. `paso-dedo.txt` repite diez veces un arrastre sintético muy rápido (cinco pasos de 60 px sin pausa) y exige que acabe entre 250 y 400 px. Ahora acaba en 300 ocho veces y en 1.464 y 1.841 las otras dos. Con el código de la ronda 25 y el mismo check, siete veces en 300 y tres más abajo: 812, 1.981 y 2.002 (`paso-dedo-r25.txt`). Es el impulso nativo de Chrome y no lo controla Lenis. Hay que mirarlo en un teléfono real.

**La entrada a los 600 ms.** La placa de abajo sale en el 60 % del tiempo de la de arriba (0,24 s en vez de 0,35) y a la vez que ella. A los 550 ms la placa de arriba aún se va y la fila «Y con» y la cápsula de compra ya se ven enteras (`mira/paso-600.png`, fotogramas cada 50 ms en `mira/paso/`). `paso-cont.txt` pasa: compra entera en cada fotograma.

**Contraste.** `contraste.txt` da 0 NO PASA. Había dos cosas:
- En la mesa, los enlaces «Cómo llegar» y «Autobuses» se montaban 11 px por su margen negativo y la línea del primero cruzaba la caja de texto del segundo. El segundo empieza ahora tras la caja entera del primero, con 6 px de aire (`site.css`, `.dia__enlace + .dia__enlace`).
- El script medía la línea de cada enlace como si fuera su fondo: el 1,00 de `.pie__legal` era el subrayado de «Vicente Marín» y el 3,48 de El día, la línea del propio enlace. Ahora la esconde con su texto, igual que ya hacía con la pastilla (`p9-contraste.mjs`).

**La 404 con la fuente de reserva.** Con red lenta y CPU 4x, el titular «HA DERRETIDO» pasaba de 506 a 317 px de alto al llegar Anton: Impact, la reserva, es más ancha y más baja. Añado dos caras de reserva con las métricas de la fuente buena: `Anton reserva` (Impact al 94,15 %, ascenso 125,33 %, descenso 35,05 %) y `Archivo reserva` (Arial al 96,94 %, 90,78 %, 21,66 %). Las medidas salen de pintar las cuatro fuentes en un canvas a 100 px. El CLS de la 404 baja de 0,041 a 0,0029 a 1440 y de 0,011 a 0,0006 a 390 (`cls404.txt`). Lo que queda es el titular, que aún cambia unos 25 px de alto a 390, y la cabecera, 4 px de ancho.

**Movimiento reducido en el teléfono.** La sala dejaba 60 px de techo para la cabecera, y con la lona quieta ese techo quedaba como una franja azul. Sin movimiento, el techo vale 0 y la sala empieza en el borde de la lona (`reducido.txt`: lona y sala desde 36).

**El arranque en frío: lo que es del navegador y lo que es de la página.** Lo he medido con el navegador caliente: abro antes la 404 en otra pestaña del mismo proceso y cargo la portada en una nueva (`carga26.txt`).

| | 390 × 844 | 1440 × 900 |
| --- | --- | --- |
| Navegador recién abierto, fotograma más largo después de 120 ms | 572 ms | 744 ms |
| Navegador caliente | 122 ms | 169 ms |

En otra tanda de tres cargas por caso, antes de `final.ps1`, salieron 586 y 707 en frío y 116-127 y 146-155 en caliente.

Unos 450-575 ms de lo que vio el crítico son del Chrome recién abierto (la GPU y la compilación de sus programas). En la traza caliente (`traza-caliente.json`), el fotograma de ~150 ms a los ~340 ms es del proceso de la GPU (tareas de 57, 54, 27 y 39 ms) y de descodificar las fotos (16-20 ms). El hilo principal queda libre.

Probé las dos ideas de los críticos con el navegador caliente, cuatro cargas cada una:
- sin el desenfoque del velo del cartel: 147-160 ms;
- con `content-visibility: auto` en todo lo que hay bajo la lona: 150-169 ms.

Ninguna baja el fotograma, así que no las aplico. Tampoco las muestras del precalentado: sin ellas da 150-155 ms. Lo que queda abierto es el Chrome en frío, que una página vacía con un rAF también paga (~300 ms, `carga-base.txt` de la ronda 25).

**La portada y el concepto: propuesta (aprobada por Vicente y aplicada en la ronda 27).** El crítico dice que la portada no anuncia el hielo que se rompe hasta el primer scroll. La propuesta es encender la línea fina que cruza el cartel sobre la fecha con el mismo trazo de grieta y el brillo del cambio de página: más gruesa, sin recortar y con un halo azul. Así, antes de tocar nada, ves una grieta en el hielo. Cambia el aspecto de la portada, así que la decide Vicente: capturas de ahora y de la propuesta en `mira/propuesta-grieta-1440.png` (hoja) y `mira/propuesta-grieta-1024-*.png`. No está en el código.

### Coreografía de lo que se mueve nuevo

**La entrada al cambiar de página** (`paso.ts`). Lo nuevo es el tiempo de la placa de abajo.

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Placa de arriba | Protagonista | 0,20 s desde que empieza la entrada | 0,40 s | `y` hacia arriba, `power3.out` | - |
| Placa de abajo | Apoyo | a la vez | 0,24 s | `y` hacia abajo, `power3.out` | Juntas; la de abajo despeja antes la compra y «Y con» |
| Compra y «Y con» de la página nueva | Fijas | - | - | - | Quedan a la vista cuando se va la placa de abajo |

**La grieta del relevo de retratos** (`ui.ts`). Un solo objeto.

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Placa opaca (`i`) | Protagonista | con el corte | 0,9 s | `clip-path` de 4 px que se abre | - |
| Brillo (`b`) | Decoración | con el corte | 0,9 s | el mismo `clip-path`, 2,5 px más ancho, al 38 % | Juntos, en el mismo tween |

**El scroll durante el cambio** (`scroll.ts`). Con ratón, la rueda mueve la página vieja desde el primer fotograma y la nueva recorre lo apuntado al llegar. En una pantalla táctil Lenis se para desde el clic: el dedo apunta sin mover y la nueva recorre lo apuntado.

Lo que no se mueve, y por qué:
- **La página vieja bajo el dedo:** su impulso cruzaba a la página nueva y te dejaba a 2.500 px o más.
- **La grieta de la portada:** la propuesta de encenderla no se aplica hasta que Vicente la vea.

Comprobación de sensación: en `mira/paso/`, los fotogramas de 500 a 650 ms. La placa de abajo tiene que leerse como parte del mismo golpe que la de arriba y no como una que se adelanta. En un teléfono real, rueda y dedo durante el telón.

### Rendimiento de lo nuevo

| Elemento | Motor | Propiedades | Cuándo |
| --- | --- | --- | --- |
| Placas del cambio | GSAP | `transform` | el cambio de página |
| Grieta del relevo | GSAP | `clip-path` de dos capas pequeñas | el scroll del line-up |
| Scroll durante el telón | Lenis | `scrollTo` | el cambio de página |
| Caras de reserva | - | ninguna animación | la carga |

No hay propiedades de layout animadas, sombras ni `transition: all`. Comprobado en el código y en Chrome de escritorio con SwiftShader y con la GPU. Falta una grabación en un teléfono real.

## Ronda 27

Lo que señalaron los dos críticos de la pasada 25 (7,85 y 7,6), más las dos decisiones de Vicente: aplicar la grieta encendida de la portada y dar por bueno el borde sin la sombra de los paños. La evidencia está en `.shots/pasada27-vuelta/`.

**La grieta encendida de la portada.** La línea que separa los créditos lleva ahora el trazo y la luz de la grieta del cambio de página: 1,6 px, casi blanca, con dos halos cian. Va de borde a borde: ves el hielo roto antes del primer scroll.
- En la mesa es la propuesta que vio Vicente, con las ramas más cortas. Enteras cruzaban «Francis Alarte» a 1024 y el contorno de la taquilla a 1440; la última sale ahora hacia arriba.
- En el teléfono ocupa el sitio del filete de «Y con», con un hueco en degradado para las dos palabras. A 360 × 640 y 320 × 568 «Y con» queda detrás de la barra, así que la grieta va entera entre el lugar y la barra.
- No se mueve. Con movimiento reducido sale igual.
- El trazo pasa a 20 px o más de la fecha en los nueve tamaños medidos y no toca ningún texto ni la compra; lo más cerca, 4,8 px de la taquilla a 1280 × 720 (`portada27.txt`). La fecha sigue en 12,73:1 a 1440, 390 y 320 (`contraste.txt`).

**El retrato de Rosee M se retira.** Al soltarse el marco quedaba un torso junto a «Y con». Ahora, cuando el borde de arriba del marco llega a 30 px del de la pantalla, antes de que la cabecera alcance la cara, el retrato se parte por la grieta de Rosee M en dos mitades que se separan y se apagan. «Y con» ya ocupa la columna. Al subir, Rosee M vuelve por su grieta. `retira.txt` lo comprueba en cinco tamaños. Probé primero con la línea del 55 % en «Y con»: a 1024 el retrato se iba con el marco quieto y a 1920 con la cara ya cortada. Con movimiento reducido y en el teléfono el retrato se queda.

**La grieta del nombre corta el marco.** Al cambiar de DJ, la grieta que está bajo el nombre se alarga hasta el marco, a su altura, y el retrato se parte por ahí cuando llega (`mira/chispa-hoja.png`). El corte ya tenía la forma de la grieta de la fila, pero nada las unía a la vista.

**La lona cierra antes.** La tela cierra del todo a los 61 px de scroll a 1440 (antes, a los 97) y entra en pantalla a los 28. A los 60 px ya no se ve media portada con JAVI BOSS y ROSEE M tapados (`lona-d-y0060.png`, `mira/v27-lona.png`). La línea «ningún fotograma con medio cartel» de `relevo.txt` comprueba la opacidad de la portada y que no coincida con la sala. No cuenta la tela que la tapa, y por eso pasaba con la captura que señaló el crítico.

**La compra sube con el scroll.** Volaba 0,55 s con su reloj y la tela la alcanzaba. Ahora va atada al scroll: sale de la taquilla en el primer píxel y llega a la cabecera antes de que el paño entre en la pantalla. `compra-sube.txt` da 0 px de compra sobre la tela a 1440, 1280 y 1920. En un salto que pasa el tramo entero (un ancla) aparece en la cabecera sin volar.

**La fecha del pie, de margen a margen.** (Se va en la ronda 36.) El cuerpo sale del ancho de la columna, sin el tope de 304 px. Los dos márgenes difieren como mucho 3 px en doce tamaños, de 320 a 2560 (`pie-ancho.txt`). El de la derecha mide 58 px a 1280, 60 a 1440 y 74 a 2560. En el portátil bajo, la gigante de Entradas cede ese alto al final de la página. A 1280 × 720 mide 82 px y a 1366 × 768, 107; sigue de lado a lado y entera (`mira/v27-pie2.png`).

**La barra a 320.** El velo mide 14 px en lugar de 28 por debajo de 360 de ancho. Las anclas y el foco dejan libre abajo el alto de la barra con su velo (`scroll-padding-bottom`), y el enlace del mapa ya no queda debajo (`mira/mapa-320.png`). Una línea que pasa por ahí mientras bajas se sigue apagando al llegar a la barra, en la mitad de recorrido. En la tableta de pie, «Jota · Saydun · DJ Llamas» acababa 14-15 px dentro del velo en la portada; ahora acaba 1-2 px antes (`velo.txt`).

**El dedo durante el cambio de página.** Cerrado en el sintético: 10 de 10 acaban en 300 px (antes, 8 de 10). El documento lleva `touch-action: none` desde el clic hasta que la página nueva está colocada, y el gesto se sigue en el nodo que tocó el dedo, que sale del documento con el cambio. La rueda no cambia: mueve la página que se va y acaba en 400 px. El gesto que se empieza en ese rato no deja impulso al soltar. Falta verlo en un teléfono real.

**«LINE-UP» en blanco** en todos los anchos, como los demás titulares. El cian queda para los datos y lo activo.

**La ayuda de la pausa** no está cortada. `shoot.mjs` recorta 92 × 84 px alrededor del botón y la ayuda mide 152. En la pantalla cabe entera en los ocho casos (`ayuda.txt`, `mira/ayuda-home-1440.png`).

**El arranque.** No he encontrado nada que lo baje. Las dos piezas de la lona ya van en AVIF (146 KB cada una) y en la ronda 25 esconderla no cambiaba nada. Comparé los builds de las rondas 26 y 27 seguidos, con el navegador caliente: el fotograma más largo pasa de 157-161 a 171-175 ms a 390 y de 188-192 a 212-225 a 1440 (`carga-ab.txt`). La grieta encendida explica unos 5 ms; del resto no conozco la causa. En frío salen 828 y 954 ms; en la ronda 26 salieron 572 y 744. El equipo va hoy más lento: el build de la 26, que entonces dio 122 y 169 ms en caliente, da ahora 157-161 y 188-192.

### Coreografía de lo que se mueve nuevo

**El relevo de retratos** (`ui.ts`, `chispa` y `parte`).

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Grieta del nombre hasta el marco | Causa | 0 ms | 120 ms, y se apaga en 450 | `scaleX` desde el nombre, luego `opacity` | - |
| Corte del retrato | Protagonista | 120 ms | 900 ms | la franja de hielo que se abre | En secuencia: la grieta llega y el retrato se parte |

**La retirada de Rosee M** (`ui.ts`, `retira`).

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Grieta del nombre hasta el marco | Causa | 0 ms | 120 ms | como en el relevo | - |
| Dos mitades del retrato | Protagonista | 120 ms | 700 ms | cada una se aparta un 14 % y se apaga | En secuencia con la grieta |
| Luz de la fractura | Decoración | 120 ms | 700 ms | `opacity` | Junto a las mitades |

**La compra y la lona** (`ui.ts`, `lona.ts`). Las dos van con el scroll, sin reloj: la compra acaba su camino antes de que el paño entre.

Lo que no se mueve, y por qué:
- **La grieta de la portada:** la fecha y la compra están al lado; una luz que late les quitaría la vista.
- **Los siete de «Y con»:** entran con el scroll. La retirada del retrato ya es el gesto de ese momento.
- **La fecha del pie:** solo cambia de cuerpo.

Comprobación de sensación: en una grabación, los 120 ms entre la luz que sale del nombre y el corte del marco, y la compra al subir despacio con el panel táctil, que recorre su camino en unos 12 px de scroll.

### Rendimiento de lo nuevo

| Elemento | Motor | Propiedades | Cuándo |
| --- | --- | --- | --- |
| Grieta del nombre | GSAP | `transform`, `opacity` | cambio de DJ |
| Retirada | GSAP | `clip-path`, `transform`, `opacity` | una vez, al final del line-up |
| Compra | GSAP, con el scroll | `transform` | primeros píxeles de la portada |
| Grieta de la portada | - | quieta; su sombra se pinta una vez en su capa | el primer pintado |

Las tres primeras corren en el hilo principal, como todo lo de GSAP; ninguna toca el layout ni anima una sombra. `shoot` mide 60 FPS en la mesa y en el teléfono frenado, con 17 ms de peor fotograma. Todo está medido en Chrome de escritorio; falta un teléfono real.

## Ronda 28

Los acabados que pidieron los dos críticos de la pasada 26 (7,82 y 7,75). La evidencia está en `.shots/pasada28-vuelta/`.

**El final del line-up.** Sustituye a la retirada de Rosee M de la ronda 27, que dejaba media pantalla vacía. El retrato, los cuatro nombres y «Y con» se quedan quietos y la grieta de la sección siguiente sube y los tapa. Si un nombre va a quedar partido por la cabecera, se apaga antes. `p28-lineup.mjs` recorre el final cada 50 px y mide la franja vacía más grande y cuánto torso se ve sin cara:

| Pantalla | Franja vacía mayor | Torso sin cara |
| --- | --- | --- |
| 1280 × 720 | 20 % | 0 % |
| 1440 × 900 | 22 % | 0 % |
| 1920 × 1080 | 17 % | 0 % |
| 2560 × 1440 | 21 % | 0 % |
| 1024 × 768 | 31-42 % | 0 % |

El tope del check es 42 %. A 1024 × 768 han salido 42, 41 y 31 % en tres pasadas: es la pantalla más justa. Con la ronda 27 salía 91-92 % de vacío; con la 26, 47 % de torso.

**La tilde de «PÁGINA».** No venía de las fuentes de reserva. El aire para la tilde estaba en la línea, dentro de la caja que SplitText usaba de máscara: la caja la recortaba y la primera línea crecía 13 px. Ahora la máscara es un `clip-path` con aire por fuera. El título mide lo mismo partido que sin partir en siete tamaños (`tilde28.txt`).

**El relevo de retratos.** El degradado de tres paradas de la grieta del nombre obligaba a la GPU a compilar otro programa en el primer cambio: de 225 a 264 ms. Con un color liso el fotograma más largo mide 22 ms, cambiando cada 120 ms (`retrato.txt`). Cada cambio quita la grieta del anterior. La fractura es más fina, con once grosores distintos y menos ramas.

**La portada en el teléfono.**
- La placa de «Primera edición» medía 336 px fijos y acababa en recto. Ahora se ciñe a las palabras y oscurece las cabezas 2,6 niveles de 255 como mucho (`placa28.txt`).
- Los bordes verticales eran de los haces de luz, que no llevaban la máscara lateral de la foto. Su máscara se apaga ahora hacia los lados y la de la foto lo hace en más ancho. El salto entre columnas a 768 baja de 24 a 1,8 niveles; a 320, de 19,2 a 4,9 (`bordes28.txt`).
- En apaisado la etiqueta sube hasta quedar sobre el pelo de Dany BPM y Di Carlo. Ahí nacía al 80 %, porque los rótulos se apagan a 26 px de la cabecera; ahora el apagado empieza al mover la página.

**Los puntos de venta** (petición de Vicente, de su cartel `carteles/puntos-de-venta/`). Van dentro de Entradas, debajo de la compra en Fourvenues.
- En el teléfono y la tableta, una fila por pueblo: el nombre en Anton cian y sus locales en Archivo. Desde 1100 px, los cinco pueblos comparten una franja bajo un filete de 3 px, para no repetir la columna doble del line-up y de «El día».
- Murcia cierra en una banda clara con los lados inclinados, como en el cartel. A 1440 mide 88 px de alto y la compra, 195. A 390 mide 98 y la compra, 66: ahí la banda es más alta, y la distinguen de un botón su forma, sus tres textos y el número subrayado.
- A 320 px la letra baja un punto para que «El Colmado de María José» quepa en una línea y la banda no corte el número.
- El teléfono es un enlace `tel:` de 48 px de alto. Al señalarlo cruje su línea y se queda en azul noche, porque el cian no se lee sobre la banda.
- Es una lista de definiciones (`dt` el pueblo, `dd` cada local) con su `h3`. Nada se mueve: es un dato que se busca.
- El menú gana «Puntos de venta» y «Cómo llegar» desde 768 px. Entre 768 y 879, si la compra está en la cabecera, se queda fuera «Puntos de venta». En el teléfono, el nombre, los dos enlaces y la pausa ya llenan la cabecera, y la lista queda justo debajo de la compra.
- Textos: «Ya a la venta en Fourvenues y en persona» y «¿Dudas con tu compra en Fourvenues? Contacta con su soporte.». La descripción para buscadores nombra los puntos de venta y pierde «Carpa Festera» para caber en 156 caracteres. El JSON-LD no cambia: su oferta apunta a Fourvenues y no dice que sea la única.

**El final de la página.** El fondo de Entradas llega hasta la grieta que abre el mapa (variante a), y el mapa, hasta la que abre el pie (b). Con los puntos de venta debajo, la compra gigante queda fuera de la pantalla al final de la página en los veinte tamaños medidos (`fin28.txt`); si alguna vez cabe, deja 24 px bajo la cabecera. La barra del teléfono y de la tableta de pie sigue ahí, así que el pie le guarda sitio y la línea legal acaba encima (`fin25.txt`).

**La lona.** La mancha ámbar era un resplandor que iba por delante de los paños. Lo he quitado, con su imagen.

**El cambio de página.**
- El botón de pausa llega ya puesto en la página nueva: ni él ni el menú se mueven un píxel, en los dos sentidos y en cuatro tamaños (`pausa28.txt`).
- El hueco de la primera ida venía de la grieta encendida de la portada. Llevaba dos sombras encadenadas en un filtro y la GPU compilaba un programa para ellas. Con una sombra en el trazo y otra en su caja el dibujo es el mismo y el hueco baja de ~150 a 75 ms a 1440, y de ~127 a 63 a 390 (`ida28.txt`, `luz28.txt`). A 1,4 s del clic, con la portada ya a la vista, queda un fotograma de 80 a 110 ms: el precalentado de la lona, que la ronda 27 ya tenía.
- La rueda que gira entre el cambio de DOM y el arranque de la página nueva se perdía. Salió 1 de 30 veces y `p28-rueda-hueco.mjs` lo repite a propósito: ahora 400 px acaban en 400.

**El arranque.** La misma sombra de la grieta explica lo que empeoró la ronda 27. Los tres builds, alternados, diez cargas en caliente cada uno (`arranque-ab.txt`):

| Mediana | Ronda 26 | Ronda 27 | Ronda 28 |
| --- | --- | --- | --- |
| 1440, fotograma mayor | 193 ms | 195 ms | 193 ms |
| 1440, suma de fotogramas largos | 271 ms | 410 ms | 270 ms |
| 390, fotograma mayor | 133 ms | 148 ms | 107 ms |
| 390, suma de fotogramas largos | 133 ms | 281 ms | 107 ms |

**El teléfono apaisado.** La compra vive en la cabecera y no vuela: 0 px de salto al invertir el scroll (`rueda-gpu-667.txt`). La taquilla del cartel no se pinta ahí, y con ella se va la cuenta de días.

**«Y con» a 320.** La página no cambia. La captura `m04-320` paraba siempre con la última línea a 500 px, dentro del velo de la barra. Ahora para con esa línea 24 px por encima. Una línea que pasa por detrás de una barra fija se apaga al llegar a ella.

**Sin JS,** la taquilla dice «9 ene 19:30», sin el punto que quedaba solo en la segunda línea.

**La placa** (petición de Vicente: que la web de la Tapa y los autobuses destaquen). Sustituida en la ronda 34; `Placa.astro` ya no existe. Cada una va en su fila de «El día»: la Tapa en la de las 14:00 y los autobuses en la de las 19:30.
- Es una losa recta azul (`#174273`) con el canto derecho en cian, donde va la flecha. La compra es redonda y en escarcha: no comparten forma ni color.
- Al señalarla, con el teclado o al pulsar, el canto se parte por su grieta y se aparta 7 px.
- El título sale del ancho de su columna, así «Autobuses de ida y vuelta» cabe en una línea de 320 a 1920.

**El mapa** (petición de Vicente). Sección «Cómo llegar», entre Entradas y el pie, de grieta a grieta. `src/components/Mapa.astro`.
- El plano es propio: `scripts/mapa.mjs` lee `material/mapa/navares.osm` y escribe `src/data/mapa.ts` (unos 4 KB de trazos) en metros desde el Salón Social, con la longitud corregida por el coseno de la latitud. No hay teselas, marcos ni cookies de terceros.
- El encuadre enseña el pueblo entero y la RM-C16 por los dos lados, que es por donde se entra. Rótulos: «RM-C16» y «Carpa Festera». Los datos no traen nombres de calles, y no pongo ninguno.
- Los rótulos son HTML encima del SVG: a 320 no encogen con el plano.
- El plano entero es un enlace a Google Maps, el mismo que «Abrir en Google Maps». Al señalar el plano crece el rombo de la carpa y se enciende el rótulo; la línea cruje al señalar el texto. «© OpenStreetMap» es otro enlace, encima.
- «Cómo llegar» nombra solo esta sección. Llegan a ella el menú y, en «El día», el propio lugar de la fiesta.

**Copas.** La frase de la comida sale de la página. Lo de comer ese día es la Fiesta de la Tapa, que está justo encima con su hora, su precio y su placa; repetirla aquí sobraba. En la mesa, «Copas a 4 €» es una línea bajo la guirnalda, que ahora cuelga de lado a lado. La cifra baja de 453 a 194 px a 1440.

**La autoría.** «Desarrollado por Vicente Marín y» y la firma de Kigumi: símbolo de 48 px, nombre y dominio en un solo enlace. El símbolo es el archivo oficial, sin recolorear ni efectos.

**La marca y las anclas.** `#inicio` llevaba a la caja de la portada, que es `sticky` y con la página bajada ya no está arriba: la marca y «Volver arriba» se quedaban en la carpa. Ahora van al píxel 0. Y con Intro, algunas anclas acababan arriba del todo, porque Lenis medía antes de enterarse del salto del navegador; a 1440, `#entradas` fallaba 11 de 12 veces. Ahora llegan siempre (`inicio28.txt`, `intro28.txt`).

### Coreografía de lo que cambia

**La placa y el mapa.**

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Canto de la placa, con su flecha | Protagonista | al señalar | 140 ms; vuelve en 450 | 7 px y 1,2 grados | Es el gesto entero |
| RM-C16 encendida | Protagonista | con el mapa al 62 % de la pantalla | 900 ms, una vez | `clip-path` desde los dos bordes hacia la carpa | - |
| Halo de la carpa | Apoyo | 720 ms | 600 ms | opacidad y escala | Se solapa con la llegada de la luz |

Quietos: los textos de las placas, las calles, los campos, los rótulos, el símbolo de Kigumi y «Copas a 4 €». Son transiciones CSS con destino: salir a medias vuelve desde donde esté.

**El final del line-up** (`site.css`, `lineup--fija`). Lo mueve el scroll.

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Grieta y «El día» | Protagonista | al fijarse el bloque | lo que dure el scroll | suben | - |
| Retrato, nombres y «Y con» | Quietos | - | - | la grieta los tapa | Los arrastra la sección |

**El cambio de página y la compra en apaisado.**

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Placas del cambio | Protagonista | con el clic | como en la ronda 27 | se separan por la grieta | - |
| Pausa y menú | Quietos | - | - | ninguno | Ya están en la página nueva |
| Compra a 667 × 375 | Quieta | - | - | ninguno | Fija en la cabecera |

Lo que ha dejado de moverse: el retrato de Rosee M (tenía su propio reloj al lado del scroll), la compra en apaisado y el botón de pausa.

Comprobación de sensación: en una grabación, el momento en que la grieta alcanza el nombre de Rosee M, y el relevo de retratos pasando el ratón deprisa por los cuatro nombres. En el mapa, el fotograma en que las dos mitades de la luz llegan a la carpa: el halo tiene que abrirse con ellas. En la placa, entrar y salir deprisa: el canto vuelve sin saltos.

### Rendimiento

| Elemento | Causa | Antes | Ahora |
| --- | --- | --- | --- |
| Grieta del nombre | degradado nuevo para la GPU | 225-264 ms | 22 ms |
| Grieta de la portada | dos sombras en un filtro | ~150 ms | 75 ms |
| Final del line-up | `clip-path` fijo en la sección | - | 60 FPS en `shoot` |
| Luz de la RM-C16 | `clip-path` una vez, sobre un solo trazo | - | fotograma peor, 4 ms (7 con CPU 4x) |

Todo está medido en Chrome de escritorio. Falta un teléfono real.

## Ronda 29

Lo que Vicente pidió: el tirón de la carpa y el menú, que vio con su móvil; los siete DJs secundarios, en la portada y en el line-up; y el titular de Entradas. La evidencia está en `.shots/pasada29-vuelta/`.

**La carpa.** Vicente rechazó tres planteamientos: atada al scroll en poco recorrido (tirones), atada con suavizado («demasiado rápida, no se aprecia nada») y con reloj propio, de 2,36 a 7 s («rompe el scroll entero»). La causa común: la escena se quedaba fija y la tela no iba con la página. La versión buena es de Astra (`.shots/codex/astra-todo.md`):
- La carpa es una sección normal. Nada se fija y nada tapa la portada: entra desde abajo con los paños juntos y se abren mientras aparece. Si el dedo para, paran; si vuelve, se cierran.
- La tela se mueve solo en CSS, con `animation-timeline: view()` sobre `.lona__escenario` (de `entry 6%` a `entry 96%`). Donde el navegador no lo admite, sin JS y con movimiento reducido, queda abierta y legible.
- `lona.ts` solo mueve la isla y los focos en reposo. Ya no hay `--lectura`, relevo de portada y sala ni tramos de scroll.
- En la mesa, la compra pasa a la cabecera cuando deja de caber entera en la portada.
- Se quita la animación de la grieta en la hora: coincidía con hasta 134 ms de trabajo de GPU en la primera bajada.
- Con toques reales y CPU 4x, cinco gestos: el fotograma peor, 43 ms, y ninguno con la tela en marcha y el scroll parado. Falta el teléfono real.

**El menú del teléfono.** Un botón «Menú» en lugar de los dos enlaces, por debajo de 768 px y con el teléfono tumbado (500 px de alto o menos). `src/components/Menu.astro`, `src/motion/menu.ts`.
- Una placa azul baja de la cabecera con el canto roto y encendido en cian, como las grietas. Lleva los cinco sitios de la página en Anton y, debajo y más pequeños, la Fiesta de la Tapa y los autobuses.
- La barra de compra queda por encima del velo y se puede pulsar. Tumbado, la compra sigue en la cabecera y los enlaces van en dos columnas.
- El foco da la vuelta por la cabecera, los enlaces y la compra. Cierran Escape, pulsar fuera y cualquier enlace. Lo de detrás es inerte y no se mueve.
- Sin JS, «Menú» es un ancla y la placa se abre con `:target`.
- Textos con stop-slop: 45/50 (directo 9, ritmo 8, confianza 10, autenticidad 9, densidad 9).

**Los siete.** Vicente los veía apartados, pequeños y fuera de la pantalla demasiado pronto.
- Van justo debajo de los cuatro, en Anton y azul hielo, a unos dos tercios de su cuerpo: la jerarquía del cartel de puntos de venta. En la mesa, una línea de Javi Boss a Rosee M. En el teléfono, dos (3 + 4) de margen a margen.
- «Y con» pasa de 14 px a 23 en el teléfono y 30 en la mesa, en cian, metido en la grieta encendida. La grieta separa ahora a los cuatro de los siete.
- Debajo del rótulo queda la fecha con el lugar en dos líneas. En la mesa van a la izquierda y la compra a la derecha, en la misma fila.
- En el teléfono bajo el montaje de retratos encoge hasta un 28 % (antes, un 15 %). A cambio, a 390 × 664 se ven los once, la fecha, el lugar y la compra al abrir.
- Se van con la portada, como el resto de la página: ninguna tela los tapa. Las dos últimas columnas de la tabla son de la carpa anterior.

| Pantalla | Los cuatro | Los siete: antes y ahora | «Y con»: antes y ahora | Enteros al bajar: antes | Ahora |
| --- | --- | --- | --- | --- | --- |
| 320x568 | 20.9 px | 15 y 15.5 | 14 y 18.9 | de 90 a 225 px | de 0 a 95 px |
| 360x640 | 23.5 px | 15 y 17.4 | 14 y 21.2 | de 100 a 240 px | de 0 a 100 px |
| 390x664 | 25.5 px | 16 y 18.9 | 14 y 23 | de 110 a 250 px | de 0 a 100 px |
| 390x788 | 27.5 px | 16 y 18.9 | 14 y 23 | de 35 a 180 px | de 0 a 110 px |
| 390x844 | 27.5 px | 16 y 18.9 | 14 y 23 | de 0 a 45 px | de 0 a 110 px |
| 768x1024 | 40 px | 16.5 y 27.5 | 14 y 27.5 | de 0 a 55 px | de 0 a 140 px |
| 667x375 | 15 px | 13 y 13 | 14 y 14 | de 170 a 280 px | de 0 a 100 px |
| 1024x768 | 39.5 px | 13 y 22 | 14 y 21.3 | de 0 a 35 px | de 0 a 115 px |
| 1280x720 | 37.2 px | 13.6 y 24.8 | 14 y 24 | de 0 a 30 px | de 0 a 110 px |
| 1440x900 | 46.5 px | 17 y 31 | 14 y 30 | de 0 a 35 px | de 0 a 115 px |
| 1920x1080 | 55.8 px | 20.4 y 37.2 | 14 y 36 | de 0 a 40 px | de 0 a 120 px |

**El line-up, un solo cartel** (Astra). La versión en dos actos, con una pantalla fija para los siete, no le gustó a Vicente: separaba demasiado los dos grupos y alargaba la página.
- Los cuatro retratos juntos, en dos filas en el teléfono y una en la mesa, con el nombre en el pie. Los siete, justo debajo de «Y con», en la misma letra: unos 45 px a 390 (antes 28) y 59 a 1440 (antes 48).
- Nada se queda fijo ni cambia con el scroll.
- De la sección a El día hay 1085 px a 390 × 844 (antes, 1782) y 853 a 1440 × 900 (antes, 1140).
- Solo nombres para los siete, sin hueco para fotos.

**Entradas.** El titular es «Entradas» (Vicente: sin «promocionales»), de 36 a 48 px en el teléfono y de 64 a 96 en la mesa. La píldora sigue siendo el doble de alta.

### Coreografía

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Tela | Protagonista | con la carpa al 6 % de su entrada | lo que tarde en entrar | los paños se separan y se inclinan | Va con la página |
| Placa del menú | Protagonista | al pulsar | 360 ms; al cerrar, 200 | baja por `clip-path` | - |
| Velo | Decoración | al pulsar | igual | funde | Junto con la placa |
| Trazos del botón | Apoyo | al pulsar | 140 ms | se cruzan | Junto con la placa |

Lo que no se mueve: los enlaces del menú, que llegan con la placa y sin escalonar, porque una placa que entra ya es una entrada; y la barra de compra, que tiene que poder pulsarse siempre.

Comprobación de sensación, con el dedo en un teléfono de verdad: un gesto rápido sobre la portada, y si la carpa sube con la página sin separarse del dedo.

## Ronda 30

Lo que Vicente pidió: las copas a 4 €, «muy grande el mensaje y vacía la sección», y la venta de entradas, «descomunal». La evidencia está en `.shots/pasada32-vuelta/`. Esta ronda manda sobre lo que digan las anteriores de la sección de las copas, del tamaño de la píldora de Entradas y de la grieta que unía las dos horas.

**Las copas.** La sección desaparece (`Barra.astro`). «Copas a 4 €» va en la fila de las 19:30 de El día.
- La guirnalda que cerraba El día de borde a borde se va en la ronda 34, con `Guirnalda.astro`.
- Quedan dos grietas entre esas secciones: la (a) antes de El día y la (c), la más abierta, antes de Entradas. La (b) la conserva el pie.

**El día.** (El titular y los datos siguen; las losas, la banda y las placas las sustituye la ronda 34.) El titular es «El día empieza en la Tapa», elegido por Vicente. Descartó «Primero la tapa, después la carpa», «Sábado 9 de enero» (la fecha ya está en toda la página) y «Horarios». Pidió que la Tapa y los autobuses se vieran más, sin más texto ni más scroll: se destaca con tamaño, color y contraste.
- **La Tapa** va sobre una losa de hielo azul con los cantos rotos, más ancha que la fiesta (7 columnas y 5). Sus dos datos, «Tapa y quinto por 2 €» y «Orquesta Kacike», van en Anton sobre una banda clara, la misma forma que la del teléfono de Murcia. Nada más: ni peñas, ni lugar, ni hora de la orquesta.
- **La fiesta** conserva la hora en cian y partida, del mismo tamaño que la de la Tapa: es el único cian grande de la sección. Lleva «Copas a 4 €», el lugar con su enlace al mapa y la placa de los autobuses.
- Las dos placas pasan a un azul más claro (`#215a9c`) para despegarse del fondo y acaban a la misma altura.
- La hora y el nombre comparten línea. Así la sección, ya con las copas, no pasa del alto que tenía sin ellas.
- Desde 768 px las filas van lado a lado. Se quita la grieta que bajaba de las 14:00 a las 19:30: ya no van una sobre otra.

**Entradas.** Desde 768 px, dos columnas: la compra a la izquierda y los puntos de venta con el teléfono de Murcia a la derecha.
- La píldora mide 81 px de alto en la mesa (antes 195) y ocupa su columna. En el teléfono, 58 (antes 66), de margen a margen. Es la única píldora de la sección y su mayor letra después del título.
- El título baja de 96 a 75 px en la mesa y de 48 a 40 en el teléfono.
- Desde 1100 px los locales de un mismo pueblo comparten línea.

**Alturas**, en px:

| Pantalla | El día y copas: antes | Ahora | Entradas: antes | Ahora | Página: antes | Ahora |
| --- | --- | --- | --- | --- | --- | --- |
| 320 × 568 | 793 + 256 | 723 | 919 | 818 | 5082 | 4661 |
| 390 × 844 | 786 + 285 | 726 | 934 | 855 | 5903 | 5485 |
| 667 × 375 | 944 + 412 | 763 | 1010 | 897 | 5935 | 5193 |
| 768 × 1024 | 673 + 249 | 514 | 1084 | 624 | 5422 | 4495 |
| 1024 × 768 | 744 + 320 | 497 | 1190 | 620 | 5313 | 4160 |
| 1440 × 900 | 529 + 436 | 522 | 1106 | 610 | 5896 | 4901 |
| 1920 × 1080 | 584 + 545 | 580 | 1194 | 631 | 6821 | 5635 |
| 1280 × 720 | 525 + 380 | 487 | 1055 | 628 | 5266 | 4371 |

**El pie.** «© 2027 Navares Winter Fest. Todos los derechos reservados. Esta web no usa cookies.» La segunda frase no se parte: si no cabe, baja entera. La 404 no lleva pie.

**La 404.** Fuera «Aquí no queda nada.»: el titular ya lo dice.

**Sustituido por la ronda 38 (abajo).** **El line-up de hielo** (Astra; `src/motion/lineup.ts`, `src/assets/escarcha.webp`). Los cuatro retratos esperan bajo una capa de escarcha partida en cuatro piezas. Al asomar cada fila, una luz barre la foto (0,43 s), las piezas se abren y se apagan (0,42 s, con 15 ms entre una y otra) y los dos focos de detrás se encienden y siguen girando despacio. Sustituye al encendido anterior, que a Vicente le parecían rayos.
- La segunda columna sale 0,205 s después de la primera. Los siete llegan cuando el último retrato ya se ha abierto.
- Arranca con el scroll y sigue con el reloj de la página: si alguien se para a mitad, termina igual. Quien baja deprisa o llega por el ancla lo encuentra encendido.
- Todo es `transform` y `opacity`. Con movimiento reducido y sin JS no hay capa: las fotos están a la vista. El botón de pausa para los focos.

**El vuelo de la compra** (Astra; `src/motion/ui.ts`). El botón ya no aparece y desaparece. Al bajar, el de la portada viaja hasta la cabecera en 0,54 s y al subir vuelve por el mismo camino. Rodea la T de FEST y encoge lo justo para no pisarla. Al llegar a Entradas, la compra fija se retira en 0,29 s (hacia arriba en la mesa, hacia abajo en el teléfono) y vuelve antes de que la píldora de la sección se corte. Siempre queda una compra entera a la vista. Con movimiento reducido el cambio es inmediato.

**Accesibilidad.** Los fallos de la revisión manual, en `.shots/a11y/`; las pruebas y el antes y el después, en `.shots/pasada33-a11y/`. Reglas que quedan:
- **Las cifras grandes no tapan enlaces.** Anton se sale de su caja cuando el interlineado es menor que 1. Un enlace que caiga cerca lleva `position: relative; z-index: 1` (`.dia__resto`, `.kigumi`).
- **El teléfono tumbado empieza en 560 px de ancho**, donde la marca, «Menú», la pausa y la compra caben en fila. Por debajo va la composición del teléfono de pie, también a 320 × 256 (el 400 % de zoom). La consulta está repetida en `site.css`, `lona.css`, `Lona.astro`, `hero-img.ts` y `lona.ts`: se cambian todas a la vez.
- **Nada de `nowrap` en un texto que llena su caja.** Con el espaciado de WCAG 1.4.12, los nombres de la portada parten hacia arriba, los siete saltan entre nombre y nombre, y la fecha del pie y la píldora de Entradas pasan a dos líneas.
- **Letra grande.** Tres bloques al final de `site.css` usan `rem` en la consulta de medios, que es la letra base del navegador: con 16 px no se cumplen nunca. Al 200 % recogen la página en una columna. En la cabecera la letra crece solo hasta donde cabe la fila.
- **Colores forzados.** Bloque al final de `site.css` con los colores del sistema: rótulo, bordes de las píldoras, icono del menú, subrayados y trazos del mapa. Ese modo quita los degradados, así que el velo del mapa es allí una máscara.
- **Lector de pantalla.** Los signos de `::before` llevan `content: '·' / ''`, con el valor normal delante para los navegadores que no lo admiten. Los retratos se describen sin el nombre, que ya lo dice el `h3`. La isla y la esquirla son decorativas. La fecha corta se lee entera (`hero.whenFull`). La imagen de redes conserva los nombres en su texto.

Con la letra y el espaciado normales solo se mueve esto: hasta 370 px la fila de Sergio Sánchez, Gaby Reales y Francis Alarte queda centrada (hasta 2 px; se salía de la columna por la derecha), y en las tabletas muy altas (768 × 1300) la misma fila, 22 px. A 320 el teléfono de Murcia entra 2 px en su banda, de la que se salía. La víspera, a 360 y 375 px, «Mañana a las 19:30» parte en dos líneas y la compra deja de salirse de su caja.

## Rondas 34 y 35 · El día, escrito en la nieve (2026-12-23)

Vicente vio siete propuestas para El día y eligió la G, con dos cambios: más contraste en la parte de la Tapa y más importancia para los autobuses. Las siete y la versión corregida (G2) están en `.shots/dia/`. Esta ronda manda sobre lo que digan las anteriores de esta sección.

**La idea.** Las dos horas están hundidas en la misma nieve. A las 14:00 le da el sol bajo de enero; a las 19:30 ya es de noche y la luz sale de dentro. La sección cuenta el paso del día a la noche sin una frase más. Es la única zona clara de la página, y a propósito: la Tapa destaca por luz y por tamaño. No repite los marcos de hielo del line-up.

**Orden de lectura.** De día: titular, 14:00, los dos datos y la web de la Tapa. De noche: 19:30, autobuses, copas y lugar.

**Las dos teclas** (ronda 35). Vicente: la web de la Tapa se perdía y no se veía que los dos enlaces se pulsan. `Tecla.astro` es un bloque de nieve prensada con su cara y su canto, un dibujo de línea y la flecha en su casilla. La de día lleva a la web de la Tapa y su canto está en sombra. La de noche lleva al grupo de WhatsApp de los autobuses y por debajo le sale la luz. Son pareja: mismo tamaño de letra, misma forma, mismo gesto. Tienen relieve en reposo porque en el teléfono no hay hover. El botón macizo sigue siendo solo el de comprar.

| Estado | Qué hace |
| --- | --- |
| Señalada (solo con ratón) | la cara sube 4 px en 0,14 s, asoma más canto y la casilla se llena en el mismo fotograma; vuelve en 0,25 s, como la píldora |
| Pulsada | la cara baja 6 px en 0,14 s y tapa el canto (de noche, tapa la luz). Con el dedo espera `--toque`; el toque corto se ve 0,15 s (`is-pulsada`) |
| Foco | anillo de 3 px, azul noche en la nieve y cian en la noche, y la casilla llena. La cara no se mueve |
| Movimiento reducido | nada se mueve: solo se llena la casilla |

El enlace no se mueve, solo su cara, así que el puntero nunca se queda fuera. El grupo de los autobuses se repite en «Cómo llegar», bajo Google Maps, para quien ya mira cómo ir.

**Los dibujos de línea.** `Icono.astro`: caja de 32, trazo de 2, juntas en punta y esquinas cortadas, como las grietas y las teclas. Un dibujo nuevo sigue esas cuatro reglas.

**Imágenes.** `node scripts/nieve-dia.mjs` las dibuja en `src/assets/nieve/`: un campo de alturas con dos luces, sin fotos ni generadores. Las horas y las teclas van en piezas aparte, con el borde deshecho, para que su sitio lo ponga la maquetación. AVIF con carga diferida: 100 KB en ordenador y 68 en móvil.
- La hora es texto, debajo de su imagen, en el mismo sitio y al mismo tamaño. Si la imagen falla o el navegador no admite AVIF, la imagen se quita (`onerror`) y queda el texto sobre un degradado de claro a noche. No hay WebP, por decisión.
- Detrás del texto la nieve va más lisa. Contraste en el peor 1 %: textos 7,2; 14:00, 5,5. 19:30: 4,3 en el peor 5 % y 2,9 en el peor 1 %, que es el canto contra su halo.

**El encendido.** Al llegar a la noche se enciende la hora y, a los 0,45 s, la luz de debajo de la tecla: 0,75 s cada uno, 1,2 s en total, una sola vez.

| Pieza | Papel | Cuándo | Duración | Curva | Propiedad |
| --- | --- | --- | --- | --- | --- |
| 19:30 | principal | su borde pasa el 72 % de la pantalla (`data-cruje`) | 0,75 s | `--ease-soft` | opacidad de la pieza encendida, sobre la apagada |
| Luz de la tecla | secundaria, lleva la vista a los autobuses | +0,45 s | 0,75 s | `--ease-soft` | opacidad del canto |

Está encendido desde el principio con movimiento reducido, sin JS y al llegar por `#dia` (`:target`, también desde el menú).

**Una columna o dos.** Dos desde 768 px y 48 rem a la vez: con la letra del navegador al 200 % sigue en una hasta 1536 px. La consulta está en `site.css` y en `Dia.astro` y se cambian juntas.

**Colores forzados.** La nieve no cambia de color y el texto sí, así que ese modo quita las imágenes y pone un borde a las dos teclas.

**Alto**, en px (el publicado → ahora): 1440 × 900, 522 → 442; 390 × 844, 726 → 716; 320 × 568, 723 → 655; 768 × 1024, 514 → 347; 1024 × 768, 497 → 384; 1920 × 1080, 580 → 563; 667 × 375, 763 → 669.

**Se van** `Guirnalda.astro`, `Placa.astro` y sus estilos.

**Motor.** Ya no hay SplitText (el partido en líneas es de `src/engine/reveal.ts`) ni OGL (la nieve que cae es WebGL sin librería). Los disparos de una vez son `alPasar` (`src/engine/disparo.ts`) y volver a medir, `onRefresh` (`src/engine/refresh.ts`). ScrollTrigger tampoco está: salió con el line-up de hielo. Donde una ronda anterior los nombre, es historia.

## Ronda 36 · El pie (2026-12-23)

Vicente vio la maqueta del pie y la aprobó con un cambio: «Quita la carpa del footer». Antes había descartado el rótulo de hielo, porque su letra desentonaba. Esta ronda manda sobre lo que digan las anteriores del pie.

**De arriba abajo.** La grieta de siempre, «WINTER FEST» en la letra de los titulares con «NAVARES» como en la cabecera, las dos redes, la sierra y lo legal. Ningún texto nuevo. Se van la fecha gigante y su corte.

**La sierra.** Un SVG en línea, de lado a lado: una cresta que manda, con masa, y una loma baja delante con las cumbres intercaladas. Dos perfiles paralelos se leían como una gráfica. Las vetas que bajan de las cumbres son las ramas de las grietas. El trazo mide lo mismo en todos los anchos (`non-scaling-stroke`) y en el teléfono se ve el tramo de la cumbre más alta, sin encoger el dibujo. Es un dibujo, no el perfil real de Navares. No lleva ningún objeto ni se mueve.

**La casilla** (`.casilla`). Es la de la flecha de las teclas de El día, sola: 48 px, 44 en «Volver arriba», con dos esquinas cortadas. Dentro va un dibujo de `Icono.astro` (`instagram`, `facebook`, `sube`).

| Enlace | Señalado | Pulsado | Foco |
| --- | --- | --- | --- |
| Instagram, Facebook | la casilla se llena de cian en el mismo fotograma y el nombre se enciende con su línea quebrada | además, la casilla encoge al 94 % | casilla llena y un anillo que rodea la red entera |
| Volver arriba | lo mismo, y la flecha sube 3 px en 0,14 s | lo mismo que las redes | casilla llena y anillo |
| Vicente Marín, Kigumi | el nombre o la dirección se enciende y su línea se quiebra | igual | igual, con anillo |

El símbolo de Kigumi no cambia nunca. Con movimiento reducido la flecha no sube.

**Una columna o dos.** Dos desde 560 px y 35 rem, y la fila entera desde 768 px y 48 rem: con la letra del navegador al 200 % sigue en una. La línea legal lleva primero la autoría en el teléfono y los derechos en la mesa; los enlaces guardan el mismo orden en los dos.

**Alto**, en px (antes → ahora): 1440 × 900, 558 → 410; 390 × 844, 603 → 566; 320 × 568, 592 → 575; 768 × 1024, 489 → 428; 667 × 375, 372 → 347; 1920 × 1080, 679 → 488.

**El final de la página.** `finDePagina` ya no aprieta aire en el pie (`--pie-menos` se va, con la fecha que medía). Si hay que sacar la gigante por arriba, el aire va encima de la sierra (`--pie-extra`). Con el pie más corto, en pantallas altas como 1024 × 1366 la gigante queda entera al final: el margen de salida de la barra se ciñe para que ahí no haya dos compras a la vez. Lo que `finDePagina` escribe (el pie, la sierra y Entradas) no lleva transición: con movimiento reducido la medida llegaba con el valor de antes y el pie ganaba aire de más.

## Ronda 37 · Los logos del reparto (2026-12-23)

Vicente vio la maqueta (`.shots/hero-logos/`) y eligió los logos de los cuatro en la portada, también en el teléfono: quien no conoce al DJ no gana nada con el nombre, y quien lo conoce ve el logo de un vistazo. Esta ronda manda sobre lo que digan las anteriores de los cuatro nombres del cartel.

**El nombre sigue siendo texto.** Cada `<li class="cartel__nombre" data-dj="…">` lleva el nombre en letra (`.cartel__letra`) y, a su lado, el logo (`.cartel__logo`, `aria-hidden`). Donde va el logo, la letra no se pinta, pero está: el árbol de accesibilidad sigue dando una lista con «Javi Boss», «Dany BPM», «Di Carlo» y «Rosée M», y el buscador lee lo mismo. La imagen de compartir sigue con nombres.

**Sin un instante en blanco.** El logo es un trazo SVG en línea, dentro del HTML: se pinta con el primer fotograma, como el texto al que sustituye, sin petición y sin pasar del nombre al logo. Con cuatro archivos aparte (la maqueta: 29 kB en AVIF) el hueco estaba vacío hasta que llegaba cada uno. El halo de noche de los nombres va ya desenfocado en una imagen de 1 kB por logo, también dentro del HTML (`--halo`): ni filtros ni máscaras en el primer pintado. La página no pide nada nuevo (26 peticiones antes y después).

**El trazo no es un dibujo nuevo.** `scripts/prepara-logos.mjs` lee la silueta oficial de cada logo (`src/assets/dj/logos/<slug>.png`, blanca sobre transparente, de los presskits) y saca su contorno: la curva de nivel del 50 % del alfa, con el corte interpolado dentro de cada píxel, simplificada con una tolerancia de 0,45 px sobre 2000 de ancho (menos de 0,06 px en pantalla). Al acabar pinta el SVG y lo compara con el original: del 0,03 al 0,11 % de los píxeles en desacuerdo, y la tinta cambia menos de un 0,5 %. Escribe `src/data/logos.ts` (2,3 a 2,7 kB por logo). Son marcas de personas: no se redibujan ni se deforman. Lo único que se toca, y está dicho en el script:
- **Rosée M va sin el emblema.** Su logo es vertical (el emblema redondo encima del nombre). Entero y con la misma mancha medía 132 × 91 px, el círculo le tapaba la barbilla y las letras bajaban a 25 px. Javi Boss y Di Carlo conservan el suyo porque sus logos son apaisados.
- A Rosée M se le quita el escalón del JPEG de 900 px del que viene (desenfoque leve del alfa y vuelta a un borde limpio: la tinta cambia un 0,13 %).
- Los cuatro llevan el color del rótulo (blanco arriba, hielo abajo: `#fff`, `#f2fcff`, `#b9e8ff`) y el halo de los nombres, con una sombra de contacto más densa (0,07 em al 80 %) para el trazo fino.

**Medidas.** En em del nombre que sustituyen, así cada logo hereda la escala de cada consulta de la portada. La banda de letras de cada logo se centra en el centro de las mayúsculas del nombre (a 0,473 em del pie de su línea): los cuatro comparten eje. En la mesa (1440): Javi Boss 198 × 49, Dany BPM 196 × 45, Di Carlo 220 × 38, Rosée M 182 × 44 px. La mancha es 3682, 3310, 3021 y 3020 px²: Javi Boss lleva un 13 % más que la media a propósito, porque es trazo fino y se ve gris; Rosée M, que es letra llena, un 7 % menos. Dany BPM y Di Carlo se apartan unas unidades de la isla, y sus parejas con ellos.

**El teléfono, compuesto aparte.** Javi Boss y Di Carlo son los que más cuesta leer, porque su logotipo comparte el ancho con el emblema. Crecen, y lo que se centra bajo la cara es el logotipo (`--eje`): el emblema cuelga hacia el borde de la pantalla, donde hay sitio, y ningún logo pasa de 16 px del borde. Alto de las letras, en px (la maqueta → ahora):

| | Javi Boss | Di Carlo | Dany BPM | Rosée M |
| --- | --- | --- | --- | --- |
| 390 × 844 | 13,7 → 15,5 | 15,3 → 16,3 | 19,5 | 24 |
| 390 × 664 (con las barras del navegador) | 11,4 → 14,1 | 12,8 → 14,8 | 16,3 | 20 |
| 320 × 568 | 9,4 → 11,6 | 10,5 → 12,1 | 13,4 | 16,4 |

En el teléfono bajo, Dany BPM (con sus astas) y Rosée M (con su tilde) van un punto más pequeños, porque entre las barbillas y «Primera edición» quedan unos 35 px; Javi Boss y Di Carlo no, porque lo alto de su logo es el emblema, que cuelga a un lado. En el teléfono la mancha ya no es igual: Javi Boss pesa más que Dany BPM. Es el precio de que se lea.

**Teléfono tumbado (568 × 320 a 932 × 430): se quedan los nombres en letra.** Van a 12-15 px y a 50 px uno de otro; un logo mediría 46 × 11 px. Ahí el SVG no se pinta y la letra sí, en su sitio de siempre.

**Movimiento.** Nada nuevo. La entrada (`hero-suelta`) mueve el mismo `span` de antes, que ahora lleva el logo; el relevo, la nieve y el cambio de página no cambian (`paso.ts` sigue apagando `.cartel__reparto` entero). Ningún código de `src/motion` mide los nombres.

**Sin lo de siempre.** Con movimiento reducido, sin JavaScript, con las imágenes bloqueadas y con solo el HTML (sin hoja aparte, letras ni fotos) los cuatro logos están y se leen. En colores forzados conservan su color sobre la foto.

**Medido** (build de producción; `.shots/hero-final/`):
- Cajas de `.hero`, `.cartel`, créditos, rótulo y ficha: idénticas a las de la portada con nombres en 14 tamaños. Desbordes: 0.
- Peso: +18,4 kB en `index.html` (9,2 con gzip, 7,6 con brotli): 11,3 de trazos, 4,9 de halos y medidas, 1,9 de CSS. El 404 lleva solo el CSS.
- LCP en el teléfono estrangulado (CPU ×4, 4G lenta), el mismo build con y sin logos, alternando: 1444 y 1488 ms sin; 1468 y 1432 con. CLS 0 en los dos. FPS al bajar la portada, siete pasadas de cada uno: mediana 59 sin y 58 con.
- Contraste de cada logo en su peor zona (tinta al 75 % o más contra el anillo de 1 a 3 px, mínimo de 26 fotogramas con los haces en marcha y la nieve oculta): de 7,7 a 13,3 en 1440, 1920, 768, 390 × 844, 390 × 664 y 320 × 568.
- Hueco de tinta, píxel a píxel: a «Primera edición», 7 px como mínimo (Dany BPM a 390 × 664 y a 320 × 568); a la isla, 12 px como mínimo (Di Carlo a 390 × 844). La isla sube con el cartel al bajar, igual que antes (solo su vaivén de 2 px).
- Teléfono tumbado (568 × 320, 667 × 375, 844 × 390, 932 × 430): la caja de cada nombre, idéntica a la de antes.
- Del 404 al inicio: los logos están desde el primer fotograma de la portada, sin entrada repetida.
- axe: 0 violaciones. Consola: limpia.

## Ronda 38 · Los logos en el hielo del line-up (2026-12-23)

Vicente dio dos fotos de marcos de hielo tallado como referencia y pidió usar el logo oficial de cada DJ. Lo hizo Astra; una diseñadora con Opus 5.6 igualó los marcos cuando a Astra se le acabó la cuota.

- **En reposo:** cuatro marcos de hielo iguales, con nieve arriba, carámbanos y grietas finas lejos de las caras. Bajo cada foto, el logo helado en lugar del nombre; el `h3` conserva el nombre en texto. Rosée M lleva solo las letras (el círculo no cabe al mismo tamaño).
- **Al llegar:** un cristal tapa cada foto con el logo entero tallado. Se lee cerca de un segundo; pasa el foco, el cristal se parte con el logo dentro y el fijo toma el relevo en 420 ms. Nunca se ven los dos a la vez.
- **Reglas:** los cuatro son cabezas de cartel iguales: misma foto, misma línea de letras, peso parecido. Los logos no se redibujan, no se deforman y no pasan por ningún generador.
- **Motor:** CSS con `transform` y `opacity`; `lineup.ts` solo pone clases con IntersectionObserver. Los focos se paran fuera de pantalla. Con movimiento reducido, sin JavaScript, por ancla o de un salto, todo está ya descubierto.
- **Imágenes:** `scripts/prepara-escarcha.mjs` genera `src/assets/hielo/`. 125 KB en el teléfono y 214 KB en la mesa, que se piden al acercarse.

## Ronda 39 · El primer pintado del line-up y la carga de la portada (2026-12-23)

No cambia nada de lo que se ve: es cómo se pinta y cuándo se pide. Capturas y diferencias, en `.shots/fluida/`.

**El tirón al acercarse al line-up.** En Chrome para Windows (Skia Graphite sobre Dawn y D3D11), cada clase de degradado es un programa de la GPU que se compila la primera vez que se pinta, con el compilador de Microsoft (FXC): de 110 a 260 ms, con la página parada. El line-up de la ronda 38 estrenaba tres a la vez, justo al acercarse: un lineal de más de 4 paradas pintado con el borde suavizado, y un radial cónico de dos puntos, recto y suavizado. En la mesa, un cuarto al llegar al margen derecho. Las texturas, las máscaras de imagen, los recortes y el trazo de las letras no costaban nada: son programas de imagen, que compilan en 5 a 25 ms. La portada ya deja compilados cuatro degradados: lineal de hasta 4 paradas (recto y suavizado), lineal de hasta 8 y radial, estos dos solo rectos. El arreglo es que el line-up solo use esos cuatro. Las reglas están en `site.css`, sobre `.dj__marco`:
- Las paradas se cuentan con el 0 % y el 100 %, que Skia añade si faltan. Un lineal que pase de 4 se parte en dos capas (si es opaco) o lleva la última parada un pelo por encima del 100 %: Blink ajusta entonces la línea del degradado a sus paradas y no añade extremos.
- Un radial no lleva paradas por encima del 100 %: Blink lo convierte en cónico de dos puntos. Se agranda la elipse y se reescalan las paradas.
- Un radial no va en una caja volteada: la máscara va en la caja recta y se voltea una caja de dentro (`.dj__helechos::before`, `.lineup__margen i::before`).
- El fondo con `background-clip: text` pinta siempre con el borde suavizado: solo lineales de hasta 4 paradas. El de las letras del título tiene cinco con transparencia y partirlo dejaba una raya en la junta: va en una imagen de 1 × 128 px (138 bytes, dentro del CSS), que dibuja `scripts/prepara-escarcha.mjs`.
- La pieza de hielo es una capa propia a media luz: el programa con que el compositor la dibuja (40 a 47 ms) se compila en la carga con una muestra más de `calientaMuestras` (`.calienta__capa`).
- Para comprobarlo: una traza con la categoría `gpu.dawn` y ninguna `CreatePipelineAsyncEvent::InitializeImpl` larga al bajar.

**Las texturas del hielo** se piden al acercarse (300 px) o con la página ya cargada (`load`) y el hilo libre, lo que pase antes. Pedirlas solo al acercarse dejaba para mitad de la bajada el recálculo de estilos de toda la sección (`.is-cerca` cambia cinco variables que heredan todos sus elementos: unos 45 ms con la CPU a un cuarto) y, con mala conexión, el hielo llegaba después que las fotos. Cuesta 122 KB en el teléfono y 209 KB en la mesa a quien no llega a bajar, después de la portada y de la carpa. Para volver a pedirlas solo al acercarse se quita `cargada` de `src/motion/lineup.ts`.

**Lo de debajo de la portada espera a la portada** (`html.espera`: el script de la cabecera en `Base.astro`, el bloque «espera» de `site.css` y `sueltaEspera` en `src/motion/setup.ts`). En una visita nueva, la carpa, el line-up, El día, Entradas, el mapa y el pie no piden ninguna imagen hasta que la portada tiene su foto, sus letras y el JS; o hasta el primer toque, rueda, tecla o scroll; o hasta `load`. Sus `<img>` (todas con `loading="lazy"`) no tienen caja y sus fondos no llevan imagen. Ninguna da tamaño a nada: al soltar, la maquetación no se mueve (CLS 0,0009). Sin JavaScript, con ancla, al recargar y al volver atrás no hay espera. Una imagen nueva debajo de la portada lleva `loading="lazy"`; una sección nueva se añade a la lista de `site.css`.
- Se suelta al tener la portada lo suyo y no en `load`, a propósito: soltando en `load`, la portada acababa antes (1,6 s frente a 2,9), pero quien bajaba nada más cargar veía la carpa vacía 2,3 s con 1,6 Mbps.
- El fondo de Entradas va en AVIF (68 KB a 1920 px; el WebP, 132) con el WebP de reserva. Se pinta al 32 % sobre la noche.
- La máscara de los haces se baja una vez: el JS la pide con CORS, como el CSS, y la muestra de `calientaMuestras` usa la de la mesa en la mesa. `sombra-m.png` y `sombra-d.png` se van: nadie los usaba.

**Medido** (build de producción, Chromium de Playwright con GPU, alternando versiones; el Chrome de Vicente estaba abierto):

| Parones de más de 50 ms al bajar | Publicada (ronda 29) | Antes | Ahora |
| --- | --- | --- | --- |
| 390 × 844, toques, CPU ×4, D3D11 (peor fotograma de 7 pasadas) | ninguno en 7 | 235 a 306 ms | 53 a 68 ms en 5; 94 y 145 en 2 |
| 1440 × 900, rueda, D3D11 (4 pasadas) | 69 a 75 ms a 2330 px (el mapa) | 223 a 254 ms a 565 px y 117 a 136 a 1345 | 72 a 88 ms a 2100 px (el mapa, el de la publicada) |
| 390 × 844, toques, CPU ×4, Vulkan (5 pasadas) | 54 y 56 ms en 2 | 54 a 70 ms en 3 | 53 y 60 ms en 2 |

No llega al listón de la ronda 29 en el teléfono con D3D11: en las siete pasadas queda algún fotograma de 53 a 68 ms, donde la ronda 29 no tenía ninguno. Los de 750 a 790 px y los de 1530 a 1560 coinciden con cada fila al asomar (sus piezas pasan a capas propias) y al romperse (unas cuarenta animaciones arrancan a la vez). Los de 350 a 530 px, antes de que ninguna fila cambie, están sin atribuir: la traza ya no enseña ninguna compilación de más de 25 ms ahí. Tampoco están atribuidos dos picos sueltos, 94 ms a 447 px y 145 ms al empezar a bajar, ni uno de 342 ms a 1514 px en Vulkan (1 de 16 pasadas, con 96 ms de estilos y maquetación forzados), que no volvió a salir. En Vulkan queda como la ronda 29, no por debajo de 50 ms.

| Carga a 390 × 844, 1,6 Mbps y 150 ms, servidor local con brotli, mediana de 5 | Antes | Ahora |
| --- | --- | --- |
| LCP a 3x | 2148 ms | 1532 ms |
| LCP a 2x | 1168 ms | 1144 ms |
| Foto, letras y JS de la portada, a 3x | 2206 ms | 1484 ms |
| La carpa, lista, a 3x | 3575 ms | 3658 ms |
| Lo de debajo, pedido antes de tener la portada | todo, desde los 0,4 s | nada: la primera petición sale 40 ms después |
| KB al llegar `load`, a 3x | 648 | 642 |
| KB en total sin bajar, a 3x | 650 | 767 (con el hielo) |

El servidor local es HTTP/1.1 y Chrome ya frena ahí las peticiones de poca prioridad; en la web publicada (HTTP/2) la diferencia medida por la sesión principal al bloquear esas imágenes era mayor: LCP de 3,0 a 1,7 s. Falta repetirlo allí.

- Line-up, antes y ahora, hielo entero, media rotura y reposo: diferencia máxima de 6 niveles de 255 a 1440 × 900 y de 9 a 390 × 844, en menos del 0,001 % de los píxeles.
- Pesos: texturas del hielo, 122 KB en el teléfono y 209 KB en la mesa (más 138 bytes de la tira). `index.html`, 44,1 → 45,1 KB con brotli. JS, 133,9 → 134,5 KB.

## Ronda 40 · Pulido (2026-12-23)

Vicente pidió una revisión completa: consistencia, accesibilidad, detalle y fluidez. El diseño está aprobado y no cambia: esta ronda arregla lo que se veía como fallo y lo que no seguía la regla de su vecino. La página mide lo mismo. Capturas del antes y el después, herramientas y medidas, en `.shots/pulido/`. Esta ronda manda sobre lo que digan las anteriores de la placa de los rótulos de la carpa, de su fecha, del margen de la barra en Entradas y del salto de la T.

**Lo que vio un crítico a ciegas** (los doce se confirmaron antes de tocar nada):

| | Qué pasaba | Qué hay ahora | Dónde |
| --- | --- | --- | --- |
| 1 | La fila de la fecha y la compra medía `max(87,5vw, 1344k)`: a 48 px del borde solo a 1440 × 900 (80 a 1280, 120 a 1920, 160 a 2560) | Mide lo que la página. La fecha cae a 48 px en todos, bajo la marca, y la compra acaba donde la de la cabecera | `site.css`, `.hero__base` |
| 2 | Haces y resplandores del line-up cortados en recto por el borde de la sección | Un velo de noche los apaga antes de llegar, detrás del título y de las fotos | `.lineup::after` |
| 3 | Placa de noche en píldora tras «Carpa Festera de Navares» y «11 DJs»: más oscura que la sala, se veía | La misma placa va dentro del grupo de los haces, en negro: apaga la luz ahí y no pinta nada sobre la sala | `lona.css`, `Lona.astro`, `Haces.astro` |
| 4 | La fecha, a la vez en la portada y en la carpa | La carpa no la pinta. Sigue en su `<time>` para el lector de pantalla | `Lona.astro` |
| 5 | En el teléfono, la barra fija y la gigante de Entradas enteras a la vez durante 150 px de scroll a cada lado, entrara o saliera | La barra se va en cuanto la gigante entra entera y vuelve cuando se acerca al corte por el que va a salir | `ui.ts` |
| 6 | La esquirla de la 404 dejaba una punta de hoja suelta al otro lado del corte | Una muesca en el contorno la deja fuera; el corte no cambia | `Esquirla.astro`, `paso.ts` |
| 7 | En el teléfono, el nombre de la Tapa a 9 px de las 14:00 y «Copas a 4 €» a 6 de la tecla | 17 y 14 px. Salen del hueco entre el día y la noche y de la caja del enlace del lugar: mismo alto | `site.css`, El día |
| 8 | En el teléfono, solo «Jota · Saydun» llevaba separador | Los siete, uno por línea y sin signo. Interlineado de 1,05: ocupan lo que ocupaban seis | `.lineup__mas` |
| 9 | La T partida del rótulo se leía como dos T en la tableta y en el teléfono ancho | El trozo se aparta 5,5 unidades del dibujo en todas las composiciones (eran 12 en vertical y 9 tumbado) | `.hero__trozo--b` |
| 10 | «Contacta con su soporte» pedía un enlace que no tenemos | «¿Dudas con tu compra? Las atiende el soporte de Fourvenues.» Sin imperativo; el dato es el del brief | `site.ts` |
| 11 | Entradas, plana y con un hueco bajo la compra a 1440 | La escarcha del fondo pasa del 32 % arriba al 56 % sobre la grieta. Ninguna medida cambia | `.entradas .fondo` |
| 12 | Al volver de la 404, la compra cambiaba de la cabecera a la portada en un fotograma | Vuela, como al subir con el scroll, en cuanto la placa de abajo descubre su sitio | `ui.ts`, `paso.ts` |

**El hueco de los haces** (3). El grupo de los haces de la cabina se mezcla en `screen`, y ahí el negro no añade nada: una placa negra dentro del grupo quita la luz en ese sitio y deja la foto como está. `.lona__hueco` repite la maquetación del cartel de la sala con sus mismas clases, así que cae justo detrás de los dos rótulos en todos los tamaños; el texto va en `data-t` y no se repite en el documento. Los dos rótulos caen además sobre el resplandor de la cabina, que es de la foto (hasta 0,3 de luminancia a 1280 × 720) y ningún hueco apaga: llevan un filo de noche por fuera de la letra (una décima de su cuerpo, pintado bajo el relleno) y la noche pegada en sombras de texto. Una sombra de 6 o de 9 px apenas tapa a 3 px de la letra (un 16 y un 25 %), así que van repetidas, cuatro y tres veces. Sin movimiento no hay haces ni hueco. En colores forzados la sala entera conserva sus colores.

**La barra y la gigante** (5). La regla depende de hacia dónde va la gigante (`rumbo`: el último sentido del scroll, que se recuerda con la página parada).
- **Del corte del que se aleja, la barra se va enseguida.** Al bajar la página, la gigante asoma sobre la barra: con 4 px de aire (`ENTRA`), la barra se retira. Al subirla, la gigante sale de debajo de la cabecera: con 24 px (`MARGEN_BARRA`), lo mismo.
- **Hacia el corte al que va, la barra vuelve con adelanto.** Lo que la gigante recorre en 0,45 s (`ANTICIPA`), 110 px como poco (`ADELANTO_MIN`: la velocidad del dedo se estima con retraso) y casi media zona como mucho (`margenBarra`). La vuelta dura 0,29 s en el reloj de la página: cuando la gigante llega al corte, la barra ya está puesta.
- **La red de seguridad.** El último tramo antes del corte va atado al dedo (24 px, o lo que se recorre en 80 ms), por si el reloj no ha acabado. Es lo que garantiza la regla de Vicente, siempre una compra entera, y lo único que puede dar un salto: solo salta en un gesto rápido que da la vuelta.
- Tras 0,6 s parada, el adelanto por velocidad se recoge al mínimo.

Se probaron y se descartaron dos variantes. Con un margen fijo y corto en los dos sentidos, la barra entraba y salía entre arrastre y arrastre del dedo. Dejando que la gigante bajara hasta el borde de la pantalla con la barra retirada, la barra volvía encima de ella: de 3 a 8 fotogramas sin ninguna compra entera. En la mesa no cambia nada: la convivencia de la píldora de la cabecera y la gigante la decidió Vicente.

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Gigante de Entradas | Protagonista | con el scroll | - | sube con la página | - |
| Barra fija | Apoyo | la gigante, entera y alejándose del corte | 0,29 s | baja su alto y se apaga | Sale cuando la otra ya está entera |
| Barra fija, de vuelta | Apoyo | la gigante, a 0,45 s (110 px como poco) del corte al que va | 0,29 s | sube y se enciende | Llega antes del corte |
| Compra de la cabecera (vuelta de la 404) | Apoyo | la placa de abajo descubre su sitio en la portada | 0,54 s | vuela a la taquilla y toma su tamaño | Solapa con las placas, que aún se abren |

No se mueve nada más: los siete del teléfono entran en bloque, como antes, y la muesca de la esquirla no se anima. Comprobación de sensación, con el dedo en un teléfono de verdad: bajar despacio por Entradas y ver que la barra se aparta cuando la gigante asoma entera; un gesto rápido que la cruce, y que al salir por arriba la barra ya esté.

**La esquirla** (6). `MELLA` es `TROZO` con cinco puntos más entre sus dos últimos vértices; sus pies caen sobre el corte. La esquirla quieta se recorta con `MELLA`. El trozo que cruza en el cambio de página usa `MELLA` mientras no ha empezado a crecer (`entera` ≤ 0,28) y `TROZO` para dilatarse hasta la isla: el relevo entre los dos no cambia un píxel. La caja no cambia y el recorte de `prepara-medios.mjs` sigue valiendo.

**Consistencia** (auditoría con los valores calculados, en `.shots/pulido/auditoria/`):
- **Color.** La tinta sobre la nieve era `#050f28`, a un paso de la noche de la página: ahora es `var(--c-bg)`. Fuera de los tokens quedan los colores de cada escena (la sala, el plano, la sierra, la casilla) y `#0a1a44`, la tinta de las cifras y las teclas de día.
- **Peso.** 400, 600, 700 y 800. «11 DJs» heredaba 900 de `strong` y era el único: 800.
- **Trazo.** Los dibujos pequeños (la flecha de la tecla, las redes, «Volver arriba») llevan 2 px en pantalla; salían a 2,3, 1,75 y 1,4 según su tamaño.
- **Radios.** Solo las píldoras son redondas (999 px). Lo demás, arista viva y esquina cortada.
- **Curvas.** Tres, las de siempre: `--ease-out` para lo que entra o vuelve despacio, `--ease-soft` para la interfaz pequeña y `--ease-crack` para el golpe seco de 0,14 s. Dos `ease-out` sueltos pasan a `--ease-soft`. El line-up conserva sus curvas simétricas para los focos y la de caída del hielo.
- **Duraciones.** Golpe, 0,14 s. Vuelta de lo que se pulsa, 0,25 s. Flechas y marca, 0,35 s. Línea de los enlaces, 0,45 s. Menú, 0,36 s al abrir y 0,2 al cerrar. Barra, 0,29 s. Vuelo de la compra, 0,54 s.
- **Estados.** Una regla para todo lo que se pulsa: al señalar, el cambio de color llega en el mismo fotograma; con el foco, lo mismo y un anillo; pulsado, lo mismo sin esperar a soltar (con el dedo, tras `--toque`). El plano de «Cómo llegar» no encendía su texto al pulsar con el ratón: ya lo hace.
- **Textos.** «4 €» y «2 €» ya iban con espacio fijo. Ahora tampoco se parten el teléfono de Murcia ni «las 19:30», «9 de enero» y «Carpa Festera» en la 404. Los dos textos de las teclas y el párrafo de la 404 parten en líneas parejas.
- **Sin tocar, y por qué.** Los títulos de sección no comparten cuerpo (67,7, 74,7 y 85,4 px a 1440; 36, 52,5 y 54,5 a 768): unificarlos cambia lo aprobado y va como propuesta. Los cuerpos intermedios de 15 y 17 px están medidos para que cada línea quepa.

**Fluidez** (`.shots/pulido/h/fluidez.mjs`). Los saltos internos duran de 0,6 a 1,25 s y la rueda los corta. En el teléfono dejan el título a 36-40 px de la cabecera; en la mesa, a 24-53 (el mapa, centrado). El menú se interrumpe a medio abrir sin romper su estado. Nada de lo que se señala mueve su propia caja: no hay parpadeo en los bordes.

**Lo que encontró el probador** (`.shots/revision39/fallos.md`):
- **Colores forzados.** Las cuatro fotos del line-up conservan sus colores (las dos tintas del duotono pasaban a ser el fondo del sistema). La sala entera, también. El símbolo de Kigumi lleva la noche detrás. El velo del line-up no se pinta.
- **Lector de pantalla.** El título del line-up se leía letra a letra. El texto entero va en `.solo-lector` y las letras de hielo en `aria-hidden`: título y región, «Line-up».
- **Enlaces que parten.** `.enlace--parte` (el lugar en El día, los autobuses en el mapa): el texto se apoya abajo y la línea se mide desde ese pie, así que cae bajo la última línea. Un enlace largo nuevo la lleva.
- **Menú con la CPU a un cuarto.** `inert` sobre la página entera cuesta unos 75 ms de estilos y caía en el fotograma en que la placa arrancaba. Llega con la placa ya quieta (0,4 s) o recogida (0,24 s); al cerrar por un enlace, en el acto, antes del viaje. El Tab ya lo lleva `tecla` y el velo recibe los toques.
- **Letra al 200 %.** La cuenta de la barra va en `vw` y en dos líneas parejas.
- **Cortes.** «Cómo llegar» ocupa seis columnas de 768 a 899 px y cabe en una línea.
- **`/favicon.ico`.** `node scripts/iconos.mjs ico`: el favicon.svg a 16, 32 y 48 px.
- **19:30 apagada.** Espera con su pieza encendida al 30 %.
- **La foto de la sala se estira** (de 1,24 a 2 veces a lo ancho, según la pantalla). No se toca: sin estirar, la foto pierde el techo o la cabina (`.shots/pulido/propuestas/lona-hoja.png`). Las bombillas y los haces van en % de la caja y siguen en su sitio.

**Medido** (build de producción de este `src`, en `.shots/dist-pulido`; el antes es el `src` de la ronda 39, en `.shots/dist-pulido-antes`):
- `astro check`: 0 errores, 0 avisos. `audit.mjs`: 0 FAIL, 0 WARN. `shoot.mjs --crawl`: 0 errores de consola (en la 404, solo su propio estado 404), sin desbordes, axe 0, foco visible en todas las paradas, `noHoverChange` 0, `colorOnly` 0, `idleMotion` sí; LCP del teléfono 1432 ms en la portada y 1336 en la 404, CLS 0, 60 fps. Falsos negativos conocidos del script: `skipLinkFirst` (busca «skip» en inglés; la primera parada es «Saltar al contenido»), `hiddenTextReduced: 1` (la compra de la cabecera, oculta a propósito con la de la portada a la vista) y `covered` (la misma).
- **Alto de la página**, antes → ahora: 320 × 568, 4584 → 4583; 390 × 844, 5446 → 5445; 768 × 1024, 4270 → 4271 (redondeo); 1440 × 900, 4680 → 4680; 1920 × 1080, 5434 → 5434. Desbordes: 0 en dieciséis tamaños, de 320 a 2560 px.
- **LCP y CLS**, teléfono con la CPU a un cuarto y 1,6 Mbps, cuatro cargas alternadas: mediana de 1512 ms antes y 1480 ahora; CLS 0 en las ocho.
- **Gestos**, mismo teléfono, siete arrastres de dedo de la portada al line-up: la tela se abre con la página (el paño, de 0 a −160 px) y se cierra al volver; los cuatro retratos se rompen con su animación en las cuatro pasadas, y los siete se encienden. Fotogramas de más de 50 ms: uno en dos de cuatro pasadas antes (67 y 100 ms); ninguno ahora. En la mesa, con la rueda, uno de siete pasadas antes (67 ms a 2100 px) y uno de siete ahora (100 ms a 2149 px): el mapa, el de siempre.
- **Contraste de los rótulos de la carpa**, 30 fotogramas con los haces en marcha en nueve tamaños, tinta contra el anillo de 1 a 3 px (percentil 90; `contraste-carpa.txt`): el lugar, de 10,2 a 12,8; la frase, de 6,1 a 7,8 en la mesa (1024 a 1920 px) y de 9,4 a 16,9 en tableta, teléfono y teléfono tumbado. Con la placa daban más de 10, a costa de la mancha. En Firefox y WebKit se pintan igual (`navegadores/`).
- **La barra y la gigante**, ocho recorridos de dedo en cuatro tamaños (390 × 844, 320 × 568, 768 × 1024 y 1024 × 1366; `barra-final.txt`): fotogramas sin ninguna compra entera, 0 en los 32, como antes. Con las dos enteras a la vez, a 390: del 3-72 % al 0-12 %, y el 29 % en el vaivén junto a la cabecera (antes, el 72 %). Mayor salto de opacidad entre dos fotogramas: de 0,09 a 0,12, como antes, salvo en el gesto rápido que da la vuelta (de 0,30 a 1; antes 0,52 a 390) y en un recorrido a 1024 × 1366 (0,62).
- **El menú con la CPU a un cuarto**: el fotograma del toque pasa de 117-133 ms a 50-67; el coste de `inert` (83-167 ms) cae a los 0,44 s al abrir y a los 0,3 al cerrar, con la placa quieta.
- Sin JavaScript, con movimiento reducido, con la letra al 200 %, con el espaciado de WCAG 1.4.12 y en colores forzados (claro y oscuro): capturas en `.shots/pulido/modos/`.

**Queda abierto.** Probarlo en un teléfono de verdad (la retirada de la barra y el menú). La dirección del soporte de Fourvenues, si Vicente la consigue: la frase volvería a ser un enlace. Tres propuestas sin aplicar, con imagen en `.shots/pulido/propuestas/`: el canto de luz en la esquirla de la 404, una sola escala para los títulos de sección y la foto de la sala sin estirar (no recomendada).

## Ronda 41 · El hielo se suelta dentro del marco y la compra atraca (2026-12-23)

Tres fallos de la crítica a ciegas de la pasada 40. No cambian textos, alturas, duraciones ni el momento en que rompe el hielo. Capturas del antes y el después, con rueda y con dedo de verdad, en `.shots/ronda41/`.

**El hielo del line-up** (`Lineup.astro`). No había ningún recorte de contenedor: `.lineup` solo recorta en sus bordes y ni `.dj` ni `.dj__hielo` recortan nada. Los tres fallos salían del recorrido de las piezas:
- **El corte en vertical cerca de x = 95.** El canto de fuera de cada pieza es el contorno recto de la foto (`--esquirla`), que en reposo tapa el marco. Las piezas salían despedidas hasta un 22 % del ancho, girando sobre el centro del bloque (el eje era el de la caja entera), y ese canto asomaba por fuera del marco.
- **Desaparecer de golpe hacia y = 460.** Es el velo del nombre (`.dj__nombre::before`), que va por encima de las piezas y pasa de transparente al 93 % en 32 px. Las piezas caían hasta un 88 % del alto y lo cruzaban.
- **Caer sobre «Y con» y los siete.** Con la opacidad a cero llevaban el 62 % del recorrido (hasta 200 px a 1440) y reaparecían por debajo del velo.

Ahora las piezas se sueltan dentro del marco. Misma curva, mismos 0,6 s, mismos retardos y mismas claves de opacidad; cambian el recorrido, el giro y el eje (`transform-origin` de cada pieza, en su propio centro).

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Piezas de arriba (3) | Protagonista | columna + 95, 178 y 260 ms | 0,6 s | caen un 27-34 % del alto (a la vista, un 20 % como mucho), derivan un 1-2,5 % hacia el centro y giran 5-6° sobre su centro | De izquierda a derecha, con el haz |
| Piezas de abajo (3) | Apoyo | columna + 65, 146 y 218 ms | 0,6 s | resbalan un 12-15 % (a la vista, un 9 %) y giran 4-5° | Cada una sale unos 30 ms antes que la de encima |
| Velo, logo fijo, focos, marco | Sin cambios | - | - | - | - |

- Las de arriba se apagan antes de llegar al velo; el pie de las de abajo no sale de su franja opaca. Nada pasa de la tarjeta: ni a los lados, ni sobre la fila de debajo en el teléfono, ni sobre «Y con».
- Sin movimiento el hielo no se pinta, como antes.
- Comprobación de sensación: en una grabación a cámara lenta, que la caída corta se lea como hielo que se suelta y se deshace, y no como un fundido.

**El título a la vista al romper** (`lineup.ts`; lo aprobó Vicente el 24-dic). En la mesa los cuatro van en una fila y el título queda a un tercio de pantalla por encima de la línea de disparo (dos tercios de la tarjeta a la vista). Con la rueda seguida, el título se metía bajo la cabecera antes de los 850 ms de lectura: hasta 1440 px de ancho rompía sin título, y a 1280 × 720 y 1366 × 768, además, con media tarjeta ya bajo la cabecera.
- **Cuándo se adelanta.** Solo la fila que ya espera su lectura, y solo si, al ritmo que lleva la página (la media del último cuarto de segundo, no el pico de cada muesca), el título tocaría la banda antes de la hora a la que iba a romper. Si a su hora seguiría entero, no cambia nada: rueda pausada, 768 × 1024, 1920 × 1080 y el teléfono (dos filas; ahí no hay adelanto).
- **Cuánto.** Rompe cuando al título le quedan 0,9 s o menos para tocar la banda (`ADELANTO`). Con la rueda seguida eso es nada más cruzar la línea de disparo (17 ms después: 833 ms de adelanto). Nunca antes de la línea: las tarjetas están dentro, del 86 al 99 % a la vista.
- **Lo que no cambia.** La rotura dura lo mismo, con sus curvas y retardos; un salto de más del 20 % de la ventana la sigue omitiendo; con el ancla «Line-up» sale ya rota; sin movimiento no hay hielo. No rompe al subir, ni con la página parada, ni con el título ya tapado del todo. Cada tarjeta rompe una vez: la fila sale por su reloj o adelantada, lo que llegue antes, y lo otro se cancela.
- **Cómo.** Las medidas (título y banda) son de la página y se toman al refrescar; al moverse la página solo hay cuentas, en el scroll del motor (`onScroll`). Ni secciones fijadas ni alto nuevo.
- **El límite.** A 1280 × 720 el título entero y las tarjetas enteras caben a la vez en 162 px de scroll, y desde la línea de disparo al título le quedan 215 px (a 1440 × 900, 315 y 375). Con la rueda seguida, unos 900 px por segundo, la rotura (1,34 s) no cabe entera en ese tramo. Compromiso: rompe en la línea, con las tarjetas dentro, y el título aguanta entero el primer tercio de segundo de la rotura, hasta que cae la primera cara (antes, nada).
- **Probado y no puesto: romper antes de la línea**, en cuanto entran las caras (el 62 % de la foto). El título aguanta de 0,53 a 0,97 s en vez de 0,32 a 0,68, pero rompe con la tarjeta al 58-62 %, aún entrando, y sin lectura ninguna (más de un segundo de adelanto).
- **`MARGEN`** vale 0: solo se adelanta si el título se taparía antes de empezar. Las roturas que empiezan con el título entero y lo pierden enseguida quedan como estaban: 1440 × 900 con la rueda a medio ritmo (133-167 ms de título), 1920 × 1080 con la rueda seguida (0-50) y 768 × 1024 con la rueda seguida (217-250). Con `MARGEN` a 0,5 también se adelantan (de 500 a 833 ms) y el título aguanta de 850 a 983 ms en esos tres; no está puesto porque cambia 1920 y 768.

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Título «Line-up» | Fijo | - | - | sube con la página | Marca la hora: 0,9 s antes de tocar la banda |
| Rotura de los cuatro | Protagonista | a su hora (850 ms tras la línea) o adelantada, nunca antes de la línea | 1,34 s | la de siempre | Empieza con el título entero y las tarjetas dentro |
| Los siete | Apoyo | 0,72 s tras el último retrato | 0,22 s | los de siempre | Siguen a la rotura, también adelantada |
**La compra entre el cartel y la cabecera** (`ui.ts`). El vuelo salía a los 44 px de scroll y cruzaba el cartel entero por el margen derecho (unos 740 px a 1440 × 900): pisaba «DJ Llamas» y el logo de Rosée M en todos los anchos de mesa. A 1024 no hay margen por el que pasar: el logo llega a 18 px del borde. El umbral de 44 px venía de cuando la lona cerraba sobre la portada fijada; desde la ronda 29 la portada sube con la página.
- **Ahora atraca.** La compra del cartel sube con la página, con su cuenta de días. La de la cabecera la releva cuando el pie de lo escrito entre las dos (el rótulo, los siete, los logos: lo que cae en la franja que barre el vuelo) llega, con 12 px de aire, al canto de arriba de su sitio en la cabecera; nunca más tarde de que la del cartel toque la banda. A 1440 × 900 son 698 px de scroll; a 1280 × 720, 555; a 1024 × 768, 593; a 1920 × 1080, 646 (ahí el rótulo queda a la izquierda de la franja y mandan los siete). El vuelo es el último tramo, de 80 px a 1440 a unos 380 a 2560, por encima de la banda y sin nada escrito debajo.
- **Al subir, lo mismo al revés.** Ese pie, con su aire, empuja a la compra: sale de la banda siempre por debajo del rótulo (`empuja`), también con la rueda rápida, la tecla Inicio o la vuelta arriba por la marca.
- **Si la del cartel sale por arriba a medio vuelo**, el vuelo no se corta: la caja ya está en su sitio y termina de tomar su tamaño (antes saltaba 28 px de ancho en un fotograma).
- Se van el desvío por el margen y sus medidas (`margen`, `hueco`, `cara`).
- **Al volver de la 404**, arriba del todo, ese camino cruzaría el cartel entero, y a medio camino la compra quedaba suelta junto a la T. La del cartel la descubre la placa de abajo, como al resto de la página; la de la cabecera se retira hacia arriba en 0,29 s, como hace al llegar a Entradas (`despide`, clase `compra-relevo`). Durante esos 0,29 s se ven la del cartel, entera, y la de la cabecera yéndose.

| Elemento | Papel | Empieza | Dura | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Compra de la cabecera, al bajar | Protagonista | el pie del rótulo, con su aire, en el canto de arriba de su sitio | 0,54 s | sube de la taquilla a la cabecera y toma su tamaño | Releva a la del cartel en el mismo fotograma |
| Compra de la cabecera, al subir | Protagonista | la página vuelve a cruzar ese punto | 0,54 s | baja a la taquilla; el pie del rótulo la empuja si la página va más deprisa | Llega antes de que asome el rótulo |
| Compra de la cabecera, vuelta de la 404 | Apoyo | la placa de abajo descubre la del cartel | 0,29 s | sube un 145 % de su alto y se apaga | Con las placas, que aún se abren |

No se mueve nada más: la taquilla y la cuenta de días no se animan, y en el teléfono no hay vuelo (la compra es la barra).

**La grieta del cambio de página** (`site.css`, `paso.ts`). A la mitad de grueso: junta de 18 a 9 px, halo de 26 a 13, brillo de 8 a 4 y filo de 2 a 1,6 (el de la grieta de la portada). El golpe separa las placas 3 px cada una (eran 5), para que la junta siga tapando la rendija.

**Medido** (build de producción; el antes es el de la ronda 40, en `.shots/dist-r41-antes`). Los scripts, en el scratchpad de la sesión (`r41/`).
- `astro check`: 0 errores, 0 avisos, 0 pistas. `audit.mjs`: 0 FAIL, 0 WARN. `shoot.mjs --crawl --nav` sobre el build final (`.shots/pasada41/`, con la vuelta en tiempo real en `vuelta/`): 0 errores de consola (en la 404, su propio estado), sin desbordes, axe 0, foco visible, `noHoverChange` 0, `colorOnly` 0, `covered` 0, 59/60 fps, CLS 0; el LCP, más abajo. Los dos falsos positivos de siempre: `skipLinkFirst` y `hiddenTextReduced: 1`.
- **Hielo, geometría de las piezas a la vista** (opacidad ≥ 0,05; rueda o dedo de verdad hasta que rompe y la animación recorrida cada 20 ms). Antes, a 1440 × 900: 57 px fuera del marco por un lado, 179 px por debajo de la franja opaca del velo, 158 px sobre «Y con» y 97 sobre los siete; a 390 × 844, 86 px sobre la tarjeta de debajo. Ahora, 0 en todo a 320, 390, 768, 1440 y 1920. El recorrido a la vista baja del 50 % al 19 % del alto y el giro de 15° a 3°.
- **Hielo, fotogramas en el teléfono** (390 × 844, CPU a un cuarto, dedo, tres pasadas alternas, cada una sola): peor fotograma 50/50/50 ms antes y 50/50/50 ahora; media 18,6 y 18,4 ms. Sin diferencia.
- **La compra, con la rueda** (fotogramas con la píldora sobre un texto o un logo): antes, de 3 a 9 por vuelo en los seis anchos de mesa medidos («DJ Llamas» y el logo de Rosée M); ahora, 0 en nueve anchos, de 900 a 2560 px, al bajar y al subir. También 0 con el ancla del menú, la vuelta arriba por la marca, la tecla Inicio, la rueda a 300 px cada 30 ms y dos cambios de sentido a mitad de vuelo (1024, 1440 y 1920); en ninguno hay un fotograma sin una compra entera, ni un salto de tamaño de más de 14 px.
- **Vuelta de la 404** (1440 y 1024): antes, 4 fotogramas con la compra sobre el logo y «DJ Llamas»; ahora, 0. Sin ninguna compra, 0 antes y ahora. Con las dos a la vez, 17 fotogramas (los 0,29 s de la despedida). En el teléfono no cambia: la compra es la barra.
- **La rendija**, con la página nueva teñida bajo las placas cerradas: no asoma ningún píxel a lo largo de la grieta, ni antes ni ahora (1440 a 1x, 1,25x y 2x; 1920; 768; 390 a 2x y 3x).
- **Peso:** JS, 472 bytes más sin comprimir con la compra y el hielo, y 0,7 KB más con la rotura adelantada (53 KB con gzip, antes 52); `index.html`, 597.
- **La rotura y el título** (rueda de verdad, 100 px cada 110 y cada 220 ms; dedo a 390; cuatro pasadas; `adelanto.mjs`). Título entero con la rotura en marcha, de sus 1340 ms, antes → ahora: 1280 × 720, 0 → 317-350 ms (rueda seguida) y 0 → 517-583 (media); 1366 × 768, 0 → 350-367 y 0 → 633-683; 1440 × 900, 0 → 567-650 con la seguida; 1024 × 768, 0 → 500-517 con la seguida. En los seis, 833 ms de adelanto en las cuatro pasadas, y la tarjeta del 86 al 99 % a la vista al empezar (antes, con la seguida, 57 % a 1280 y 51 % a 1366). Sin adelanto en las cuatro pasadas: 1440 × 900 a medio ritmo (133-167 ms de título), 1920 × 1080 (0-50 con la seguida, 600-633 con la media), 768 × 1024 (217-250 y 933-1067) y 390 × 844 con el dedo (toda la rotura). El caso límite, 1024 × 768 a medio ritmo: adelantada en dos pasadas de cuatro (767 ms de título) y a su hora en las otras dos (50-133). Cada tarjeta rompe una vez en todos los recorridos. El antes sale peor que en la primera medida de la ronda (59 de 105 px a 1440): la rueda no lleva el mismo ritmo con varias páginas a la vez.- **Fuera del camino recto** (1280 × 720, `escenas-hielo.mjs`): parar antes de que entren y subir sin haber llegado, no rompe; bajar, subir y volver a bajar, rompe una vez y animada; ancla «Line-up», ancla «El día» y salto de más del 20 %, ya rota y sin animar, como antes; redimensionar de 1440 × 900 a 1280 × 720 a medio camino y estrechar a 700 px, una vez y animada; sin movimiento, ninguna llamada y nada de hielo. Cero errores de consola.
- **Fotogramas en la mesa** (rueda seguida a 1440 × 900 y 1280 × 720, doce pasadas alternas por versión, cada una sola): el fotograma del mapa (67-83 ms hacia los 2035-2300 px) sigue en las dos. Con la rotura adelantada, 2 de 12 pasadas tienen además un fotograma de 83 ms al arrancar (1238 px a 1440 y 1057 a 1280); sin adelanto, ninguna. En otras ocho pasadas con desglose (`long-animation-frame`), el arranque da 17-33 ms y ninguna tarea larga del hilo principal: no es script ni estilos. La rotura es solo `transform` y `opacity` en CSS; lo que cambia es que arranca con la carpa aún en pantalla y la página en marcha. Sin tocar: no hay causa que arreglar en el código; falta verlo en una grabación de un equipo real.
- **LCP del teléfono, a solas.** `shoot.mjs` sobre el build final: 1468 ms en la portada y 1392 en la 404, CLS 0, 59/60 fps (el build de la ronda 40, medido igual el mismo día: 1504). Cinco cargas alternas en frío, 390 × 844 a 2x, CPU a un cuarto y 1,6 Mbps: mediana de 1804 ms en la ronda 40 y 1768 con la ronda 41. Sin diferencia medible.

**Queda abierto.**
- Decide Vicente: la rotura es más corta (las piezas resbalan y se deshacen dentro del marco); la cabecera va sin compra mientras la del cartel está entera en pantalla (antes la llevaba desde los 44 px); y en la vuelta de la 404 se ven dos compras durante 0,29 s, una yéndose, donde antes había un vuelo de 0,54 s.
- `MARGEN` de la rotura adelantada: a 0 (lo puesto) o a 0,5 (ver «El título a la vista al romper»). En el límite entre adelantar y no, la misma rueda cae a veces a un lado y a veces al otro (1024 × 768 a medio ritmo: de 50 a 133 ms de título en dos pasadas y 767 en las otras dos); con 0,5 ese límite queda donde el título ya aguanta más de medio segundo.
- La rotura adelantada, en una tableta con el dedo (768 px o más): la regla es la misma, pero no está medida.
- Sin probar en un teléfono de verdad.
