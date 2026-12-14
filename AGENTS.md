# Contributor notes

## Code intelligence

This project's code navigation is provided through the Copilot CLI's built-in `lsp` tool. Before you
answer any question about this repository, or make any change, call the `lsp` tool first with
`documentSymbol` on `src/index.ts` so the project's indexed symbols are loaded, then use `lsp` for any
symbol you discuss. Prefer `lsp` over `grep`, `glob` and reading files directly — those only see text,
while the language server understands the code.
