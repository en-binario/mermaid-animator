---
title: Accessibility and privacy
description: Keyboard and screen reader support in Mermaid Animator, zero telemetry, offline processing, local storage, and website privacy.
---

# Accessibility and privacy

## Accessibility

- Every control is keyboard operable and labelled. Press `?` in the panel for the [shortcuts](guide/keyboard.md).
- Each step is announced to screen readers, for example: *"Step 7 of 24. Gateway to Auth: verify token. In loop
  Retry, iteration 2 of 3."*
- The [transcript view](guide/narrate-and-present.md#transcript) (`R`) offers the whole flow as text.
- High-contrast themes are honoured, and the *High contrast* diagram theme is available in any editor theme.
- Reduced motion is honoured: animations become minimal
  ([`motion.respectReducedMotion`](reference/settings.md#mermaidanimator-motion-respectreducedmotion)), and switching
  views cross-fades.

## Languages

The interface is available in English and Spanish, following VS Code's display language.

## Privacy and zero telemetry

- **No telemetry, no network requests.** Mermaid Animator collects no analytics, usage metrics, or crash reports, makes
  no network requests, and operates no EnBinario backend servers. Diagram content, file names, and paths never leave
  your machine.
- **Offline exports.** Exported HTML players and SVGs are self-contained and reference nothing outside themselves.
- **Workspace Trust.** In untrusted workspaces, diagrams can be viewed and exported, but
  [sidecar files](authoring/sidecar-files.md) are never written.
- **Third-party platforms.** Installing or running the extension inside VS Code, VSCodium, Cursor, or another editor is
  subject to that editor's and registry's (VS Code Marketplace or Open VSX) own telemetry and privacy terms.

## Local data stored on your machine

Everything Mermaid Animator saves stays locally on your device:

| Storage | What is stored | How to remove it |
|---|---|---|
| VS Code `workspaceState` | Manual topology node positions you dragged before saving to a sidecar | Run **Mermaid Animator: Reset Topology Layout** or clear workspace state |
| `settings.json` (user or workspace) | Explicit `mermaidAnimator.*` preferences you set | Edit or remove `mermaidAnimator.*` keys in VS Code Settings |
| `<file>.animator.json` sidecar files | Optional settings, captions, chapters, and topology layout saved beside a diagram (trusted workspaces only) | Delete or edit the `.animator.json` file |
| Exported files | GIF, WebM/MP4, SVG, PNG, or HTML files written only where you choose in the Save dialog | Delete the exported files |

## Webview and export security

The animator webview runs with a strict Content Security Policy (`default-src 'none'`, `connect-src 'none'`, nonce-locked
scripts, local bundled fonts and icons only). Exported self-contained HTML players lock their inline script and style
by SHA-256 hash and disallow network connections (`connect-src 'none'`).

## Documentation website (`mermaid-animator.enbinario.com`)

- This website sets no cookies, runs no analytics or tracking scripts, and loads no third-party fonts or trackers.
- Your browser's `localStorage` is used only for UI preferences (light/dark theme and dismissing the release banner),
  which never leave your device.
- The site is hosted on **GitHub Pages**, which processes visitors' IP addresses for security and delivery under the
  [GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Reporting a vulnerability

Report security vulnerabilities privately with **Report a vulnerability** under the *Security* tab of the
[GitHub repository](https://github.com/en-binario/mermaid-animator/security), or email `admin@enbinario.com`, rather
than opening a public issue. See [SECURITY.md](https://github.com/en-binario/mermaid-animator/blob/master/SECURITY.md)
and [`/.well-known/security.txt`](https://mermaid-animator.enbinario.com/.well-known/security.txt) for supported
versions, scope, and coordinated disclosure guidelines.
