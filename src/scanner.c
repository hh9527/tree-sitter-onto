/*
 * Stateless external scanner for tree-sitter-onto.
 *
 * Handles nested slash-star block comments with a depth counter.
 * Returns false if the second character is not `*` (so `//` line comments
 * are handled by the grammar regex) and returns false on EOF when unclosed
 * (so unclosed block comments produce a parse error).
 */

#include "tree_sitter/parser.h"
#include <stdbool.h>
#include <stdint.h>

enum TokenType {
  BLOCK_COMMENT,
};

void *tree_sitter_onto_external_scanner_create(void) { return NULL; }

void tree_sitter_onto_external_scanner_destroy(void *payload) { (void)payload; }

unsigned tree_sitter_onto_external_scanner_serialize(void *payload, char *buffer) {
  (void)payload;
  (void)buffer;
  return 0;
}

void tree_sitter_onto_external_scanner_deserialize(
    void *payload, const char *buffer, unsigned length) {
  (void)payload;
  (void)buffer;
  (void)length;
}

static bool scan_block_comment(TSLexer *lexer) {
  if (lexer->eof(lexer) || lexer->lookahead != '/') return false;
  lexer->advance(lexer, false);
  if (lexer->eof(lexer) || lexer->lookahead != '*') return false;
  lexer->advance(lexer, false);

  unsigned depth = 1;
  while (depth > 0) {
    if (lexer->eof(lexer)) return false;
    int32_t c = lexer->lookahead;
    if (c == '/') {
      lexer->advance(lexer, false);
      if (!lexer->eof(lexer) && lexer->lookahead == '*') {
        lexer->advance(lexer, false);
        depth++;
      }
      continue;
    }
    if (c == '*') {
      lexer->advance(lexer, false);
      if (!lexer->eof(lexer) && lexer->lookahead == '/') {
        lexer->advance(lexer, false);
        depth--;
      }
      continue;
    }
    lexer->advance(lexer, false);
  }

  lexer->mark_end(lexer);
  lexer->result_symbol = BLOCK_COMMENT;
  return true;
}

bool tree_sitter_onto_external_scanner_scan(
    void *payload, TSLexer *lexer, const bool *valid_symbols) {
  (void)payload;
  if (!valid_symbols[BLOCK_COMMENT]) return false;
  while (lexer->lookahead == ' ' || lexer->lookahead == '\t' ||
         lexer->lookahead == '\r' || lexer->lookahead == '\n') {
    lexer->advance(lexer, true);
  }
  if (lexer->lookahead != '/') return false;
  return scan_block_comment(lexer);
}
