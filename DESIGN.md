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

**Scroll:** Lenis en toda la página, suave y nunca secuestrado: el escenario fijo dura como mucho
dos pantallas y el resto de la página corre libre.

## Fase 2: Sistema de dirección de arte

### Paleta (sale del cartel: noche polar, nieve, el "9" cian)
| Rol | Hex | Uso |
|---|---|---|
| ground | `#061226` | fondo, la noche helada detrás de la isla |
| ink | `#EEF6FF` | texto, nieve |
| muted | `#93AECD` | texto secundario (AA sobre ground: 8,1:1) |
| line | `rgba(238,246,255,0.14)` | filetes y bordes de las esquirlas |
| accent | `#4FD8FF` | el cian del "9" del cartel: la luz de la fiesta. Fecha, hora, foco y lo que se enciende cuando algo cruje (la luz entre las esquirlas, el relleno de la píldora y los enlaces al señalarlos, el destello de las grietas) |
| frost | `#CFE8FF` | botón principal (píldora) en reposo, jirones de niebla al salir de la portada |
Justificación de un azul que podría parecer "gradiente de IA": viene del cartel, que es la
identidad; no hay degradados morados ni manchas de luz.

**Niebla (2026-12-12, pasada 2 de QA).** Ya no es una franja fija en lo alto del deshielo (en las
capturas parecía un fallo de render). Son jirones sueltos de `frost`, con huecos entre ellos, que
cruzan la pantalla de abajo arriba mientras se deja la portada y han salido antes de que el
escenario quede fijo: la isla se presenta limpia. Los mueve el driver del deshielo (transform), con
una deriva lateral lenta en reposo; con movimiento reducido no existen. Dirección tomada de
Tomorrowland Winter, no copiada.

### Tipografía
Una familia, dos personalidades: **Archivo** (Google, OFL, ejes de anchura 62 a 125 y peso).
- Display: Archivo ancho 62 a 75, peso 800 a 900, mayúsculas, cursiva para las líneas de fecha
  como en el cartel ("SÁBADO 9 ENERO"). Tracking -0,02 a -0,04 em, interlineado 0,85.
- Texto e interfaz: Archivo ancho 100, peso 400 y 600.
- Cinético: el eje de anchura de los nombres del line-up se estira al entrar en pantalla (de 62 a
  80), una sola vez.
- Números en `tabular-nums` (cuenta atrás, horas, precios).
Escala: la de typography.md (`--t-mega` a `--t-xs`), con `--t-mega` en mínimo 3,6 rem en el móvil.

### Retícula y ritmo
12 columnas en escritorio y 4 en el móvil; gutter `clamp(16px, 4vw, 48px)`; todo cuelga de las
columnas 1, 5 y 9. Espaciados por sección: pantalla completa (portada, deshielo), aireado (line-up),
normal (el día, la barra), ajustado (entradas y pie).

### Forma
Una regla: **solo las píldoras son redondas** (botones y barra fija, 999px). Todo lo demás tiene
arista viva de hielo: imágenes y bloques sin radio, cortados por clip-path.

**El deshielo fuera del escenario (2026-12-12, pasada 2 de QA).** El crítico entendía el deshielo
solo en el 404; en la portada el hielo era decorado. El motivo de la esquirla baja a las secciones
planas con cuatro gestos, todos con el mismo verbo, y el escenario sigue siendo el único momento
firma:
- Las fotos de los DJs son esquirlas: cuatro polígonos irregulares, uno por DJ, en vez de la
  esquina cortada. El suelo del duotono sube un punto (`ground` con un 26 % de `muted`) para que el
  canto se lea sobre la noche.
- Entre sección y sección hay una grieta (trazo quebrado con ramas), no un filete: al entrar cruje
  de izquierda a derecha encendida en `accent` y se enfría hasta quedar en una línea de hielo.
