---
title: Secuencia, topología, vista dividida
description: Las vistas de secuencia, topología y dividida de un diagrama de secuencia Mermaid, la transición entre ellas, los diseños, el minimapa y los nombres de participantes al acercar el zoom.
---

# Secuencia, topología, vista dividida

Un diagrama de secuencia puede mostrarse de tres maneras, todas sobre la misma línea de tiempo. La vista predeterminada
proviene de [`mermaidAnimator.view.default`](../reference/settings.md#mermaidanimator-view-default), y
`%% @animator view=topology` la fija para un diagrama concreto.

## Secuencia

La vista clásica: participantes en la parte superior, líneas de vida hacia abajo y mensajes en orden.

## Topología

Pulsa `T` para ver los mismos pasos como un mapa de servicios en vivo:

- los participantes pasan a ser nodos, con forma según su tipo (actor, base de datos, cola y demás;
  [`@type`](../authoring/annotations.md#directives) fija la forma);
- los grupos `box` se convierten en agrupaciones;
- los mensajes se fusionan en aristas con distintivos `×n`, y los mensajes de retorno discurren como carriles
  discontinuos junto a su petición
  ([`topology.returnMessages`](../reference/settings.md#mermaidanimator-topology-returnmessages));
- cada paso envía un pulso a lo largo de su arista.

Pasa el cursor por una arista para ver la lista de sus mensajes y saltar a cualquiera de ellos; haz clic en un nodo para
enfocarlo.

## Transición entre vistas

Cambiar entre Secuencia y Topología se anima por identidad: los encabezados viajan hasta convertirse en nodos y las
flechas los siguen y se fusionan en aristas, sin perder tu paso ni el enfoque. Con movimiento reducido se realiza un
breve fundido cruzado.

## Vista dividida

Pulsa `S` para ver ambas vistas lado a lado (apiladas en paneles estrechos) sobre una sola línea de tiempo, cada una con
su propia cámara. Al pasar el cursor sobre un elemento se resalta su equivalente en la otra vista.

## Diseños

| Diseño | Qué hace |
|---|---|
| `layered` (predeterminado) | De izquierda a derecha o de arriba abajo ([`topology.direction`](../reference/settings.md#mermaidanimator-topology-direction): `LR` o `TB`) |
| `force` | Un diseño determinista basado en fuerzas |
| `manual` | Arrastra los nodos; las posiciones se recuerdan para ese diagrama. *Restablecer el diseño de la topología* las olvida, y *Guardar el diseño de la topología* las escribe en un [archivo auxiliar](../authoring/sidecar-files.md) |

Establécelo con [`topology.layout`](../reference/settings.md#mermaidanimator-topology-layout). Las aristas pueden ser
`curved`, `orthogonal` o `straight`
([`topology.edgeStyle`](../reference/settings.md#mermaidanimator-topology-edgestyle)), y su grosor sigue el número de
mensajes o es `uniform` ([`topology.edgeWeight`](../reference/settings.md#mermaidanimator-topology-edgeweight)).

## Minimapa

Una vista general en la esquina siempre que el dibujo sea mayor que la vista: arrastra el marco para desplazarte o haz
clic para saltar allí ([`display.showMinimap`](../reference/settings.md#mermaidanimator-display-showminimap)).

## Quién es quién al acercar el zoom

- Cuando los encabezados de los participantes quedan fuera de la vista, una banda fina en la parte superior de la vista
  de secuencia nombra cada línea de vida visible. Haz clic en un nombre para enfocarlo.
- Los participantes del paso actual que quedan fuera a la izquierda o a la derecha muestran un marcador en ese borde;
  haz clic en él para desplazarte hasta allí
  ([`display.participantNames`](../reference/settings.md#mermaidanimator-display-participantnames)).
- Los extremos de la flecha que se está reproduciendo se etiquetan con los nombres del emisor y del receptor cuando sus
  encabezados no están a la vista
  ([`display.arrowEndNames`](../reference/settings.md#mermaidanimator-display-arrowendnames): `auto` por defecto, o
  `always` / `off`).
