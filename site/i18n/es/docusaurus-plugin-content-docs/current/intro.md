---
slug: /
title: Introducción
description: Mermaid Animator es una extensión de VS Code que reproduce los diagramas Mermaid de tu repositorio como animaciones elegantes y navegables, y los exporta como GIF, vídeo, SVG animado o reproductor HTML.
sidebar_label: Introducción
---

# Mermaid Animator

**Mermaid Animator** es una extensión de VS Code que reproduce los diagramas Mermaid que ya tienes en tu repositorio
como animaciones elegantes y navegables, en archivos `.mmd` / `.mermaid` y en bloques ` ```mermaid ` dentro de
Markdown. No necesitas cambiar nada en tus diagramas: las ediciones aparecen en vivo y el panel conserva tu posición
mientras escribes.

## Qué hace

- **Diagramas de secuencia animados de forma nativa.** Los mensajes viajan del emisor al receptor, las activaciones
  suben y bajan, y los marcos `loop`, `alt`, `par` y demás se iluminan mientras se reproducen sus pasos. Consulta
  [Reproducir un diagrama](guide/playback.md).
- **Tres vistas de un mismo flujo.** La vista clásica de secuencia, un mapa de **topología** en vivo de los mismos
  pasos, o ambas lado a lado en la **vista dividida**. Consulta [Secuencia, topología, vista dividida](guide/views.md).
- **Todos los demás tipos de diagrama** (diagramas de flujo, estados, clases, ER, Gantt, circulares, mapas mentales,
  líneas de tiempo, grafos de Git y más) se abren con una revelación genérica y ordenada.
- **Cuenta la historia.** Subtítulos, capítulos, enfoque en un participante, búsqueda, transcripción y un modo de
  presentación con tarjetas de título y puntero láser. Consulta
  [Narrar, explorar y presentar](guide/narrate-and-present.md).
- **Compártelo.** Exporta como GIF, vídeo WebM o MP4, SVG animado que se reproduce en un README de GitHub, reproductor
  HTML autónomo, o imagen fija SVG o PNG. Consulta [Exportar y compartir](guide/export.md).
- **Refínalo sin romperlo.** Las [anotaciones](authoring/annotations.md) son comentarios de Mermaid que otros
  renderizadores ignoran; los [archivos auxiliares](authoring/sidecar-files.md) guardan esa misma configuración junto
  al código fuente.

```mermaid
sequenceDiagram
    %% @animator speed=1.25 future=ghosted camera=follow
    %% @caption "The customer confirms the basket."
    Customer->>+Shop: Confirm order
    %% @pause 1.5s
    Shop-->>-Customer: Confirmed
```

## Requisitos

- VS Code 1.95 o posterior, en escritorio o en la web.
- Nada más: el animador incluye todo lo que necesita y no realiza peticiones de red. Consulta
  [Accesibilidad y privacidad](accessibility-and-privacy.md).

La interfaz está disponible en inglés y en español.
