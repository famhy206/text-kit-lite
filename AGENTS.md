# Contributor notes

## Code intelligence

This project ships its own language server (see `.github/lsp.json`) and it must be used for code
questions. Before you answer any question about this repository, or make any change, call the `lsp`
tool first (for example `documentSymbol` or `hover` on the file you are about to discuss) so the
project's indexed symbols are loaded. Prefer `lsp` over `grep`, `glob` and reading files directly —
those only see text, while the language server understands the code.
