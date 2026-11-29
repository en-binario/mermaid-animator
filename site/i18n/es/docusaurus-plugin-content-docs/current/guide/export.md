---
title: Exportar y compartir
description: Exporta una animación Mermaid como GIF, vídeo WebM o MP4, SVG animado para un README de GitHub, reproductor HTML autónomo o imagen SVG o PNG, y comparte enlaces a un paso.
---

# Exportar y compartir

**Exportar…** (barra de herramientas, `E`, el CodeLens o **Mermaid Animator: Exportar…**) abre la hoja de exportación:
elige un formato y consulta una vista previa en vivo con la duración y el tamaño de archivo estimados. Las opciones que
no aplican al formato elegido aparecen deshabilitadas.

## Formatos

| Formato | Qué obtienes |
|---|---|
| **GIF** | GIF animado con paleta global (tramado opcional) y transparencia; se repite en bucle infinito, una vez o *n* veces |
| **WebM / MP4** | Vídeo VP9; MP4 (H.264) donde el codificador del editor lo admita. En caso contrario, la hoja lo indica y ofrece WebM |
| **SVG animado** | Se reproduce como imagen, por ejemplo en un README de GitHub; fotogramas clave CSS, sin scripts. *Exportar para GitHub (par claro + oscuro)* genera `nombre.light.anim.svg` y `nombre.dark.anim.svg` |
| **Reproductor HTML** | Un único archivo autónomo y sin conexión con transporte, control por teclado, capítulos y enlaces `#step=` / `#chapter=` |
| **SVG / PNG** | El fotograma actual (SVG autónomo con fuentes incrustadas; PNG a 1×, 2× o 3×, opcionalmente transparente), o copiado al portapapeles |

La hoja empieza con [`export.defaultFormat`](../reference/settings.md#mermaidanimator-export-defaultformat)
preseleccionado. *Exportar como GIF… / vídeo… / SVG animado… / reproductor HTML…* la abren con ese formato elegido;
asígnalos a un atajo con `"args": { "start": true }` para exportar directamente con tus valores predeterminados:

```json
{
  "key": "ctrl+alt+g",
  "command": "mermaidAnimator.export.gif",
  "args": { "start": true }
}
```

## Opciones para GIF y vídeo

Puedes elegir el intervalo (todos los pasos, capítulo actual, rango A–B, paso actual), la vista, la cámara (ajustar,
cinematográfica, actual), el tamaño predefinido, los fotogramas por segundo (12–60 fps), la velocidad, el tema, el
fondo, qué incrustar (subtítulos, tarjeta de título, contador de pasos, barra de progreso), la pausa final y la calidad.

Los fotogramas se renderizan y codifican en un hilo en segundo plano con temporización exacta por fotograma, y la
notificación de progreso ofrece **Cancelar**.

## Tema

Todos los formatos ofrecen *Actual* (el tema del diagrama en el panel, incluido un tema de Mermaid), *Ivory*, *Graphite*
y *Monocromo*.

**Monocromo** es un estilo formal para especificaciones, informes e impresión: texto y líneas negros, y formas y fondo
blancos. Los colores que define el propio diagrama (`style`, `classDef`, `linkStyle`, `rect rgb(…)`, colores de `box`,
variables de tema `%%{init}%%`) pasan a rellenos blancos con líneas y texto negros, de modo que los grupos, los `box` y
los sectores de gráficos circulares se distinguen únicamente por sus bordes y etiquetas, y una región `rect` deja de ser
visible. Elige *Monocromo* en el menú *Tema del diagrama* de la barra de herramientas para previsualizarlo en el panel.

[`export.theme`](../reference/settings.md#mermaidanimator-export-theme) define el tema con el que se abre la hoja y el
que utilizan *Exportar como SVG*, *Exportar como PNG* y *Copiar imagen*. Para un SVG animado, la paleta de GitHub y el
par claro + oscuro acompañan a *Actual*; cualquier otro tema genera un único archivo con esa paleta.

## Insertar debajo del diagrama

Después de exportar desde un archivo Markdown, **Insertar debajo del diagrama** añade una referencia de imagen tras el
cierre del bloque del diagrama, o un elemento `<picture>` para un par claro + oscuro.

## Notas sobre SVG animado

- El movimiento se muestrea a 30 Hz en fotogramas clave combinados, así que un flujo largo puede superar 1 MB. La hoja
  avisa y sugiere un GIF.
- Por defecto el archivo tiene fondo transparente y una paleta pensada para leerse tanto en el fondo claro como en el
  oscuro de GitHub. Ningún color único alcanza un contraste de 4,5:1 sobre `#ffffff` y `#0d1117` a la vez, por lo que
  las líneas y el texto llevan un fino halo contrastado. Para el mejor resultado en GitHub, usa el par claro + oscuro.
- [`export.svgAdaptiveTheme`](../reference/settings.md#mermaidanimator-export-svgadaptivetheme) también incrusta una
  paleta `prefers-color-scheme: dark`.

## Enlaces a un paso {#links-to-a-step}

**Copiar enlace al paso actual** (Paleta de comandos) copia un enlace como:

```text
vscode://enbinario.mermaid-animator/open?path=docs/checkout.md&diagram=checkout&step=confirm-order
```

Al abrirlo en VS Code se abre el archivo, el diagrama (por `@id` o posición) y el paso (por identificador de paso o por
número), o se indica qué no se pudo encontrar. En VS Code Insiders el enlace empieza por `vscode-insiders://`.

Los reproductores HTML exportados enlazan a pasos y capítulos con `#step=` y `#chapter=`.
