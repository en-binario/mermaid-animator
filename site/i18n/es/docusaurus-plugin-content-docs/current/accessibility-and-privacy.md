---
title: Accesibilidad y privacidad
description: Compatibilidad con teclado y lectores de pantalla en Mermaid Animator, cero telemetría, procesamiento sin conexión, almacenamiento local y privacidad del sitio web.
---

# Accesibilidad y privacidad

## Accesibilidad

- Todos los controles se pueden manejar con teclado y están etiquetados. Pulsa `?` en el panel para ver los
  [atajos](guide/keyboard.md).
- Cada paso se anuncia a los lectores de pantalla, por ejemplo: *«Paso 7 de 24. Gateway a Auth: verify token. En bucle
  Retry, iteración 2 de 3.»*
- La [vista de transcripción](guide/narrate-and-present.md#transcript) (`R`) ofrece todo el flujo en formato texto.
- Se respetan los temas de alto contraste, y el tema de diagrama *Alto contraste* está disponible en cualquier tema del
  editor.
- Se respeta la preferencia de movimiento reducido: las animaciones pasan a movimiento mínimo
  ([`motion.respectReducedMotion`](reference/settings.md#mermaidanimator-motion-respectreducedmotion)) y el cambio de
  vista usa un fundido cruzado.

## Idiomas

La interfaz está disponible en inglés y español, según el idioma de visualización de VS Code.

## Privacidad y cero telemetría

- **Sin telemetría ni peticiones de red.** Mermaid Animator no recopila analíticas, métricas de uso ni informes de
  errores, no realiza peticiones de red y no opera ningún servidor de EnBinario. El contenido de los diagramas, los
  nombres de archivo y las rutas nunca salen de tu equipo.
- **Exportaciones sin conexión.** Los reproductores HTML y los SVG exportados son autónomos y no hacen referencia a nada
  externo.
- **Confianza del área de trabajo.** En áreas de trabajo que no son de confianza, los diagramas se pueden ver y exportar,
  pero nunca se escriben [archivos auxiliares](authoring/sidecar-files.md).
- **Plataformas de terceros.** Instalar o ejecutar la extensión dentro de VS Code, VSCodium, Cursor u otro editor está
  sujeto a los términos de telemetría y privacidad de ese editor y de su registro (VS Code Marketplace u Open VSX).

## Datos locales almacenados en tu equipo

Todo lo que guarda Mermaid Animator permanece localmente en tu dispositivo:

| Almacenamiento | Qué se guarda | Cómo eliminarlo |
|---|---|---|
| `workspaceState` de VS Code | Posiciones manuales de los nodos de topología arrastrados antes de guardarlos en un archivo auxiliar | Ejecuta **Mermaid Animator: Restablecer el diseño de la topología** o borra el estado del área de trabajo |
| `settings.json` (usuario o área de trabajo) | Preferencias explícitas `mermaidAnimator.*` que hayas configurado | Edita o elimina las claves `mermaidAnimator.*` en la Configuración de VS Code |
| Archivos auxiliares `<archivo>.animator.json` | Configuración opcional, subtítulos, capítulos y diseño de topología guardados junto a un diagrama (solo en áreas de trabajo de confianza) | Elimina o edita el archivo `.animator.json` |
| Archivos exportados | Archivos GIF, WebM/MP4, SVG, PNG o HTML escritos únicamente donde elijas en el diálogo de guardado | Elimina los archivos exportados |

## Seguridad del webview y de las exportaciones

El webview del animador se ejecuta con una política de seguridad de contenido estricta (`default-src 'none'`,
`connect-src 'none'`, scripts bloqueados por nonce y solo fuentes e iconos empaquetados localmente). Los reproductores
HTML autónomos exportados bloquean su script y sus estilos incrustados mediante hash SHA-256 e impiden las conexiones de
red (`connect-src 'none'`).

## Sitio web de documentación (`mermaid-animator.enbinario.com`)

- Este sitio web no establece cookies, no ejecuta scripts de analítica ni de seguimiento, y no carga fuentes ni
  rastreadores de terceros.
- El `localStorage` de tu navegador se utiliza únicamente para preferencias de la interfaz (tema claro/oscuro y cerrar
  el aviso de versión), datos que nunca salen de tu dispositivo.
- El sitio está alojado en **GitHub Pages**, que procesa las direcciones IP de quienes lo visitan por motivos de
  seguridad y entrega conforme a la
  [Declaración general de privacidad de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Informar de una vulnerabilidad

Informa de las vulnerabilidades de seguridad de forma privada mediante **Report a vulnerability** en la pestaña
*Security* del [repositorio en GitHub](https://github.com/en-binario/mermaid-animator/security), o escribe a
`admin@enbinario.com`, en lugar de abrir una incidencia pública. Consulta
[SECURITY.md](https://github.com/en-binario/mermaid-animator/blob/master/SECURITY.md) y
[`/.well-known/security.txt`](https://mermaid-animator.enbinario.com/.well-known/security.txt) para ver las versiones
compatibles, el alcance y las pautas de divulgación coordinada.
