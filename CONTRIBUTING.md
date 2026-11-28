# Contributing

## Workflow: OpenSpec

Work is planned and delivered as [OpenSpec](https://github.com/Fission-AI/OpenSpec) changes (spec §23.1).

1. **Propose** — `openspec new change <id>` (or `/opsx:propose` in Claude Code), then write `proposal.md`, the capability spec deltas under `specs/`, `design.md` and `tasks.md`. Write the deltas by [docs/spec-writing.md](docs/spec-writing.md): decision tables when an outcome depends on two or more conditions, checkable outcomes, one test case per table row.
2. **Validate** — `openspec validate <id> --strict` must pass before implementation starts.
3. **Apply** — implement the tasks in order (`/opsx:apply`), ticking each checkbox in `tasks.md` only when its stated verification passes.
4. **Archive** — `openspec archive <id> --yes` merges the requirement deltas into `openspec/specs/` and moves the change to `openspec/changes/archive/`.

Keep `vscode-extension-specification.md` in step: if implementation reveals that the product specification is wrong or incomplete, update it in the same change and say so in the change's design notes.

## Checks

Every change must pass:

```sh
npm run check             # lint, type-check, unit tests
npm run build
npm run test:integration
```

Architecture rules enforced by lint: `packages/core` imports nothing from VS Code, Node.js or DOM-oriented packages. The web-host bundle fails to build if it imports a Node.js built-in.

## Licensing of Contributions

Mermaid Animator is licensed under the [MIT License](LICENSE). By submitting a pull request, issue patch, documentation
edit, or other contribution to this repository, you agree that:

1. **Inbound = Outbound:** Your contribution is licensed under the repository's [MIT License](LICENSE) (consistent with
   the GitHub Terms of Service, *Contributions Under Repository License*), without additional restrictions.
2. **Authority to Contribute:** The contribution is your own original work (or properly licensed third-party material
   compatible with MIT), and you have the legal right and any required employer authorization to grant these rights.
3. **Third-Party Dependencies and Assets:** Do not submit proprietary, confidential, or incompatible-license (for example,
   pure GPL/AGPL) code or assets. Run `npm run build` whenever runtime dependencies change so
   `packages/extension/ThirdPartyNotices.txt` stays up to date and passes `npm run check`.

## Commits

- [Conventional Commits](https://www.conventionalcommits.org/) style subjects (`feat:`, `fix:`, `docs:`, `test:`, `build:`, `chore:`).
- One logical change per commit; reference the OpenSpec change id in the body when relevant.

## Versioning

The extension follows Semantic Versioning, and the release level comes from the CHANGELOG. The rules are in [docs/versioning.md](docs/versioning.md).

- Every change with a user-observable effect adds one entry under `## Unreleased` in [packages/extension/CHANGELOG.md](packages/extension/CHANGELOG.md), starting with its kind in bold: `Breaking`, `Removed`, `Added`, `Changed`, `Deprecated`, `Fixed` or `Security` (for example `- **Fixed:** …`). A `Breaking` or `Removed` entry says what users do instead.
- `npm run version:check` validates the entries, checks that the manifest, the lockfile and the CHANGELOG agree on the version, and prints the pending release. `npm test` runs it too.
- Never edit the extension's `version` by hand; `npm run version:bump` applies a release.

## Documentation site

The user documentation at `https://mermaid-animator.enbinario.com` lives in [site/](site/README.md) (Docusaurus, its
own npm project). Its settings, commands and changelog pages are generated from `packages/extension/package.json`,
`package.nls.json` and `CHANGELOG.md` on every build, so they need no edit. Its guide pages (`site/docs/`) are written
by hand: when a change alters what a page describes, update the page in the same change. The site deploys when a `v*`
tag is pushed.

## Design

Visual work follows the Ink & Ivory design system (spec §9): colours only from tokens, hairline strokes, no overshoot in the Formal motion profile, and the design QA checklist in §9.11.
