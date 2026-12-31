import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const cli = process.env.TREE_SITTER_CLI || resolve(root, 'node_modules/tree-sitter-cli/cli.js');

function run(args) {
  const r = spawnSync(process.execPath, [cli, ...args], {cwd: root, encoding: 'utf8'});
  if (r.error) throw r.error;
  return r;
}

function parse(path, extra = []) {
  const r = run(['parse', '--quiet', '--json-summary', path, ...extra]);
  const start = r.stdout.indexOf('{\n  "parse_summaries"');
  assert(start >= 0, r.stderr + r.stdout);
  return {result: JSON.parse(r.stdout.slice(start)), status: r.status};
}

const samples = readdirSync(resolve(root, 'test/examples'))
  .filter(x => x.endsWith('.onto'))
  .sort()
  .map(x => resolve(root, 'test/examples', x));

const externals = process.argv.slice(2).map(x => resolve(x));

for (const path of [...samples, ...externals]) {
  const {result, status} = parse(path);
  assert.equal(status, 0, `${path}: ${JSON.stringify(result)}`);
  assert.equal(result.cumulative_stats.successful_parses, 1, path);
}

for (const fixture of readdirSync(resolve(root, 'test/fixtures')).sort()) {
  const path = resolve(root, 'test/fixtures', fixture);
  const {result, status} = parse(path);
  assert.notEqual(status, 0, `expected failure for ${fixture}`);
  assert.equal(result.cumulative_stats.successful_parses, 0, fixture);
}

const recovery = run(['parse', 'test/fixtures/missing-semi.onto']);
assert.match(recovery.stdout, /MISSING|ERROR/);
assert.equal((recovery.stdout.match(/dataset_declaration/g) || []).length, 1, 'recover dataset declaration');
assert.equal((recovery.stdout.match(/unit_declaration/g) || []).length, 1, 'recover next unit declaration');

// Incremental edits: line comment and nested block comment
const lineEdit = parse(resolve(root, 'test/examples/highlight-roles.onto'), ['--edits', '0,0 0 // incremental edit\n']);
assert.equal(lineEdit.status, 0, JSON.stringify(lineEdit.result));

const blockEdit = parse(resolve(root, 'test/examples/highlight-roles.onto'), ['--edits', '0,0 0 /* a /* b */ c */\n']);
assert.equal(blockEdit.status, 0, JSON.stringify(blockEdit.result));

// Query smoke tests on highlight-roles.onto
const rolesPath = 'test/examples/highlight-roles.onto';
const highlights = run(['query', 'queries/highlights.scm', rolesPath]);
assert.equal(highlights.status, 0, highlights.stderr);
for (const capture of ['keyword', 'comment', 'string', 'number', 'operator', 'type.definition', 'variable.definition', 'variable.other.member', 'constant', 'namespace', 'function.call', 'attribute']) {
  assert(highlights.stdout.includes(capture), `highlights missing capture: ${capture}`);
}

const captures = [...highlights.stdout.matchAll(/capture: \d+ - ([\w.]+),[^\n]*text: `([^`]*)`/g)]
  .map(([, capture, text]) => ({capture, text}));

for (const [text, capture] of [
  ['RolesDemo', 'namespace'],
  ['Device', 'type.definition'],
  ['Core', 'constant'],
  ['DeviceStatus', 'type.definition'],
  ['Normal', 'constant'],
  ['StatusWire', 'type.definition'],
  ['Devices', 'type.definition'],
  ['Entity', 'type.definition'],
  ['DEV_EXT', 'variable.definition'],
  ['power', 'variable.other.member'],
  ['ipv4', 'function.call'],
  ['zh', 'attribute'],
  ['// Line comment covering highlight roles', 'comment'],
  ['/* outer /* nested */ block comment */', 'comment'],
]) {
  assert(captures.some(c => c.text === text && c.capture === capture), `expected ${text} => @${capture}`);
}

for (const [query, capture] of [['textobjects', 'class.around'], ['textobjects', 'entry.around'], ['textobjects', 'comment.around'], ['indents', 'indent'], ['indents', 'outdent']]) {
  const result = run(['query', `queries/${query}.scm`, rolesPath]);
  assert.equal(result.status, 0, result.stderr);
  assert(result.stdout.includes(capture), `${query}: missing @${capture}`);
}

console.log(`Parsed ${samples.length} bundled examples plus ${externals.length} external files; invalid syntax, recovery, incremental edits, and highlight/textobject/indent queries passed`);
