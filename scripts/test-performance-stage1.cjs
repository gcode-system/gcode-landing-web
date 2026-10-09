// No Firebase credentials or browser required. Run with:
// node scripts/test-performance-stage1.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');

const changedFiles = [
  'src/pages/index.tsx',
  'src/pages/_document.tsx',
  'src/presentation/features/home/index.tsx',
  'src/application/firebase/services/home.ts',
  'src/presentation/features/home/map/index.tsx',
  'src/presentation/components/nav/desktop/index.tsx',
  'src/presentation/components/nav/mobile/index.tsx',
  'src/presentation/components/nav/loadUserPages.ts',
];
for (const relative of changedFiles) {
  const isTsx = relative.endsWith('.tsx');
  const sourceFile = ts.createSourceFile(relative, read(relative), ts.ScriptTarget.Latest, true,
    isTsx ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  assert.equal(sourceFile.parseDiagnostics.length, 0, `${relative}: TypeScript syntax error`);
}

// Verify local imports with the project's actual tsconfig resolution rules.
// A syntax-only transpile cannot detect a typo in an import path.
const tsConfig = ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile);
assert.equal(tsConfig.error, undefined, 'Cannot read tsconfig.json');
const compilerOptions = ts.parseJsonConfigFileContent(tsConfig.config, ts.sys, root).options;
for (const relative of changedFiles) {
  const filePath = path.join(root, relative);
  const sourceFile = ts.createSourceFile(relative, read(relative), ts.ScriptTarget.Latest, true,
    relative.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  for (const statement of sourceFile.statements) {
    if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
    const specifier = statement.moduleSpecifier.text;
    if (!specifier.startsWith('.') && !specifier.startsWith('@/') &&
        !specifier.startsWith('@application/') &&
        !specifier.startsWith('@infrastructure/') &&
        !specifier.startsWith('@presentation/') &&
        specifier !== 'initFirebase' && specifier !== 'initFirebaseAdmin') continue;
    const resolution = ts.resolveModuleName(specifier, filePath, compilerOptions, ts.sys);
    assert.ok(resolution.resolvedModule, `${relative}: cannot resolve local import ${specifier}`);
  }
}

const homePage = read('src/pages/index.tsx');
const document = read('src/pages/_document.tsx');
const homeComponent = read('src/presentation/features/home/index.tsx');
const homeService = read('src/application/firebase/services/home.ts');
const hero = read('src/presentation/features/home/hero/index.tsx');
const product = read('src/presentation/features/product/index.tsx');
const program = read('src/presentation/features/program/index.tsx');
const map = read('src/presentation/features/home/map/index.tsx');
assert.doesNotMatch(homePage, /getHomeMessagesHeroData\(|getHomeMessagesData\(/,
  'Unused home messages must not be fetched');
assert.match(homeComponent, /\/\* 25\.05\.15 제거/,
  'Disabled home section must stay disabled');
assert.match(homeService, /\.collection\(CollectionEnum\.HOME_ADVANTAGE\)[\s\S]*?\.limit\(1\)\s*\.get\(\)/);
assert.match(homeService, /\.collection\(CollectionEnum\.HOME_COMPARISONS\)[\s\S]*?\.limit\(2\)\s*\.get\(\)/);
assert.match(document, /rel="preconnect"[\s\S]*?firebasestorage\.googleapis\.com/);
assert.match(homePage, /media="\(min-width: 992px\)"/);
assert.match(homePage, /media="\(max-width: 991px\)"/);
assert.match(hero, /<Swiper[\s\S]*autoplay=\{\{/);
assert.match(map, /<img src="\/images\/home\/map\/map\.png" alt="map" loading="lazy" \/>/);
assert.match(product, /<img src=\{product\.thumbnailUrl\}/);
assert.match(program, /<img src=\{thumbnail\}/);
assert(!changedFiles.some((file) => file.includes('/styles')),
  'No visual style modules may be included in this phase');

const navSrc = read('src/presentation/components/nav/loadUserPages.ts');
const compiled = ts.transpileModule(navSrc, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
let calls = 0;
let shouldReject = false;
const snapshots = {
  productTypesRenew: [{ type: 'pos', title: 'POS', order: 0 }],
  programsRenew: [{ type: 'food', title: '외식업', order: 0 }],
  programTypesRenew: [{ type: 'food', title: '외식업', order: 0 }],
};
const firebaseMock = {
  collection: (_db, name) => ({ name }),
  orderBy: (field, dir) => ({ field, dir }),
  query: (collectionRef) => collectionRef,
  getDocs: async ({ name }) => {
    calls += 1;
    await Promise.resolve();
    if (shouldReject) throw new Error('simulated firestore outage');
    return { docs: snapshots[name].map((item) => ({ data: () => item })) };
  },
};
const sandbox = {
  exports: {},
  require: (name) => {
    if (name === 'firebase/firestore') return firebaseMock;
    if (name === 'initFirebase') return { firebaseDB: {} };
    if (name === '@infrastructure/enums/collections') {
      return { CollectionEnum: {
        PRODUCT_TYPES_RENEW: 'productTypesRenew',
        PROGRAMS_RENEW: 'programsRenew',
        PROGRAM_TYPES_RENEW: 'programTypesRenew',
      } };
    }
    if (name === '@infrastructure/data/pages/user') {
      return { createUserPages: (data) => [data] };
    }
    throw Error(`Unexpected import: ${name}`);
  },
};
vm.runInNewContext(compiled, sandbox, { filename: 'loadUserPages.js' });
const { loadUserNavigationPages } = sandbox.exports;

(async () => {
  const first = loadUserNavigationPages();
  const second = loadUserNavigationPages();
  assert.strictEqual(first, second, 'Concurrent navigations must share one request');
  const [a, b] = await Promise.all([first, second]);
  assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)));
  assert.equal(calls, 3, 'Only three Firestore queries for concurrent navs');
  await loadUserNavigationPages();
  assert.equal(calls, 6, 'Completed navigation queries must NOT remain cached');

  shouldReject = true;
  await assert.rejects(loadUserNavigationPages(), /simulated firestore outage/);
  shouldReject = false;
  await loadUserNavigationPages();
  assert.equal(calls, 12, 'A failed query must be retryable');
  console.log('PASS: TS/TSX syntax, unchanged image rendering, data query bounds,');
  console.log('      hero preload, shared navigation request, freshness and retry.');
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
