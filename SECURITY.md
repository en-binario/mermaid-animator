# Security Policy

## Supported Versions

Security fixes are released for the latest published version of Mermaid Animator only.

| Version | Supported |
| :--- | :--- |
| Latest published release (`>= 1.1.0`) | Yes |
| Earlier versions | No |

## Reporting a Vulnerability

Please report security vulnerabilities privately using **Report a vulnerability** under this repository's **Security**
tab (GitHub Private Vulnerability Reporting), or email `admin@enbinario.com`.

Please do not open a public GitHub issue, pull request, or discussion for an undisclosed security vulnerability.

Include a clear description, minimal reproduction diagram or steps, affected version, and expected impact. Redact any
proprietary or sensitive diagram content before sharing samples.

### Response and Coordinated Disclosure

Mermaid Animator is an independently maintained open-source project provided on a best-effort basis with no guaranteed
SLA. We aim to acknowledge reports promptly, coordinate a fix before public disclosure, and credit reporters if they
wish.

Please act in good faith and test only against your own local workspaces and files.

## Scope

### In Scope

- Extension host logic, URI handler (`vscode://enbinario.mermaid-animator/open`), sidecar file parsing/writing, and
  Workspace Trust enforcement (`packages/extension/`)
- Webview Content Security Policy (`default-src 'none'`, `connect-src 'none'`), nonce/hash script isolation, and
  host/webview message validation (`packages/protocol/`, `packages/webview/`)
- Diagram parser, renderer, and HTML/SVG/GIF/video export sanitization (`packages/core/`, `packages/renderer/`)

### Out of Scope

- Vulnerabilities in Visual Studio Code itself, browser media codecs, or upstream third-party libraries unrelated to
  their integration in Mermaid Animator; please report those directly to their respective maintainers or vendors.

For privacy and offline guarantees, see
[Accessibility and privacy](https://mermaid-animator.enbinario.com/docs/accessibility-and-privacy/).
