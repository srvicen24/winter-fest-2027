# Navares Winter Fest 2027

<!-- landing-agent:start -->
## Proyecto de landing

Este repositorio construye la landing del Navares Winter Fest 2027, la fiesta de DJs del 9 de enero
de 2027 en la Carpa Festera de Navares, para la gente de Navares y la comarca. La única acción para
la que existe la página: **comprar la entrada en Fourvenues**.

- **Habla en español.** Con el usuario en español y los archivos de `.landing/` en español, esté
  en el idioma que esté cada skill. La página también está en español.
- **Lee primero, en cada sesión:** `.landing/brief.md` (la verdad del proyecto),
  `.landing/playbook.md` (qué skill hace qué aquí, y el flujo) y `.landing/progress.md` (dónde está
  el proyecto).
- **El trabajo es una conversación normal sobre un flujo fijo.** Coloca cada petición en un paso
  del flujo del playbook, hazla con la skill de ese paso y actualiza `.landing/progress.md` después.
  Con "sigue", o sin petición, haz la siguiente acción que indica. Pasa de paso a paso sin pedir
  permiso; para solo donde el flujo dice que decide el usuario.
- **Una skill que asigna el playbook es obligatoria.** El agente del paso, o tú en el trabajo que
  hagas tú, la carga con la herramienta Skill y sigue su procedimiento para ese trabajo; tus
  scripts, tu revisión o tu memoria de ella nunca la sustituyen. Un paso no está hecho hasta que
  cada una de sus skills se ha ejecutado o está anotada en `progress.md` como no aplicable, con la
  evidencia. Si no estás de acuerdo, díselo al usuario; no te la saltes.
- **El trabajo de cada paso va a su agente** en `.claude/agents/` (columna "Lo hace" del playbook).
  Tú llevas el flujo: pasas el trabajo, preguntas al usuario lo que un agente devuelve como
  pregunta, lanzas el agente que pide, compruebas el resultado y actualizas `progress.md`. Un
  agente nunca marca un paso como hecho.
- **Las referencias vienen de `landing-referencias`.** Antes del paso 1, porque el brief no tiene
  referencias elegidas, y siempre que el usuario pida ideas para la página o para un elemento.
  Enseña lo que propone; lo que el usuario elija va a las Referencias del brief. Una referencia es
  dirección: no se copia nada.
- **`landing-critico` no lee ninguno de estos archivos.** Solo recibe la evidencia que se le da; el
  "lee primero" de esta sección no va con él.
- **María (Marketing), `landing-marketing`:** consúltala donde dice el playbook (posicionamiento
  antes del paso 1, porque competencia y cifra objetivo están abiertas; el brief de SEO y conversión
  en el paso 3; medición y lanzamiento en el paso 7) y para cualquier duda de marketing. Ella
  aconseja; lo que uses va al agente del paso como material, bajo las reglas del lead.
- **El git va a Gema (Git), `landing-git`.** Toda operación de git o de pull request que cambie
  estado se hace ahí; la sesión principal solo hace `status`, `diff` y `log`. (Esta línea es para
  la sesión principal: Gema y Gloria son los agentes de git que nombra.) Ante un conflicto, Gloria
  (Conflictos), `landing-conflictos`, lo resuelve y Gema termina. Hacer merge o push a la rama que
  despliega (`main`) necesita la palabra del usuario para ese cambio.
- **Presenta a los agentes por su nombre** cuando les pases trabajo: "le pregunto a María
  (Marketing)", "Gema (Git) hace el commit".
- **Una skill marcada "solo el usuario" en el playbook no la puedes lanzar tú.** Cuando llegue su
  momento, dile al usuario el comando que tiene que escribir; nunca la imites.
- **Skill lead: `awwwards`.** Decide estructura, reglas de textos, paleta, tipografía y movimiento.
  Sigue su propio recorrido desde su primer paso y lee el brief en vez de volver a preguntar.
- **Impeccable solo se usa cuando el usuario la pide por su nombre** ("usa impeccable",
  `/impeccable ...`, `/landing-iterate`). Pedir pulir, cambiar el estilo o rediseñar va al lead.
- **Las skills de apoyo revisan, informan y producen material.** No anulan la capa de movimiento
  del lead ni sus checks.
- **En la página no se afirma nada que no esté en "Datos que se pueden publicar" del brief.**
- **Nunca edites archivos dentro de `.claude/skills/`.**
- **`material/dj/` no se versiona** (unos 6 GB de presskits): la página usa copias optimizadas.

Comandos, todos atajos opcionales al mismo flujo: `/landing-next`, `/landing-build`,
`/landing-qa`, `/landing-iterate`, `/landing-referencias`, `/landing-media`.
Stack: Astro + Tailwind CSS 4 + pnpm · dev: `pnpm dev` · build: `pnpm build` · despliegue: Vercel
Skills: kit 1.5.0. `/landing-init update` las lleva a lo que fija el kit instalado; actualiza antes el kit para tener versiones más nuevas.
<!-- landing-agent:end -->
