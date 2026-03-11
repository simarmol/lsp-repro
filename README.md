# LSP gitignore filtering repro

Minimal reproduction for Claude Code LSP bug where `goToDefinition` silently discards results pointing to gitignored paths (e.g. `node_modules/`).

## Steps to reproduce

1. Follow the instructions for setting up the global binaries for the typescript-lsp extension: <https://github.com/anthropics/claude-plugins-official/tree/main/plugins/typescript-lsp>
1. Use the LSP tool: `goToDefinition` on `groupBy` in `src/index.ts` line 1, character 10
1. Expected: definition found in `node_modules/@types/lodash`
1. Actual: "No definition found"

## Workaround

Remove `node_modules` from `.gitignore`, restart Claude/the LSP server — the definition resolves correctly.
