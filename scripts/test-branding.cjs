'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const source = read('src/constants/company.ts');
// This file contains only plain, untyped const exports; evaluate each environment independently.
const executable = `${source.replaceAll('export const ', 'const ')}\n({COMPANY_NAME,COMPANY_REVIEW_NAME})`;
const run = (env) => vm.runInNewContext(executable, { process: { env } });
assert.equal(run({}).COMPANY_NAME, '부경포스넷');
assert.equal(run({}).COMPANY_REVIEW_NAME, '포스넷');
assert.equal(run({ NEXT_PUBLIC_COMPANY_NAME: ' 신상호명 ' }).COMPANY_NAME, '신상호명');
assert.equal(run({ NEXT_PUBLIC_COMPANY_NAME: ' 신상호명 ' }).COMPANY_REVIEW_NAME, '신상호명');
assert.equal(run({ NEXT_PUBLIC_COMPANY_NAME: ' ' }).COMPANY_NAME, '부경포스넷');
assert.equal(run({ NEXT_PUBLIC_COMPANY_NAME: '새포스넷' }).COMPANY_REVIEW_NAME, '새포스넷');

const partner = read('src/presentation/features/home/partner/index.tsx');
const review = read('src/presentation/features/home/review/index.tsx');
assert.equal((partner.match(/\{COMPANY_NAME\}/g) || []).length, 3); // mobile + desktop + commented legacy
assert.match(review, /\{COMPANY_REVIEW_NAME\}/);
for (const file of [partner, review]) {
  assert(!file.includes('부경포스넷'), 'Hardcoded brand remains in home components');
}
function list(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const name = path.join(dir, entry.name);
    return entry.isDirectory() ? list(name) : [name];
  });
}
const allSourceFiles = list(path.join(root, 'src')).filter((f) => /\.(tsx?|jsx?|scss|css)$/.test(f));
const hardcoded = allSourceFiles.filter((file) => {
  return file !== path.join(root, 'src/constants/company.ts') && fs.readFileSync(file, 'utf8').includes('부경포스넷');
});
assert.deepEqual(hardcoded, [], `Uncentralized company names: ${hardcoded.join(', ')}`);
for (const f of ['public/logo.png','public/favicon.ico','public/ogImage.png']) {
  assert(fs.existsSync(path.join(root, f)), `Expected brand asset missing: ${f}`);
}
console.log('PASS: branding configuration (legacy and alternate), home copy, source literals, static asset paths');
