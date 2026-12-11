# María (Marketing): posicionamiento antes del paso 1 (2026-12-11)

Material para `awwwards` y `landing-disenador`; todo pasa por `stop-slop`. EXISTE = ya publicado;
CONFIRMADO = en "Datos que se pueden publicar"; PROPUESTO = de María.

## Argumento (PROPUESTO con datos CONFIRMADOS)
La Tapa termina y la noche sigue en la Carpa Festera. El sábado 9 de enero de 2027, desde las 19:30,
Navares estrena su Winter Fest con Javi Boss, Dany BPM, Di Carlo y Rosee M, y con Sergio Sánchez,
Gaby Reales, Francis Alarte, DJ Requena, Jota, Saydun y DJ Llamas. Copas a 4 € y bocadillos,
montaditos y hamburguesas en la misma carpa. Primera edición, aforo para 1000 personas, entradas
promocionales ya a la venta en Fourvenues.
Fuera a propósito: género musical, hora de cierre, precio de entrada, edad, transporte, "últimas entradas".

## Orden de secciones en móvil (PROPUESTO; la maquetación es del lead)
1. Portada: nombre, primera edición, fecha · 19:30 · Carpa Festera, "después de la Tapa", botón principal y secundario.
2. Line-up: los cuatro primeros destacados y "con" los otros siete, en el orden del brief.
3. El día entero: XXIX Fiesta de la Tapa desde las 14:00 (tapa + quinto 2 €) y Winter Fest desde las 19:30.
4. Barra y comida: copas a 4 €; bocadillos, montaditos y hamburguesas.
5. Entradas: promocionales en Fourvenues; aforo 1000; dudas con el soporte de Fourvenues. Botón otra vez.
6. Cierre: @fiestasnavares y enlace a la web de la Tapa.
El botón de compra debe poder alcanzarse siempre en móvil (cómo, lo decide el lead).

## Botones
- Principal: "Comprar entradas" (las mismas palabras que la web de la Tapa).
- Secundario: "Ver el line-up" (ancla interna).

## SEO
- Title: `Navares Winter Fest · 9 de enero de 2027 · Entradas`
- Description: `Sábado 9 de enero de 2027 a las 19:30, en la Carpa Festera de Navares, después de la Tapa. Javi Boss, Dany BPM, Di Carlo y Rosee M. Entradas en Fourvenues.`
- JSON-LD `MusicEvent`: name, description, startDate `2027-01-09T19:30:00+01:00`, eventStatus
  Scheduled, Offline, location Place "Carpa Festera de Navares" (Caravaca de la Cruz, Región de
  Murcia, ES), maximumAttendeeCapacity 1000, performer los 11 nombres, offers url de Fourvenues
  InStock, image la OG, url https://winterfest.fiestadelatapanavares.es/. Sin endDate, price ni
  organizer (organizer necesita el visto bueno del usuario).

## Enlace de compra
La web de la Tapa enlaza a `https://site.fourvenues.com/es/fiestas-de-navares/events/navares-winter-fest-09-01-2027-HVQO`;
el brief da `https://www.fourvenues.com/fiestas-de-navares/HVQO`. `landing-tester` comprueba que
llevan al mismo evento.

## Preguntas abiertas para el usuario (no bloquean)
1. ¿Compra sobre todo quien ya está en la Tapa, o gente de fuera que viene por los DJs? Cambia qué abre la portada.
2. ¿Las entradas promocionales tienen fecha de fin, cupo o un precio siguiente publicable?
3. ¿Hay otro plan concreto esa noche en la comarca con el que se compare?
