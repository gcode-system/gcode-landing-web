// Runs without Firebase credentials or network access; uses an in-memory Firestore double.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
function load(relative, dependencies = {}) {
  const filename = path.join(root, relative);
  const result = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { fileName: filename, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true }, reportDiagnostics: true });
  assert.equal((result.diagnostics || []).filter((x) => x.category === ts.DiagnosticCategory.Error).length, 0, relative);
  const module = { exports: {} };
  new Function('module', 'exports', 'require', result.outputText)(module, module.exports, (name) => Object.prototype.hasOwnProperty.call(dependencies, name) ? dependencies[name] : require(name));
  return module.exports;
}
const db = new Map();
const clone = (value) => value === undefined ? undefined : JSON.parse(JSON.stringify(value));
function collection(name) {
  const makeRef = (id) => ({ name, id, kind: 'doc' });
  const read = (ref) => {
    if (ref.kind === 'doc') {
      const data = db.get(`${name}/${ref.id}`);
      return { exists: data !== undefined, id: ref.id, ref, data: () => clone(data) };
    }
    const docs = [...db.entries()].filter(([key, value]) => key.startsWith(`${name}/`) && (!ref.order || value[ref.order] !== undefined)).map(([key, value]) => ({ id: key.split('/')[1], ref: makeRef(key.split('/')[1]), data: () => clone(value) }));
    if (ref.order) docs.sort((a, b) => a.data()[ref.order] - b.data()[ref.order]);
    return { docs, empty: docs.length === 0 };
  };
  return { name, doc: makeRef, orderBy: (order) => ({ kind: 'query', name, order, get: async () => read({ order }) }), read };
}
const firebaseAdminDB = {
  collection,
  runTransaction: async (fn) => {
    const writes = [];
    const tx = {
      get: async (ref) => collection(ref.name).read(ref),
      set: (ref, value) => writes.push(() => db.set(`${ref.name}/${ref.id}`, clone(value))),
      create: (ref, value) => writes.push(() => { assert(!db.has(`${ref.name}/${ref.id}`)); db.set(`${ref.name}/${ref.id}`, clone(value)); }),
      update: (ref, value) => writes.push(() => { assert(db.has(`${ref.name}/${ref.id}`)); db.set(`${ref.name}/${ref.id}`, { ...db.get(`${ref.name}/${ref.id}`), ...clone(value) }); }),
      delete: (ref) => writes.push(() => db.delete(`${ref.name}/${ref.id}`)),
    };
    const result = await fn(tx);
    writes.forEach((write) => write());
    return result;
  },
};
const model = load('src/application/industry/model.ts');
const services = load('src/application/industry/server.ts', { 'initFirebaseAdmin': { firebaseAdminDB }, './model': model });
const api = load('src/pages/api/admin/industry.ts', {
  'next-auth/jwt': { getToken: async ({ req }) => req.mockRole ? { user: { role: req.mockRole } } : null },
  'firebase-admin': { storage: () => ({ bucket: (name) => ({ name, file: (path) => ({ save: async (bytes, options) => { assert(path.startsWith('industriesRenew/')); assert(bytes.length > 0); assert(options.metadata.metadata.firebaseStorageDownloadTokens); } }) }) }) }, 'initFirebaseAdmin': { firebaseAdminDB }, '@/application/industry/model': model,
}).default;
const nav = load('src/infrastructure/data/pages/user/index.tsx', { '@/application/industry/model': model, '@presentation/features/program/model': { programTypeOptions: () => [] } });
const invoke = async (body, role = 2, method = 'POST') => {
  const res = { code: 0, payload: null, setHeader() {}, status(code) { this.code = code; return this; }, json(payload) { this.payload = payload; return this; }, end() { return this; } };
  await api({ method, mockRole: role, headers: { 'content-type': 'application/json' }, body }, res);
  return res;
};
const check = async (action, entity, id, data, expected = 200) => {
  const result = await invoke({ action, entity, id, data });
  assert.equal(result.code, expected, JSON.stringify(result.payload));
};
(async () => {
  const expected = ['카페/베이커리', '음식점', '뷰티샵', '술집', '피트니스'];
  assert.deepEqual((await services.getIndustryTypes()).map((x) => x.title), expected);
  assert.equal(db.size, 0, 'public read must not write');
  const first = await services.getIndustryTypes(true);
  assert.deepEqual(first.map((x) => x.title), expected);
  assert.equal(db.size, 6, 'five category documents and seed marker');
  await services.getIndustryTypes(true);
  assert.equal(db.size, 6, 'no duplicate seed');
  const initialMenu = nav.createUserPages({ industryTypes: first });
  assert.equal(initialMenu[0].title, '업종선택');
  assert.equal(initialMenu[1].title, '제품소개');
  assert.equal(initialMenu[0].items[0].link, model.industryLink('cafe-bakery'));
  const category = first[0];
  assert.equal((await invoke({ action: 'delete', entity: 'type', id: category.id }, 0)).code, 401);
  assert.equal((await invoke({ action: 'delete', entity: 'type', id: category.id }, 1)).code, 401);
  assert.equal((await invoke({}, 2, 'GET')).code, 405);
  await check('update', 'type', category.id, { ...category, title: '카페 및 베이커리', order: 9 });
  const renamed = await services.getIndustryTypes();
  assert.equal(renamed[renamed.length - 1].title, '카페 및 베이커리');
  assert.equal(nav.createUserPages({ industryTypes: renamed })[0].items.at(-1).link, model.industryLink(category.type));
  await check('update', 'type', category.id, { ...category, type: first[1].type }, 400);
  await check('create', 'type', 'new-category', { type: category.type, title: '중복', order: 6 }, 400);
  await check('create', 'type', 'new-category', { type: 'retail', title: '도소매업', order: 6 });
  process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET = 'example.appspot.com';
  const uploaded = await invoke({ action: 'upload', data: 'data:image/png;base64,' + Buffer.from([137,80,78,71,13,10,26,10]).toString('base64') });
  assert.equal(uploaded.code, 200);
  assert(uploaded.payload.url.includes('industriesRenew%2F'));
  assert.equal((await invoke({ action: 'upload', data: 'data:image/png;base64,AAAA' })).code, 400);
  const card = { type: category.type, name: '포스 설치 사례', desc: '설명', parentId: '', slug: 'pos', thumbnailUrl: 'https://firebasestorage.googleapis.com/v0/b/example.appspot.com/o/industriesRenew%2Ftest.jpeg?alt=media', order: 1 };
  await check('create', 'card', 'card-a', card);
  await check('create', 'card', 'duplicate', card, 400);
  await check('create', 'card', 'invalid-parent', { ...card, slug: 'another', parentId: 'unknown' }, 400);
  await check('create', 'card', 'card-b', { ...card, slug: 'child', parentId: 'card-a' });
  await check('delete', 'type', category.id, null, 400);
  await check('delete', 'card', 'card-a', null, 400);
  await check('content', 'card', 'card-b', { content: '<p>상세 내용</p>' });
  await check('faq', 'card', 'card-b', { faqTitle: 'FAQ', faqs: [{ id: 'faq-one', question: '질문', answer: '답변', order: 1 }] });
  await check('inquiry', 'card', 'card-b', { inquiryEnabled: true, inquiryProducts: [{ id: 'option-one', name: '상담', order: 1 }] });
  const saved = (await services.getIndustries()).find((x) => x.id === 'card-b');
  assert.equal(saved.content, '<p>상세 내용</p>');
  assert.equal(saved.faqs[0].answer, '답변');
  assert.equal(saved.inquiryProducts[0].name, '상담');
  // Renaming the URL updates both parent and child cards, preserving all content.
  const editedCategory = { ...category, type: 'coffee-bakery', title: '커피·베이커리', order: 9 };
  await check('update', 'type', category.id, editedCategory);
  const afterRename = await services.getIndustryTypes();
  assert.equal(afterRename.find((x) => x.id === category.id).type, editedCategory.type);
  assert.equal(afterRename.find((x) => x.id === category.id).title, editedCategory.title);
  assert.equal(nav.createUserPages({ industryTypes: afterRename })[0].items.at(-1).link, model.industryLink(editedCategory.type));
  const migrated = await services.getIndustries();
  assert.deepEqual(migrated.map((x) => x.type), [editedCategory.type, editedCategory.type]);
  assert.deepEqual(migrated.find((x) => x.id === 'card-b'), { ...saved, type: editedCategory.type, updatedAt: migrated.find((x) => x.id === 'card-b').updatedAt });
  await check('update', 'type', category.id, { ...editedCategory, type: first[1].type }, 400);
  assert.deepEqual(await services.getIndustries(), migrated, 'duplicate URL rejection must not change cards');
  await check('delete', 'type', category.id, null, 400);
  await check('create', 'type', 'reuse-old', { type: category.type, title: '새 카페', order: 10 });
  await check('delete', 'card', 'card-b');
  await check('delete', 'card', 'card-a');
  for (const category of await services.getIndustryTypes()) await check('delete', 'type', category.id);
  assert.deepEqual(await services.getIndustryTypes(true), [], 'deleted categories must not reappear');
  assert.equal(nav.createUserPages({ industryTypes: [] })[0].link, '/industry');
  assert.deepEqual(nav.createUserPages({ industryTypes: [] })[0].items, []);
  assert.equal(db.size, 1);
  console.log('PASS: industry seed, navigation, order/name/URL edits and linked-card migration, authorization, duplicate protection, card hierarchy, editor/FAQ/inquiry persistence, deletion, no reseed');
})().catch((error) => { console.error(error); process.exitCode = 1; });
