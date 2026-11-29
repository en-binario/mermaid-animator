---
title: Narrar, explorar y presentar
description: Subtítulos, capítulos, el inspector, enfoque en participantes, búsqueda, bucles A–B, la transcripción y el modo presentación en Mermaid Animator.
---

# Narrar, explorar y presentar

## Subtítulos y capítulos {#captions-and-chapters}

`%% @caption "…"` narra un paso en la franja de subtítulos, con `**negrita**`, `*cursiva*` y `` `código` ``.
`%% @chapter "…"` divide el flujo en capítulos, que aparecen como marcas en la barra de progreso; salta entre ellos con
`Shift+→` y `Shift+←`.

```mermaid
sequenceDiagram
    %% @chapter "Place order"
    %% @caption "The customer confirms the basket."
    Customer->>+Shop: Confirm order
    %% @chapter "Payment"
    Shop->>Payments: Authorise card
```

Los subtítulos también pueden vivir en un [archivo auxiliar](../authoring/sidecar-files.md), indexados por paso. Oculta
la franja con [`display.showCaptions`](../reference/settings.md#mermaidanimator-display-showcaptions).

## Inspector

Pulsa `D` para abrir el inspector: el paso actual, su fragmento e iteración de bucle, un enlace a su línea, los
participantes, los capítulos y las opciones de rama. Se sitúa junto al diagrama en paneles anchos y se abre como hoja en
paneles estrechos.

## Enfoque

Haz clic en el encabezado de un participante para atenuar todo lo que no lo involucra; `Ctrl`/`Cmd`+clic añade más.
*Reproducir solo pasos enfocados* en el inspector omite el resto, que se muestra sombreado en la barra de progreso.
`Esc` limpia el enfoque.

## Búsqueda

Pulsa `/` o `Ctrl`/`Cmd+F` para buscar participantes, mensajes, notas y subtítulos. Las coincidencias se resaltan en el
lienzo y en la barra de progreso; `Enter` salta a una coincidencia.

## Bucle A–B

`I` y `O` marcan un intervalo que la reproducción automática repite; `Shift+I` lo borra.

## Transcripción {#transcript}

Pulsa `R` para ver todo el flujo como una lista ordenada, accesible para lectores de pantalla y agrupada por capítulos.
Activa una entrada para saltar a ella.

## Presentación {#presentation}

Pulsa `P` o ejecuta **Mermaid Animator: Iniciar presentación**:

- El área del editor se maximiza y los controles del panel se ocultan tras 2 s.
- La cámara encuadra cada paso al 150 %
  ([`camera.presentationZoom`](../reference/settings.md#mermaidanimator-camera-presentationzoom)). El zoom que elijas al
  presentar se conserva solo para presentaciones.
- Los subtítulos cambian a una tipografía con serifas, y tarjetas de título y de capítulo presentan la historia
  ([`presentation.chapterCards`](../reference/settings.md#mermaidanimator-presentation-chaptercards)).
- Avanza con `→`, `Espacio` o un pasador de diapositivas (`PageDown`). `B` o `.` pone la pantalla en blanco, mantén
  pulsada `Z` para el puntero láser y `Esc` finaliza.

Activa [`presentation.zenMode`](../reference/settings.md#mermaidanimator-presentation-zenmode) para entrar también en
el modo Zen.
