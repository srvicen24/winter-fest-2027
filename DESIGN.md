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
| ground | `#061226` | fondo, la noche helada detrás de la isla |
| ink | `#EEF6FF` | texto, nieve |
| muted | `#93AECD` | texto secundario (AA sobre ground: 8,1:1) |
| line | `rgba(238,246,255,0.14)` | filetes y bordes de las esquirlas |
| accent | `#4FD8FF` | el cian del "9" del cartel: la luz de la fiesta. Fecha, hora, foco y lo que se enciende cuando algo cruje (la luz entre las esquirlas, el relleno de la píldora y los enlaces al señalarlos, el destello de las grietas) |
| frost | `#CFE8FF` | botón principal (píldora) en reposo, tinte de las luces en el duotono, la grieta dibujada bajo el nombre activo del line-up |
Justificación de un azul que podría parecer "gradiente de IA": viene del cartel, que es la
identidad; no hay degradados morados ni manchas de luz.

**La niebla se quitó (2026-12-14, ronda 6).** Entre la portada y el escenario hubo un banco de
niebla en `frost` desde la pasada 2, retocado en la 4 y en la 5. Tres críticos seguidos, cada uno
sin ver el anterior, lo leyeron igual: elipses grises difuminadas. Era el accesorio más débil de
la página y el único que no salía del cartel, así que se aplicó el "quita un accesorio" de la
Fase 4 del lead en vez de otro retoque. No queda ninguna capa entre la portada y el escenario:
ni marcado, ni estilos, ni código en el driver.
**El relevo: una sola isla de la portada al escenario (2026-12-15, ronda 7).** Sustituye a la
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
- Grietas y cifras rotas: crujen una vez al entrar en pantalla (clase puesta por ScrollTrigger;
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
  El verbo es el del concepto, crujir y soltarse:
  | Qué | Cuándo | Cuánto | Curva |
  |---|---|---|---|
  | Salida: las placas (una copia de la página, partida por la grieta) se separan 5 px y se enciende la luz de la grieta | 0 | 0,14 s | `--ease-crack` |
  | Salida: quietas, con la grieta encendida, hasta que llega la página | 0,14 s | 0,16 s | |
  | Entrada: el texto de la página que se va (titular, párrafo, botones) se deshace en sus placas | 0 | 0,22 s | `power1.out` |
  | Entrada: las placas se sueltan, una hacia arriba y otra hacia abajo; por el hueco se ve la página nueva | 0 | 0,85 s (la de abajo sale 60 ms después) | `power3.inOut` |
  | Entrada: la luz se apaga | 0,05 s | 0,35 s | `--ease-soft` |
  | Entrada: el trozo de isla viaja de su sitio en una página a su sitio en la otra, y su recorte pasa de esquirla a isla entera (o al revés) | 0,12 s | 1,10 s | `power2.inOut` |
  | En la portada: el trozo se funde sobre la isla del vídeo | 1,22 s | 0,35 s | `--ease-soft` |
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
1 PORTADA (Escena)                         2 DESHIELO (escenario fijo, 2 pantallas)
┌───────────────────────────────────────┐  ┌───────────────────────────────────────┐
│Winter Fest Navares   [Comprar entradas]│  │        ◆   ◆                          │
│      ~~ bucle: isla flotando ~~        │  │   ◆    LA TAPA ACABA Y LA NOCHE  ◆    │
│                                        │  │      SIGUE EN LA CARPA FESTERA        │
│WINTER                                  │  │  ◆   SÁBADO 9 DE ENERO · 19:30   ◆    │
│FEST  (mega, col 1)                     │  │        ◆      ◆      ◆                │
│Sáb 9 ene · 19:30 · Carpa   faltan 28 d │  └───────────────────────────────────────┘
└───────────────────────────────────────┘  esquirlas de la isla abriéndose en capas
3 LINE-UP (Lista índice)                   4 EL DÍA ENTERO (Datos)
┌───────────────────────────────────────┐  ┌───────────────────────────────────────┐
│JAVI BOSS ─────────────── [foto azul]   │  │14:00  XXIX Fiesta de la Tapa          │
│DANY BPM                                │  │       tapa + quinto, 2 €  → web Tapa  │
│DI CARLO                                │  │19:30  Navares Winter Fest             │
│ROSEE M                                 │  │       Carpa Festera                   │
│Sergio Sánchez ✻ Gaby Reales ✻ ...      │  └───────────────────────────────────────┘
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
**Compra en la portada (2026-12-13, pasada 3).** En escritorio la píldora de la portada era la
más pequeña de la composición. Ahora habla como la gigante del final (display condensada, en
mayúsculas, hasta 2,15 rem), va sola en su fila y debajo quedan la cuenta atrás y "Ver el
line-up". La portada tiene ya su vídeo a sangre (imagen fija como respaldo y con movimiento
reducido), con velo de `ground` arriba y abajo.
**Portada en el teléfono (2026-12-15, ronda 7).** La imagen ya no llena la portada a lo alto: va a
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
**Pausa del vídeo (2026-12-13, pasada 4).** "Pausar el vídeo" va en la primera fila de la columna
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
miniatura en línea junto al nombre, sin depender del hover.
**Retratos (2026-12-15, ronda 7).** El duotono en navy fundía las fotos con el fondo. Tres cambios:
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
**Pie (2026-12-15, ronda 7).** Eran dos enlaces y una línea. Ahora cierra con el lenguaje del
sitio: lo abre una grieta (el corte de las secciones, que cruje al entrar) en vez de un filete;
de ella cuelga la última esquirla de la isla, arriba a la derecha (la misma del 404:
`Esquirla.astro`); y debajo de los enlaces va el día de la fiesta de lado a lado en `accent`,
partido por una grieta como la hora de "El día" (`.rota--pie`), que es lo último que se lee.
Ningún texto nuevo: es el día de la línea de la portada (`hero.when`) sin la hora, "Sáb 9 ene
2027"; con la hora, la línea entera salía dos veces en la página. El pie recorta por los lados
(`overflow-x: clip`): la esquirla, girada, se salía 19 px a 390 de ancho y ensanchaba la página
(el menú y la barra de compra quedaban cortados). En el teléfono el pie deja al final el hueco
de la barra de compra, que ahora vuelve (ver "Cabecera").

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
