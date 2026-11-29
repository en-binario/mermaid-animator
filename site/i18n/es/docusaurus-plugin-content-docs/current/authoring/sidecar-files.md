---
title: Archivos auxiliares
description: Guarda la configuración, los subtítulos, los capítulos y las posiciones de topología de Mermaid Animator en un archivo <archivo>.animator.json junto al código fuente, validado por un esquema JSON.
---

# Archivos auxiliares

¿Prefieres mantener tu código Mermaid libre de anotaciones? Guarda la configuración, los subtítulos, los capítulos y las
posiciones de topología junto a él en `<archivo>.animator.json`, por ejemplo `README.md.animator.json` o
`flow.mmd.animator.json`. VS Code lo autocompleta y valida con el esquema JSON incluido.

```json5
{
  "version": 1,
  "diagrams": {
    "sign-in": {                                   // el @id del diagrama, o "#2" para el segundo diagrama
      "settings": { "view.default": "split", "playback.speed": 1.25 },
      "captions": { "lookup-user": "Auth looks the user up.", "#4": "The database returns the hash." },
      "chapters": [{ "title": "Credentials", "firstStep": "#1" }],
      "topology": { "layout": "manual", "positions": { "U": [40, 160], "G": [260, 160] } }
    }
  }
}
```

## Claves

- Los **diagramas** se indexan por su [`@id`](annotations.md#directives) o, si no tienen uno, por `#<n>`, su posición en
  el archivo (empezando en 1).
- Los **pasos** se referencian mediante `#<número>`, mediante [`@step-id`](annotations.md#directives) o por el contenido
  o identificador estructural del paso. Corregir una errata en una etiqueta no deja huérfano su subtítulo. Usa
  `@step-id` para referencias que sobrevivan a cualquier edición.
- Cualquier entrada que deje de coincidir con un paso se marca con una advertencia en el archivo auxiliar en lugar de
  descartarse en silencio.

## Prioridad

Los ajustes del archivo auxiliar tienen mayor prioridad que la configuración de usuario y del área de trabajo, y menor
que el front matter y las anotaciones (consulta [De dónde vienen los ajustes](annotations.md#where-settings-come-from)).
Los cambios en el archivo auxiliar se aplican de inmediato a los paneles abiertos.

## Escribirlo desde el panel

La extensión escribe el archivo auxiliar solo cuando se lo pides, conservando sus comentarios y formato:

- **Guardar el diseño de la topología** pasa al archivo las posiciones que arrastraste en un diseño `manual` (guardadas
  por área de trabajo hasta entonces).
- **Guardar la configuración actual como predeterminada del diagrama** guarda la velocidad, la vista y la cámara.

En áreas de trabajo que no son de confianza los archivos auxiliares se leen pero nunca se escriben.

## El esquema

El esquema está publicado en
[`https://mermaid-animator.enbinario.com/schemas/animator.schema.json`](pathname:///schemas/animator.schema.json) e
incluido en la extensión, que lo aplica a todos los archivos `*.animator.json`. Para usarlo en otro editor, añade:

```json
{
  "$schema": "https://mermaid-animator.enbinario.com/schemas/animator.schema.json"
}
```
