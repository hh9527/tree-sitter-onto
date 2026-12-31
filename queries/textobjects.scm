(ontology_block) @class.around
(domain_declaration) @class.around
(codec_declaration) @class.around
(enum_map_declaration) @class.around
(dataset_declaration) @class.around
(extension_declaration) @class.around
(subset_declaration) @class.around
(trait_declaration) @class.around
(impl_declaration) @class.around
(unionset_declaration) @class.around
(order_declaration) @class.around

(domain_declaration "{" (_) @class.inside "}")
(codec_declaration "{" (_) @class.inside "}")
(enum_map_declaration "{" (_) @class.inside "}")
(dataset_declaration "{" (_) @class.inside "}")
(extension_declaration "{" (_) @class.inside "}")
(subset_declaration "{" (_) @class.inside "}")
(trait_declaration "{" (_) @class.inside "}")
(impl_declaration "{" (_) @class.inside "}")
(unionset_declaration "{" (_) @class.inside "}")
(ontology_block "{" (_) @class.inside "}")
(order_declaration "{" (_) @class.inside "}")

(domain_term_item) @entry.around
(domain_term_item name: (_) @entry.inside)
(domain_concept_item) @entry.around
(domain_concept_item name: (_) @entry.inside)
(domain_order_item) @entry.around
(domain_option_item) @entry.around
(domain_flag_item) @entry.around

(codec_entry_item) @entry.around
(codec_entry_item key: (_) @entry.inside)
(codec_otherwise_item) @entry.around

(enum_entry) @entry.around
(enum_entry key: (_) @entry.inside)
(enum_map_assign) @entry.around
(enum_map_assign key: (_) @entry.inside)

(field_item) @entry.around
(field_item name: (_) @entry.inside)
(trait_field) @entry.around
(trait_field name: (_) @entry.inside)
(impl_map) @entry.around
(impl_map tfield: (_) @entry.inside)
(key_item) @entry.around
(subject_item) @entry.around
(grain_item) @entry.around
(policy_item) @entry.around
(sortable_item) @entry.around
(private_item) @entry.around
(derive_item) @entry.around
(derive_item name: (_) @entry.inside)
(assert_unique_item) @entry.around
(candidate_key_item) @entry.around
(resolve_item) @entry.around
(resolve_item name: (_) @entry.inside)
(default_field_item) @entry.around
(reference_only_item) @entry.around

(union_arm_item) @entry.around
(union_member_item) @entry.around
(union_member_via_item) @entry.around
(union_assign) @entry.around
(union_resolve_item) @entry.around

(relation_declaration) @entry.around
(relation_declaration name: (_) @entry.inside)

(line_comment) @comment.inside
(line_comment)+ @comment.around
(block_comment) @comment.inside
(block_comment) @comment.around