- Las dos cifras que son de la fiesta están rotas: `19:30` (la hora a la que se rompe el hielo) y
  el euro de `4 €`. La mitad desplazada es una copia sin texto para lectores de pantalla; `14:00`,
  la hora de la Tapa, va entera.
- La frase del escenario lo dice: "Sales de la Tapa y rompes el hielo en la Carpa Festera."

### Lenguaje de movimiento
- Ease única: `expo.out` para lo que entra y `power2.inOut` para lo arrastrado por el scroll.
- Crujido: 0,14 s; deslizamiento: 0,9 a 1,4 s; escalonado de 40 ms.
- Hover de primarios (2026-12-12, pasada 2 de QA): la píldora es hielo (`frost`) y al señalarla se
  inunda de `accent`, la luz de la fiesta, con un halo cian; el texto se parte en dos mitades por
  clip-path, sube la de arriba y entra la línea nueva. Antes se llenaba de `ink` y el cambio de
  `frost` a casi blanco no se veía. Texto `ground` sobre `accent`: 11,2:1.
- El golpe seco es instantáneo: color, relleno y línea cambian en el mismo fotograma en que llega
  el puntero, el foco o el dedo (el color nunca se anima); lo que se mueve es lo que viene después
  y la vuelta, que se suelta despacio. Así el estado final del hover se ve aunque la pestaña no
  esté pintando fotogramas.
- Enlaces de texto: los que van dentro de la página llevan subrayado en reposo; al señalarlos,
  texto y línea pasan a `accent`, la línea engorda al triple y la flecha da el golpe. Los del menú
  no llevan línea en reposo: al señalarlos se encienden y la línea aparece de golpe.
- Grietas y cifras rotas: crujen una vez al entrar en pantalla (clase puesta por ScrollTrigger;
  el golpe es `translate` en 0,14 s y la suelta, `rotate` en 1,3 s). Con movimiento reducido o sin
  JS ya están rotas y frías.
- Entrada de la portada (`data-intro`): la nieve empieza, la isla sube flotando 24 px, y "WINTER FEST"
  entra por líneas con máscara.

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
│4 €          Copas a 4 €.               │  │COMPRAR                                │
│(mega, 7 col) Bocadillos, montaditos    │  │ENTRADAS   (píldora gigante)           │
│             y hamburguesas en la carpa │  │Aforo 1000 · compra en Fourvenues      │
└───────────────────────────────────────┘  │@fiestasnavares · Fiesta de la Tapa    │
                                           └───────────────────────────────────────┘
Móvil: barra fija en píldora abajo con "faltan N días" y "Comprar entradas" (de Nameless Winter,
resuelta en móvil, que allí falla). Desaparece cuando la sección Entradas está en pantalla.
404: una esquirla sola flotando; "Esta página se ha derretido" y vuelta al inicio.
```
**Cabecera (2026-12-12, pasada 2 de QA).** Dos estados y ninguno más. Arriba del todo es
transparente. En cuanto la página se mueve es una barra: banda de `ground` con filete `line`, de
lado a lado, con la marca, el menú y, en escritorio, la píldora de compra; se queda al bajar y al
subir, también en el móvil y con movimiento reducido. (Antes la marca y el menú se apartaban al
bajar y volvían al subir, y la píldora llevaba un cerco grueso de `ground`: el crítico contó
demasiados estados.) La regla del lead de que la interfaz fija no choque con el contenido se cumple
con el fondo propio: nada se lee a través de la barra. La píldora solo se aparta mientras hay un
botón de compra de la página en pantalla (el de la portada o la píldora gigante): nunca dos. En el
móvil la compra es de la barra de abajo: una caja opaca en píldora sobre un velo de `ground`, y
cada sección termina con un hueco igual a la barra más 16 px.
Fotos de los DJs: un único tratamiento (duotono en CSS, recorte en esquirla); en móvil, miniatura
en línea junto al nombre, sin depender del hover.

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
