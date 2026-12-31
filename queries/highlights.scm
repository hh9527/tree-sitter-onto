; General fallback first; more specific rules below override.
(identifier) @variable

[
  "ontology"
  "concept"
  "term"
  "order"
  "unit"
  "identity"
  "classify"
  "by"
  "domain"
  "default"
  "codec"
  "for"
  "otherwise"
  "enum_map"
  "from"
  "dataset"
  "extension"
  "key"
  "subject"
  "determines"
  "grain"
  "policy"
  "sortable"
  "private"
  "derive"
  "assert"
  "unique"
  "candidate_key"
  "resolve"
  "via"
  "reference_only"
  "additive"
  "col"
  "using"
  "metric"
  "calculations"
  "allow"
  "subset"
  "of"
  "where"
  "implements"
  "trait"
  "impl"
  "unionset"
  "arm"
  "as"
  "distinct"
  "member"
  "relation"
  "on"
  "optional"
  "empty_as_missing"
  "roles"
  "reverse"
  "within"
] @keyword

(nullable_mod) @keyword
(line_comment) @comment
(block_comment) @comment

(string) @string
(escape_sequence) @constant.character.escape
(integer) @number

; Ontology & top-level declaration names
(ontology_block name: (identifier) @namespace)
(ontology_header name: (identifier) @namespace)

(concept_declaration name: (identifier) @type.definition)
(order_declaration name: (identifier) @type.definition)
(unit_declaration name: (identifier) @type.definition)
(domain_declaration name: (identifier) @type.definition)
(domain_declaration base: (identifier) @type)
(codec_declaration name: (identifier) @type.definition)
(codec_declaration domain_name: (identifier) @type)
(codec_declaration wire_ty: (identifier) @type)
(enum_map_declaration name: (identifier) @type.definition)
(enum_map_declaration src_dom: (identifier) @type)
(enum_map_declaration dst_dom: (identifier) @type)
(dataset_declaration name: (identifier) @type.definition)
(extension_declaration name: (identifier) @type.definition)
(subset_declaration name: (identifier) @type.definition)
(subset_declaration parent: (identifier) @type)
(trait_declaration name: (identifier) @type.definition)
(unionset_declaration name: (identifier) @type.definition)
(unionset_declaration trait_name: (identifier) @type)

(term_declaration name: (identifier) @constant)
(term_declaration base: (identifier) @type)

(identity_declaration trait_name: (identifier) @type)
(identity_declaration field_name: (identifier) @variable.other.member)
(identity_declaration mod: (identifier) @attribute)

(classify_declaration subset_name: (identifier) @type)
(classify_declaration field_name: (identifier) @variable.other.member)
(classify_declaration domain_name: (identifier) @type)

(relation_declaration name: (identifier) @variable.definition)
(relation_declaration from_ds: (identifier) @type)
(relation_declaration to_ds: (identifier) @type)
(relation_declaration card: (identifier) @attribute)
(relation_declaration role_from: (identifier) @variable.other.member)
(relation_declaration role_to: (identifier) @variable.other.member)

; Domain body items
(domain_term_item name: (identifier) @constant)
(domain_term_item parent_domain: (identifier) @type)
(domain_term_item parent_term: (identifier) @constant)
(domain_term_item meta_key: (identifier) @attribute)

(domain_concept_item name: (identifier) @type.definition)
(domain_concept_item meta_key: (identifier) @attribute)
(domain_concept_item alt: (identifier) @constant)

(domain_order_item term: (identifier) @constant)
(order_declaration val: (identifier) @constant)
(domain_option_item key: (identifier) @attribute)
(domain_option_item val: (identifier) @constant)
(domain_flag_item flag: (identifier) @attribute)

; Codec & enum_map items
(codec_entry_item key: (identifier) @constant)
(codec_otherwise_item fallback: (identifier) @constant)
(enum_entry key: (identifier) @constant)
(enum_map_assign key: (identifier) @constant)
(enum_map_assign target: (identifier) @constant)

