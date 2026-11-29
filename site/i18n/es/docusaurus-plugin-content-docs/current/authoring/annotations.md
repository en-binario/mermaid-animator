---
title: Anotaciones
description: "Refina una animación Mermaid con comentarios %% @ que otros renderizadores ignoran: las directivas, su ámbito y los ajustes de @animator."
---

# Anotaciones

Las anotaciones refinan una animación sin romper el diagrama en ningún otro lugar. Mermaid trata las líneas que empiezan
por `%%` como comentarios, por lo que GitHub, GitLab y otros renderizadores las ignoran.

```mermaid
sequenceDiagram
    %% @id checkout
    %% @title "Checkout — happy path"
    %% @animator camera=follow future=ghosted
    actor U as Customer
    participant W as Web App
    participant P as Payments
    %% @type database
    participant L as Ledger

    %% @chapter "Place order"
    %% @caption "The customer confirms the basket."
    U->>+W: Confirm order
    %% @latency 45ms
    W->>+P: Authorise card
    %% @iterations 2
    %% @caption "Payments retries the ledger write once on contention."
    loop Retry on contention
        P->>L: Write entry
        L-->>P: Ack
    end
    P-->>-W: Authorised
    %% @pause 1.5s
    W-->>-U: Order confirmed
```

Una anotación es `%% @nombre` seguido de sus argumentos: texto entre comillas (`"Place order"`), una duración (`1.5s`,
`300ms`), un número (`2`, `0.5x`), una palabra, una lista separada por comas o pares `clave=valor`. Las directivas de
Mermaid (`%%{ … }%%`) no son anotaciones y se pasan a Mermaid sin modificar.

## Ámbito

- Las directivas de **diagrama** se aplican a todo el diagrama sin importar dónde aparezcan; por convención colócalas al
  principio.
- Las directivas de **instrucción** se aplican a la **siguiente instrucción que produzca un paso**: un mensaje, nota,
  transición de estado, commit o fragmento. Las declaraciones (`participant`, `actor`, `box`) no producen pasos y se
  omiten, salvo para `@type`, que se aplica a la siguiente declaración.
- Las directivas de **fragmento** se aplican a la siguiente apertura de fragmento (`loop`, `alt`, …).
- Varias directivas de instrucción pueden apilarse en líneas consecutivas.

## Directivas {#directives}

