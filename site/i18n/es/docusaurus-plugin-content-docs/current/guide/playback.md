---
title: Reproducir un diagrama
description: Cómo reproduce Mermaid Animator un diagrama paso a paso, la vista general, la cámara, el zoom, los temas y la sincronización con el editor de código.
---

# Reproducir un diagrama

## La vista general y después los pasos

El paso 0 muestra el diagrama completo, encuadrado para que quepa en la vista, de modo que veas el conjunto antes de la
revelación. El primer paso lo limpia y a partir de ahí el diagrama se va construyendo paso a paso; volver al paso 0
recupera la vista general. Desactívala con
[`mermaidAnimator.playback.initialOverview`](../reference/settings.md#mermaidanimator-playback-initialoverview) o, para
un diagrama concreto, con `%% @animator overview=false`.

## Qué se anima

- Los mensajes se dibujan del emisor al receptor con un pulso en movimiento
  ([`motion.travelIndicator`](../reference/settings.md#mermaidanimator-motion-travelindicator): `pulse`, `comet` o
  `none`).
- Las activaciones suben y bajan; las notas, los participantes creados y las líneas de vida destruidas aparecen en su
  paso.
- Los marcos `loop` / `alt` / `opt` / `par` / `critical` / `break` / `rect` se iluminan mientras se reproducen sus
  pasos.
- Los **bucles** se repiten con un contador `n / N` en su pestaña
  ([`playback.loopIterations`](../reference/settings.md#mermaidanimator-playback-loopiterations) o
  [`@iterations`](../authoring/annotations.md#directives) para un bucle concreto). Las repeticiones posteriores a la
  primera se reproducen al doble de velocidad
  ([`playback.compressRepeats`](../reference/settings.md#mermaidanimator-playback-compressrepeats)).
- Los **carriles `par`** se reproducen a la vez, cada mensaje con su propio pulso
  ([`playback.parallel`](../reference/settings.md#mermaidanimator-playback-parallel)).
- **`alt` / `critical` / `opt`** reproducen la rama que elijas: en el inspector, con `%% @branch`, o sobre el lienzo
  cuando [`playback.altBranches`](../reference/settings.md#mermaidanimator-playback-altbranches) es `ask`.

Los pasos futuros y pasados pueden ocultarse, mostrarse tenues o atenuarse
([`display.futureSteps`](../reference/settings.md#mermaidanimator-display-futuresteps),
[`display.pastSteps`](../reference/settings.md#mermaidanimator-display-paststeps)), y el estilo de movimiento va desde
`formal` hasta `expressive`, `minimal` o `none`
([`motion.profile`](../reference/settings.md#mermaidanimator-motion-profile)). Se respeta la preferencia de movimiento
reducido.

Todos los demás tipos de diagrama de Mermaid (diagramas de flujo y el resto) los dibuja Mermaid y se abren con una
revelación genérica y ordenada, con el mismo transporte, cámara y exportación.

## Transporte

Reproduce y pausa (`Espacio`), avanza o retrocede (`→` `←`), salta al primer o último paso (`Home` `End`), ve a un paso
por número o texto (`G`), cambia la velocidad (`[` `]`), activa el bucle (`L`) y arrastra la barra de progreso, que se
ajusta al paso más cercano al soltarla
([`scrubber.snap`](../reference/settings.md#mermaidanimator-scrubber-snap)). Tras cada paso la animación reposa durante
un tiempo de lectura que se adapta al contenido
([`playback.dwell`](../reference/settings.md#mermaidanimator-playback-dwell)).

## Cámara

Con *La cámara sigue la reproducción* activada (el botón del ojo o `C`), la cámara mantiene visible cada paso con un
zoom estable: 100 % por defecto ([`camera.playZoom`](../reference/settings.md#mermaidanimator-camera-playzoom)).

- Solo aleja el zoom, nunca por debajo del 75 %, cuando un paso es demasiado ancho para caber.
- Nunca deja la mayor parte de la vista vacía: el dibujo permanece pegado a los bordes de la vista, o centrado cuando es
  más pequeño.
- Desplaza, haz scroll o cambia el zoom cuando quieras: el seguimiento sigue activado y, si la animación se estaba
  reproduciendo, se pausa. Pulsa reproducir (o avanza un paso) y la cámara vuelve al paso actual con el zoom que
  elegiste, que se mantiene (incluso al repetir) hasta que abras otro diagrama.
- Solo el botón del ojo o `C` desactivan el seguimiento.

`F` encuadra el paso actual y `0` ajusta el diagrama completo.

## Zoom

El grupo de zoom de la barra de herramientas muestra el zoom actual: `−` y `+` alejan y acercan (como las teclas `-` y
`+`), y al hacer clic en el porcentaje se ofrece del 25 % al 400 % y *Ajustar*. `Ctrl`/`Cmd` + rueda o pellizcar hace
zoom alrededor del puntero.

## Temas

El diagrama y los controles del panel tienen temas independientes.

- **Tema del diagrama.** El botón *Tema del diagrama* de la barra de herramientas cambia únicamente el diagrama:
  *Seguir el tema del editor*, *Ivory*, *Graphite* y *Alto contraste* (las paletas Ink & Ivory); los temas propios de
  Mermaid *Default*, *Neutral*, *Dark*, *Forest*, *Base*, *Neo*, *Neo dark*, *Redux*, *Redux dark*, *Redux color* y
  *Redux dark color*, que también colorean los diagramas de secuencia dibujados de forma nativa; y *Monocromo*. La
  elección se guarda en [`theme.diagram`](../reference/settings.md#mermaidanimator-theme-diagram) (en la configuración
  del área de trabajo si esta lo define, o en la de usuario en caso contrario) y todos los paneles abiertos cambian a la
  vez.
- **Controles.** La barra de herramientas, los menús, el inspector y el transporte siguen el tema de VS Code. Establece
  [`theme.ui`](../reference/settings.md#mermaidanimator-theme-ui) en `ivory`, `graphite` o `highContrast` para usar la
  estética Ink & Ivory.

## Etiquetas en negrita y cursiva

`<b>…</b>` / `<strong>…</strong>` e `<i>…</i>` / `<em>…</em>` en las etiquetas se muestran en negrita y cursiva, igual
que en la vista previa de Mermaid, en todas las vistas, tipos de diagrama y exportaciones. El ajuste de línea y el
tamaño de las cajas tienen en cuenta el formato. La búsqueda, la transcripción, los subtítulos y los lectores de
pantalla usan el texto sin etiquetas; el resto del HTML se conserva tal cual está escrito.

## El editor de código fuente

- El paso actual se resalta en el código fuente
  ([`sync.stepToEditor`](../reference/settings.md#mermaidanimator-sync-steptoeditor)).
- Hacer clic en una instrucción del editor mueve la reproducción a su paso
  ([`sync.cursorToStep`](../reference/settings.md#mermaidanimator-sync-cursortostep); `follow` también sigue los
  movimientos con teclado).
- **Alt + doble clic** sobre cualquier elemento del panel salta a su línea.
- Las ediciones se vuelven a dibujar en vivo
  ([`liveReload.enabled`](../reference/settings.md#mermaidanimator-livereload-enabled)), y el panel conserva tu
  posición.

## Errores de sintaxis

Los errores de sintaxis nunca dejan el panel en blanco: se mantiene el último dibujo válido, atenuado, con el mensaje de
error y un enlace *Mostrar en el código fuente*, y el problema aparece en el panel Problemas.

## Configuración

El botón de engranaje al final de la barra de herramientas del panel (o **Mermaid Animator: Abrir configuración**,
también disponible en la barra de título de la vista Diagramas Mermaid) abre el editor de Configuración filtrado por
Mermaid Animator. Todas las opciones están en la [referencia de configuración](../reference/settings.md).
