/**
 * Tree-sitter grammar for the `.onto` semantic ontology language.
 * Aligned with `ontoc/src/grammar.telora`.
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

/**
 * @param {RuleOrLiteral} rule
 * @param {RuleOrLiteral} sep
 */
function sep1(rule, sep) {
  return seq(rule, repeat(seq(sep, rule)));
}

/**
 * @param {RuleOrLiteral} rule
 * @param {RuleOrLiteral} sep
 */
function sepBy(rule, sep) {
  return optional(sep1(rule, sep));
}

module.exports = grammar({
  name: 'onto',

  word: $ => $.identifier,

  externals: $ => [
    $.block_comment,
  ],

  extras: $ => [
    /\s/,
    $.line_comment,
    $.block_comment,
  ],

  rules: {
    source_file: $ => choice(
      $.ontology_block,
      seq($.ontology_header, repeat($._declaration)),
      repeat($._declaration),
    ),

    ontology_block: $ => seq(
      'ontology',
      field('name', $.identifier),
      '{',
      repeat(field('decl', $._declaration)),
      '}',
    ),

    ontology_header: $ => seq(
      'ontology',
      field('name', $.identifier),
      ';',
    ),

    _declaration: $ => choice(
      $.concept_declaration,
      $.term_declaration,
      $.order_declaration,
      $.unit_declaration,
      $.identity_declaration,
      $.classify_declaration,
      $.domain_declaration,
      $.codec_declaration,
      $.enum_map_declaration,
      $.dataset_declaration,
      $.extension_declaration,
      $.subset_declaration,
      $.trait_declaration,
      $.impl_declaration,
      $.unionset_declaration,
      $.relation_declaration,
    ),

    concept_declaration: $ => seq(
      'concept',
      field('name', $.identifier),
      ';',
    ),

    term_declaration: $ => seq(
      'term',
      field('name', $.identifier),
      ':',
      field('base', $.identifier),
      ';',
    ),

    order_declaration: $ => seq(
      'order',
      field('name', $.identifier),
      '{',
      optional(seq(
        sep1(field('val', $.identifier), ','),
        optional(','),
      )),
      '}',
      optional(';'),
    ),

    unit_declaration: $ => seq(
      'unit',
      field('name', $.identifier),
      ';',
    ),

    identity_declaration: $ => seq(
      'identity',
      field('trait_name', $.identifier),
      '.',
      field('field_name', $.identifier),
      field('mod', $.identifier),
      ';',
    ),

    classify_declaration: $ => seq(
      'classify',
      field('subset_name', $.identifier),
      'by',
      field('field_name', $.identifier),
      ':',
      field('domain_name', $.identifier),
      ';',
    ),

    domain_declaration: $ => seq(
      'domain',
      field('name', $.identifier),
      choice(
        seq(':', field('base', $.identifier), ';'),
        seq('{', repeat(field('item', $._domain_item)), '}'),
      ),
    ),

    _domain_item: $ => choice(
      $.domain_term_item,
      $.domain_concept_item,
      $.domain_order_item,
      $.domain_option_item,
      $.domain_flag_item,
    ),

    domain_term_item: $ => seq(
      'term',
      field('name', $.identifier),
      optional(seq(
        'of',
        field('parent_domain', $.identifier),
        '::',
        field('parent_term', $.identifier),
      )),
      optional(seq(
        field('meta_key', $.identifier),
        '=',
        field('meta_val', $.string),
      )),
      ';',
    ),

    domain_concept_item: $ => seq(
      'concept',
      field('name', $.identifier),
      optional(seq(
        field('meta_key', $.identifier),
        '=',
        field('meta_val', $.string),
      )),
      '=',
      sep1(field('alt', $.identifier), '|'),
      ';',
    ),

    domain_order_item: $ => seq(
      'order',
      sep1(field('term', $.identifier), '<'),
      ';',
    ),

    domain_option_item: $ => seq(
      field('key', $.identifier),
      field('val', $.identifier),
      ';',
    ),

    domain_flag_item: $ => seq(
      field('flag', $.identifier),
      ';',
    ),

    codec_declaration: $ => seq(
      optional(field('is_default', 'default')),
      'codec',
      optional(field('name', $.identifier)),
      'for',
      field('domain_name', $.identifier),
      ':',
      field('wire_ty', $.identifier),
      '{',
      repeat(field('item', $._codec_item)),
      '}',
    ),

    _codec_item: $ => choice(
      $.codec_otherwise_item,
      $.codec_entry_item,
    ),

    codec_otherwise_item: $ => seq(
      'otherwise',
      field('fallback', $.identifier),
      ';',
    ),

    codec_entry_item: $ => seq(
      field('key', $.identifier),
      '=',
      sep1(field('wire', $._wire_lit), '|'),
      ';',
    ),

    _wire_lit: $ => choice(
      $.string,
      $.integer,
    ),

    enum_map_declaration: $ => seq(
      'enum_map',
      field('name', $.identifier),
      choice(
        seq(
          '{',
          repeat(field('entry', $.enum_entry)),
          '}',
        ),
        seq(
          'from',
          field('src_dom', $.identifier),
          '->',
          field('dst_dom', $.identifier),
          '{',
          repeat(field('entry', $.enum_map_assign)),
          '}',
        ),
      ),
    ),

    enum_entry: $ => seq(
      field('key', $.identifier),
      '=>',
      field('wire', $.string),
      optional(','),
    ),

    enum_map_assign: $ => seq(
      field('key', $.identifier),
      '=',
      field('target', $.identifier),
      ';',
    ),

    dataset_declaration: $ => seq(
      'dataset',
      field('name', $.identifier),
      'from',
      field('table', $.string),
      '{',
      repeat(field('item', $._dataset_item)),
      '}',
    ),

    extension_declaration: $ => seq(
      'extension',
      field('name', $.identifier),
      'from',
      field('table', $.string),
      '{',
      repeat(field('item', $._dataset_item)),
      '}',
    ),

    _dataset_item: $ => choice(
      $.key_item,
      $.subject_item,
      $.grain_item,
      $.policy_item,
      $.sortable_item,
      $.private_item,
      $.derive_item,
      $.assert_unique_item,
      $.candidate_key_item,
      $.resolve_item,
      $.default_field_item,
      $.reference_only_item,
      $.field_item,
    ),

    key_item: $ => seq(
      'key',
      '(',
      sep1(
        seq(
          field('col', $.identifier),
          optional(seq('from', field('sql_col', $.string))),
        ),
        ',',
      ),
      ')',
      ';',
    ),

    subject_item: $ => seq(
      'subject',
      '(',
      sep1(field('lhs', $.identifier), ','),
      ')',
      optional(seq(
        'determines',
        '(',
        sep1(field('rhs', $.identifier), ','),
        ')',
      )),
      ';',
    ),

    grain_item: $ => seq(
      'grain',
      '(',
      sep1(field('col', $.identifier), ','),
      ')',
      ';',
    ),

    policy_item: $ => seq(
      'policy',
      field('field', $.identifier),
      '(',
      sep1(field('cap', $.identifier), ','),
      ')',
      ';',
    ),

    sortable_item: $ => seq(
      'sortable',
      field('field', $.identifier),
      ';',
    ),

    private_item: $ => seq(
      'private',
      field('field', $.identifier),
      ';',
    ),

    derive_item: $ => seq(
      'derive',
      field('name', $.identifier),
      '=',
      field('expr', $._derive_expr),
      optional(seq('unit', field('unit_name', $.identifier))),
      optional(seq('metric', field('metric_name', $.identifier))),
      optional(seq(
        'policy',
        '(',
        sep1(field('cap', $.identifier), ','),
        ')',
      )),
      ';',
    ),

    _derive_expr: $ => choice(
      $.derive_call,
      $.integer,
      $.string,
      $.identifier,
    ),

    derive_call: $ => seq(
      field('callee', $.identifier),
      '(',
      sepBy(field('arg', $._derive_expr), ','),
      ')',
    ),

    assert_unique_item: $ => seq(
      'assert',
      'unique',
      '(',
      sep1(field('col', $.identifier), ','),
      ')',
      ';',
    ),

    candidate_key_item: $ => seq(
      'candidate_key',
      '(',
      sep1(field('col', $.identifier), ','),
      ')',
      ';',
    ),

    resolve_item: $ => seq(
      'resolve',
      field('name', $.identifier),
      'via',
      field('target', $.identifier),
      choice(
        seq('.', field('field', $.identifier), ';'),
        seq(
          'using',
          field('dom', $.identifier),
          '(',
          sep1(field('term', $.identifier), ','),
          ')',
          ';',
        ),
      ),
    ),

    default_field_item: $ => seq(
      'default',
      field('field', $.identifier),
      ';',
    ),

    reference_only_item: $ => seq(
      'reference_only',
      field('field', $.identifier),
      ';',
    ),

    field_item: $ => seq(
      field('name', $.identifier),
      ':',
      field('ty', $.identifier),
      optional(choice(
        seq('(', field('ty_arg', $.identifier), ')'),
        field('ty_opt', '?'),
      )),
      optional(seq('from', field('from_col', $.string))),
      repeat(field('mod', $._field_mod)),
      ';',
    ),

    _field_mod: $ => choice(
      $.nullable_mod,
      $.additive_mod,
      $.col_mod,
      $.using_mod,
      $.unit_mod,
      $.metric_mod,
      $.calculations_mod,
      $.allow_mod,
    ),

    nullable_mod: _ => 'nullable',

    additive_mod: $ => seq(
      'additive',
      optional(seq(
        '(',
        sep1(field('axis', $.identifier), ','),
        ')',
      )),
    ),

    col_mod: $ => seq(
      'col',
      field('col', $.string),
    ),

    using_mod: $ => seq(
      'using',
      field('target', $.identifier),
    ),

    unit_mod: $ => seq(
      'unit',
      field('target', $.identifier),
    ),

    metric_mod: $ => seq(
      'metric',
      field('target', $.identifier),
    ),

    calculations_mod: $ => seq(
      'calculations',
      '(',
      sep1(field('tok', $.identifier), ','),
      ')',
    ),

    allow_mod: $ => seq(
      'allow',
      '(',
      sep1(field('tok', $.identifier), ','),
      ')',
    ),

    subset_declaration: $ => seq(
      'subset',
      field('name', $.identifier),
      'of',
      field('parent', $.identifier),
      'where',
      choice(
        field('pred', $.string),
        field('pred_impl', $.subset_pred_implements),
        field('pred_eq', $.subset_pred_eq),
      ),
      choice(
        ';',
        seq('{', repeat(field('item', $._dataset_item)), '}'),
      ),
    ),

    subset_pred_implements: $ => seq(
      'implements',
      '(',
      field('trait_name', $.identifier),
      ')',
    ),

    subset_pred_eq: $ => seq(
      field('field', $.identifier),
      '==',
      field('val', $.identifier),
    ),

    trait_declaration: $ => seq(
      'trait',
      field('name', $.identifier),
      '{',
      repeat(choice(
        field('item', $.grain_item),
        field('item', $.assert_unique_item),
        field('field', $.trait_field),
      )),
      '}',
    ),

    trait_field: $ => seq(
      field('name', $.identifier),
      ':',
      field('ty', $.identifier),
      optional(choice(
        seq('(', field('ty_arg', $.identifier), ')'),
        field('ty_opt', '?'),
      )),
      ';',
    ),

    impl_declaration: $ => seq(
      'impl',
      field('trait_name', $.identifier),
      'for',
      field('ds_name', $.identifier),
      optional(seq('where', field('guard', $.string))),
      '{',
      repeat(field('map', $.impl_map)),
      '}',
    ),

    impl_map: $ => seq(
      field('tfield', $.identifier),
      '=',
      field('dfield', $.identifier),
      optional(seq('using', field('codec_name', $.identifier))),
      ';',
    ),

    unionset_declaration: $ => seq(
      'unionset',
      field('name', $.identifier),
      optional(seq('of', field('trait_name', $.identifier))),
      '{',
      repeat(field('item', $._unionset_item)),
      '}',
    ),

    _unionset_item: $ => choice(
      $.union_arm_item,
      $.key_item,
      $.union_member_via_item,
      $.union_member_item,
      $.union_resolve_item,
      $.field_item,
    ),

    union_arm_item: $ => seq(
      'arm',
      field('arm_ds', $.identifier),
      'as',
      field('arm_trait', $.identifier),
      optional(field('dist', 'distinct')),
      ';',
    ),

    union_member_via_item: $ => seq(
      'member',
      field('ds', $.identifier),
      'via',
      field('rel', $.identifier),
      '{',
      repeat(field('assign', $.union_assign)),
      '}',
    ),

    union_assign: $ => seq(
      field('lhs', $.identifier),
      '=',
      field('rhs_side', $.identifier),
      '.',
      field('rhs_field', $.identifier),
      ';',
    ),

    union_member_item: $ => seq(
      'member',
      field('ds', $.identifier),
      ';',
    ),

    union_resolve_item: $ => seq(
      'resolve',
      field('alias', $.identifier),
      'via',
      field('role', $.identifier),
      '.',
      field('field', $.identifier),
      ';',
    ),

    relation_declaration: $ => seq(
      'relation',
      field('name', $.identifier),
      ':',
      choice(
        seq(
          'via',
          field('from_ds', $.identifier),
          '->',
          field('to_ds', $.identifier),
          sep1(field('via_branch', $.via_branch), '|'),
          optional(seq(
            'roles',
            '(',
            field('role_from', $.identifier),
            ',',
            field('role_to', $.identifier),
            ')',
          )),
          ';',
        ),
        seq(
          field('from_ds', $.identifier),
          '->',
          field('to_ds', $.identifier),
          '(',
          field('card', $.identifier),
          ')',
          'on',
          '(',
          sep1(field('pair', $.join_pair), ','),
          ')',
          optional(field('opt', 'optional')),
          ';',
        ),
        seq(
          sep1(field('rel_branch', $.rel_branch), '|'),
          optional(field('opt', 'optional')),
          optional(field('eam', 'empty_as_missing')),
          optional(seq(
            'roles',
            '(',
            field('role_from', $.identifier),
            ',',
            field('role_to', $.identifier),
            ')',
          )),
          optional(seq(
            'where',
            field('where_pred', $.rel_or_expr),
          )),
          ';',
        ),
      ),
    ),

    via_branch: $ => seq(
      '(',
      sep1(field('step', $.via_step), ','),
      ')',
    ),

    via_step: $ => seq(
      optional(field('rev', 'reverse')),
      field('rel', $.identifier),
      optional(seq(
        'within',
        field('within_sub', $.identifier),
        optional(seq(
          'where',
          field('w_lhs', $.identifier),
          field('w_op', choice('==', '!=')),
          field('w_rhs', choice($.string, $.identifier)),
        )),
      )),
    ),

    rel_branch: $ => seq(
      field('lhs', $.rel_end),
      '->',
      field('rhs', $.rel_end),
    ),

    rel_end: $ => seq(
      field('ds', $.identifier),
      '.',
      choice(
        seq('(', sep1(field('col', $.identifier), ','), ')'),
        field('col', $.identifier),
      ),
    ),

    rel_or_expr: $ => sep1(field('term', $.rel_and_expr), '|'),

    rel_and_expr: $ => sep1(field('factor', $.rel_atom_expr), '&'),

    rel_atom_expr: $ => choice(
      seq('(', field('inner', $.rel_or_expr), ')'),
      seq(
        field('side', $.identifier),
        '.',
        field('field', $.identifier),
        field('op', choice('==', '!=')),
        field('rhs', choice($.string, $.identifier)),
      ),
    ),

    join_pair: $ => seq(
      field('left', $.identifier),
      '=',
      field('right', $.identifier),
    ),

    line_comment: _ => token(seq('//', /[^\r\n]*/)),

    integer: _ => /-?\d+/,

    string: $ => seq(
      '"',
      repeat(choice(
        $.string_content,
        $.escape_sequence,
      )),
      '"',
    ),

    string_content: _ => token.immediate(prec(1, /[^"\\\r\n]+/)),

    escape_sequence: _ => token.immediate(seq('\\', /[^\r\n]/)),

    identifier: _ => /[A-Za-z_][A-Za-z0-9_]*/,
  },
});
