---
description: Hace el siguiente paso de la landing del Winter Fest y dice dónde está
---
Lee `.landing/progress.md`, `.landing/playbook.md` y `.landing/brief.md`.
Sin argumento: haz la "Siguiente acción" de progress.md con la skill que el flujo del playbook da a
ese paso, y sigue por los pasos siguientes hasta que uno pare por el usuario.
Con argumento, colócalo en el flujo como dice el playbook y hazlo. $ARGUMENTS
Cada skill que el playbook asigna al paso se carga y se ejecuta para su trabajo; un paso con una
skill todavía "pendiente" en progress.md no está hecho.
Después actualiza `.landing/progress.md` e informa en cinco líneas o menos: qué se hizo, el
resultado de los checks que corrieron, qué queda abierto, y la siguiente acción o la única pregunta
que necesitas que te respondan.