; Dataset / extension / trait / impl / subset / unionset items
(key_item col: (identifier) @variable.other.member)
(subject_item lhs: (identifier) @variable.other.member)
(subject_item rhs: (identifier) @variable.other.member)
(grain_item col: (identifier) @variable.other.member)
(policy_item field: (identifier) @variable.other.member)
(policy_item cap: (identifier) @attribute)
(sortable_item field: (identifier) @variable.other.member)
(private_item field: (identifier) @variable.other.member)
(assert_unique_item col: (identifier) @variable.other.member)
(candidate_key_item col: (identifier) @variable.other.member)
(default_field_item field: (identifier) @variable.other.member)
(reference_only_item field: (identifier) @variable.other.member)

(derive_item name: (identifier) @variable.other.member)
(derive_item unit_name: (identifier) @type)
(derive_item metric_name: (identifier) @variable.definition)
(derive_item cap: (identifier) @attribute)
(derive_call callee: (identifier) @function.call)

(resolve_item name: (identifier) @variable.other.member)
(resolve_item target: (identifier) @variable.definition)
(resolve_item field: (identifier) @variable.other.member)
(resolve_item dom: (identifier) @type)
(resolve_item term: (identifier) @constant)

(field_item name: (identifier) @variable.other.member)
(field_item ty: (identifier) @type)
(field_item ty_arg: (identifier) @type)

(additive_mod axis: (identifier) @variable.other.member)
(using_mod target: (identifier) @type)
(unit_mod target: (identifier) @type)
(metric_mod target: (identifier) @variable.definition)
(calculations_mod tok: (identifier) @attribute)
(allow_mod tok: (identifier) @attribute)

(subset_pred_implements trait_name: (identifier) @type)
(subset_pred_eq field: (identifier) @variable.other.member)
(subset_pred_eq val: (identifier) @constant)

(trait_field name: (identifier) @variable.other.member)
(trait_field ty: (identifier) @type)
(trait_field ty_arg: (identifier) @type)

(impl_declaration trait_name: (identifier) @type)
(impl_declaration ds_name: (identifier) @type)
(impl_map tfield: (identifier) @variable.other.member)
(impl_map dfield: (identifier) @variable.other.member)
(impl_map codec_name: (identifier) @type)

(union_arm_item arm_ds: (identifier) @type)
(union_arm_item arm_trait: (identifier) @type)
(union_member_item ds: (identifier) @type)
(union_member_via_item ds: (identifier) @type)
(union_member_via_item rel: (identifier) @variable.definition)
(union_assign lhs: (identifier) @variable.other.member)
(union_assign rhs_side: (identifier) @variable.builtin)
(union_assign rhs_field: (identifier) @variable.other.member)
(union_resolve_item alias: (identifier) @variable.other.member)
(union_resolve_item role: (identifier) @variable.definition)
(union_resolve_item field: (identifier) @variable.other.member)

; Relation details
(via_step rel: (identifier) @variable.definition)
(via_step within_sub: (identifier) @type)
(via_step w_lhs: (identifier) @variable.other.member)
(via_step w_rhs: (identifier) @constant)

(rel_end ds: (identifier) @type)
(rel_end col: (identifier) @variable.other.member)

(rel_atom_expr side: (identifier) @variable.builtin)
(rel_atom_expr field: (identifier) @variable.other.member)
(rel_atom_expr rhs: (identifier) @constant)

(join_pair left: (identifier) @variable.other.member)
(join_pair right: (identifier) @variable.other.member)

; Operators and punctuation
[
  "->"
  "=>"
  "=="
  "!="
  "="
  "|"
  "&"
  "<"
  "?"
  "::"
] @operator

[
  "("
  ")"
  "{"
  "}"
] @punctuation.bracket

[
  ","
  ";"
  ":"
  "."
] @punctuation.delimiter
