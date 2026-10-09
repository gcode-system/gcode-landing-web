'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const source = read('src/constants/company.ts');
assert.doesNotMatch(source, /NEXT_PUBLIC_COMPANY_NAME|process\.env|DEFAULT_COMPANY_NAME/, 'Brand name must be local to each repository');
assert.match(source, /export const COMPANY_NAME = '부경포스넷';/);

function resolveBrand(config) {
  const executable = `${config.replaceAll('export const ', 'const ')}\n({ COMPANY_NAME, COMPANY_REVIEW_NAME })`;
  return vm.runInNewContext(executable);
}
assert.equal(resolveBrand(source).COMPANY_NAME, '부경포스넷');
assert.equal(resolveBrand(source).COMPANY_REVIEW_NAME, '포스넷');
const newName = '새로운상호명';
const modified = source.replace("export const COMPANY_NAME = '부경포스넷';", `export const COMPANY_NAME = '${newName}';`);
assert.notEqual(modified, source);
assert.equal(resolveBrand(modified).COMPANY_NAME, newName);
assert.equal(resolveBrand(modified).COMPANY_REVIEW_NAME, newName);

const partner = read('src/presentation/features/home/partner/index.tsx');
const review = read('src/presentation/features/home/review/index.tsx');
assert.equal((partner.match(/\{COMPANY_NAME\}/g) || []).length, 3);
assert.match(review, /\{COMPANY_REVIEW_NAME\}/);
for (const component of [partner, review]) {
  assert(!component.includes('부경포스넷'), 'Hardcoded brand remains in home components');
}
function list(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? list(file) : [file];
  });
}
const hardcoded = list(path.join(root, 'src')).filter((f) => {
  return /\.(tsx?|jsx?|scss|css)$/.test(f)
    && f !== path.join(root, 'src/constants/company.ts')
    && fs.readFileSync(f, 'utf8').includes('부경포스넷');
});
assert.deepEqual(hardcoded, [], `Hardcoded company name outside config: ${hardcoded.join(', ')}`);
// The patch should preserve the existing CSS, cards, and pages (only branding components change).
console.log('PASS: independent repository branding, legacy heading, one-variable rename, no branding environment variable');