| Directiva | Ámbito | Argumentos | Efecto |
|---|---|---|---|
| `@animator` | Diagrama | `clave=valor …` | Ajustes para este diagrama; consulta [más abajo](#animator) |
| `@id` | Diagrama | una palabra | Identificador estable para claves de [archivo auxiliar](sidecar-files.md) y [enlaces a un paso](../guide/export.md#links-to-a-step) |
| `@title` | Diagrama | `"texto"` | Título del panel, de la tarjeta de título en presentación y de las exportaciones |
| `@chapter` | Instrucción | `"título"` | Inicia un capítulo en el paso siguiente |
| `@caption` | Instrucción | `"texto"` | Subtítulo del paso siguiente; las líneas `@caption` consecutivas se unen |
| `@pause` | Instrucción | una duración | Reposo tras el paso siguiente, en lugar del tiempo de lectura adaptativo |
| `@duration` | Instrucción | una duración | Duración de la transición del paso siguiente |
| `@speed` | Instrucción | un número, p. ej. `0.5x` | Multiplicador de velocidad solo para el paso siguiente |
| `@emphasis` | Instrucción | — | Dibuja el paso siguiente con el estilo enfatizado |
| `@skip` | Instrucción | — | La instrucción siguiente se dibuja desde el inicio y no produce paso |
| `@with-next` | Instrucción | `[n]` | Fusiona el paso siguiente con los *n* posteriores (1 por defecto) en un solo paso |
| `@step-id` | Instrucción | un slug | Identidad fija para el paso siguiente, para referencias en archivos auxiliares y enlaces a pasos. Los duplicados son un error |
| `@focus` | Instrucción | ID de participantes | La cámara encuadra a estos participantes en el paso siguiente (seguimiento, cinematográfica y encuadre de presentación) |
| `@latency` | Instrucción | una duración | Latencia modelada del mensaje siguiente, mostrada en el inspector |
| `@iterations` | Fragmento | un número | Iteraciones que se reproducen en el siguiente `loop` |
| `@branch` | Fragmento | `1` (base 1), `"etiqueta"`, `all`, `ask`, `skip` | Rama que se reproduce en el siguiente `alt` / `opt` / `critical` |
| `@type` | Declaración | `participant`, `actor`, `database`, `queue`, `collections`, `boundary`, `control`, `entity` | Forma del nodo de la siguiente declaración en la vista de topología |

Los errores se comunican en el panel Problemas: una directiva desconocida (con corrección *¿Quisiste decir…?*), un
argumento no válido, una directiva sin instrucción a la que aplicarse o un número de `@branch` fuera de rango.

## `@animator` {#animator}

`@animator` establece cualquiera de estas opciones para un diagrama concreto mediante un nombre corto:

| Clave | Configuración |
|---|---|
| `speed` | [`playback.speed`](../reference/settings.md#mermaidanimator-playback-speed) (0.25–4) |
| `autoplay` | [`playback.autoplay`](../reference/settings.md#mermaidanimator-playback-autoplay) |
| `overview` | [`playback.initialOverview`](../reference/settings.md#mermaidanimator-playback-initialoverview) |
| `dwell`, `dwellMs` | [`playback.dwell`](../reference/settings.md#mermaidanimator-playback-dwell), [`playback.dwellMs`](../reference/settings.md#mermaidanimator-playback-dwellms) |
| `onEnd` | [`playback.onEnd`](../reference/settings.md#mermaidanimator-playback-onend) |
| `reverse` | [`playback.reverse`](../reference/settings.md#mermaidanimator-playback-reverse) |
| `startAt` | [`playback.startAt`](../reference/settings.md#mermaidanimator-playback-startat) |
| `notes` | [`playback.notes`](../reference/settings.md#mermaidanimator-playback-notes) |
| `iterations` | [`playback.loopIterations`](../reference/settings.md#mermaidanimator-playback-loopiterations) |
| `branches` | [`playback.altBranches`](../reference/settings.md#mermaidanimator-playback-altbranches) |
| `parallel` | [`playback.parallel`](../reference/settings.md#mermaidanimator-playback-parallel) |
| `future` | [`display.futureSteps`](../reference/settings.md#mermaidanimator-display-futuresteps) |
| `past`, `trail` | [`display.pastSteps`](../reference/settings.md#mermaidanimator-display-paststeps), [`display.trailLength`](../reference/settings.md#mermaidanimator-display-traillength) |
| `motion` | [`motion.profile`](../reference/settings.md#mermaidanimator-motion-profile) |
| `indicator` | [`motion.travelIndicator`](../reference/settings.md#mermaidanimator-motion-travelindicator) |
| `camera` | [`camera.mode`](../reference/settings.md#mermaidanimator-camera-mode) |
| `view` | [`view.default`](../reference/settings.md#mermaidanimator-view-default) |
| `layout`, `direction` | [`topology.layout`](../reference/settings.md#mermaidanimator-topology-layout), [`topology.direction`](../reference/settings.md#mermaidanimator-topology-direction) |
| `returns` | [`topology.returnMessages`](../reference/settings.md#mermaidanimator-topology-returnmessages) |

```mermaid
sequenceDiagram
    %% @animator speed=1.25 view=split camera=follow future=ghosted overview=false
```

## De dónde vienen los ajustes {#where-settings-come-from}

De menor a mayor prioridad:

1. Valores predeterminados integrados
2. Configuración de usuario
3. Configuración del área de trabajo y de carpeta
4. El [archivo auxiliar](sidecar-files.md)
5. El front matter de Mermaid y `%%{init}%%`, para opciones propias de Mermaid como el tema
6. `@animator`
7. Anotaciones de instrucción y de fragmento
8. Cambios que hagas en el panel, solo para la sesión actual (salvo que los guardes en el archivo auxiliar)

## Ayuda en el editor

- Escribir `%% @` sugiere directivas y sus valores: participantes, etiquetas de rama, claves y valores de `@animator`.
- Pasar el cursor sobre una directiva muestra qué hace y a qué instrucción y paso se aplica.
- Los nombres desconocidos ofrecen una corrección rápida en un clic.
- **Mermaid Animator: Insertar anotación…** añade una encima de la instrucción actual.
- Los nombres de las directivas se resaltan en el editor
  ([`annotations.highlight`](../reference/settings.md#mermaidanimator-annotations-highlight)).
