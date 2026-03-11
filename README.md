# LSP gitignore filtering repro

Minimal reproduction for Claude Code LSP bug where `goToDefinition` silently discards results pointing to gitignored paths (e.g. `node_modules/`).

## Steps to reproduce

1. Follow the instructions for setting up the global binaries for the typescript-lsp extension: <https://github.com/anthropics/claude-plugins-official/tree/main/plugins/typescript-lsp>
1. Use the LSP tool: `goToDefinition` on `groupBy` in `src/index.ts` line 1, character 10
1. Expected: definition found in `node_modules/@types/lodash`
1. Actual: Can't find definition
1. Comment out the `node_modules` line in the .gitignore
1. Use the LSP tool: `goToDefinition` on `groupBy` in `src/index.ts` line 1, character 10
1. Expected: definition found in `node_modules/@types/lodash`
1. Actual: found successfully

### LSP input

```json
{
  "operation": "goToDefinition",
  "filePath": "<absolute-path-to-repo>/src/index.ts",
  "line": 1,
  "character": 10
}
```

### With `node_modules` in `.gitignore` (bug)

```text
Defined in src/index.ts:1:10
```

The LSP returns the same location as the input — the import statement itself — instead of the actual definition.

### With `node_modules` removed from `.gitignore` (expected)

```text
Found 2 definitions:
  node_modules/@types/lodash/common/collection.d.ts:949:9
  node_modules/@types/lodash/common/collection.d.ts:953:9
```

The LSP correctly resolves to the lodash type definitions.

## Workaround

Remove `node_modules` from `.gitignore`, restart Claude/the LSP server — the definition resolves correctly.
