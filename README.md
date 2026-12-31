# tree-sitter-onto

Tree-sitter grammar, queries, and tests for the `.onto` semantic ontology language, aligned with `ontoc/src/grammar.telora`.

Supports `//` line comments and nested `/* ... */` block comments (via a stateless external scanner in `src/scanner.c`), all 16 top-level declarations (`concept`, `term`, `order`, `unit`, `identity`, `classify`, `domain`, `codec`, `enum_map`, `dataset`, `extension`, `subset`, `trait`, `impl`, `unionset`, `relation`), all 3 ontology file forms (`ontology Name { ... }`, `ontology Name; ...`, and bare declarations), and all 3 relation syntaxes (`via`, cardinality `on`, and dot/branch expressions).

## Verification

```sh
npm run generate
npm test
npx tree-sitter parse path/to/ontology.onto
```

You can pass extra `.onto` files to the parser smoke script:

```sh
node scripts/test-parser.mjs ../onto_ic/ic.onto
```

## Helix configuration

```toml
[[language]]
name = "onto"
scope = "source.onto"
file-types = ["onto"]
comment-token = "//"
block-comment-tokens = { start = "/*", end = "*/" }
indent = { tab-width = 2, unit = "  " }
```
