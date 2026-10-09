// Lightweight regression checks for legacy + nested program documents.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const ts = require('typescript');
const filename = require('node:path').resolve(__dirname, '../src/presentation/features/program/model.ts');
const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const local = new Module(filename, module);
local.filename = filename;
local.paths = module.paths;
local._compile(compiled, filename);
const model = local.exports;

const legacy = {
  id: 'legacy-food', type: 'food', title: '외식업', order: 1,
  imgUrl: 'https://example.com/old.png?alt=media&token=abc',
  content: '<p>기존 본문</p>', createdAt: '', updatedAt: '',
};
const category = {
  id: 'category-a', type: 'food', name: '자식 카테고리', slug: 'category-a', order: 2,
  createdAt: '', updatedAt: '',
};
const child = {
  id: 'child-a', type: 'food', name: '자식 프로그램', slug: 'child-a',
  parentId: 'category-a', order: 3, createdAt: '', updatedAt: '',
};
const bySlug = { ...child, id: 'child-b', slug: 'child-b', parentId: 'category-a' };
const unrelated = { ...child, id: 'other', type: 'delivery', parentId: 'category-a' };
const items = [legacy, category, child, bySlug, unrelated];
assert.deepEqual(model.programRoots(items, 'food').map((x) => x.id), ['legacy-food', 'category-a']);
assert.deepEqual(model.programChildren(items, category).map((x) => x.id), ['child-a', 'child-b']);
assert.equal(model.programParent(items, child).id, 'category-a');
assert.equal(model.programParent(items, unrelated), null);
assert.equal(model.programMatchesQuery(child, 'child-a'), true);
assert.equal(model.programMatchesQuery(child, 'no-match'), false);
assert.equal(model.programName(legacy), '외식업');
assert.equal(model.programThumbnail(legacy), legacy.imgUrl);
const html = model.programEditorHtml(legacy);
assert.match(html, /<img src="https:\/\/example.com\/old.png\?alt=media&amp;token=abc"/);
assert.match(html, /기존 본문/);
assert.equal(model.programEditorHtml({ ...legacy, content: html }), html);
assert.equal(model.programEditorHtml({ ...legacy, imgUrl: '' }), legacy.content);
const labels = model.programTypeOptions(items, [
  { id: 't', type: 'food', title: '음식점', order: 1, createdAt: '', updatedAt: '' },
]);
assert.deepEqual(labels.map((x) => [x.type, x.title]), [['food', '음식점'], ['delivery', 'delivery']]);
console.log('PASS: program model (legacy images, categories, nesting, query, type options)');
