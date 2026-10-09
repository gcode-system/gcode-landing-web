'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const source = read('src/constants/company.ts');
assert.doesNotMatch(source, /NEXT_PUBLIC_COMPANY_NAME|process\.env|DEFAULT_COMPANY_NAME|COMPANY_REVIEW_NAME/, 'One local brand constant only');
assert.match(source, /export const COMPANY_NAME = '부경포스넷';/);

function getCompanyName(config) {
  const executable = `${config.replace('export const COMPANY_NAME', 'const COMPANY_NAME')}\nCOMPANY_NAME`;
  return vm.runInNewContext(executable);
}
assert.equal(getCompanyName(source), '부경포스넷');
const newName = '새로운상호명';
const modified = source.replace("export const COMPANY_NAME = '부경포스넷';", `export const COMPANY_NAME = '${newName}';`);
assert.notEqual(modified, source);
assert.equal(getCompanyName(modified), newName);

const partner = read('src/presentation/features/home/partner/index.tsx');
const review = read('src/presentation/features/home/review/index.tsx');
assert.equal((partner.match(/\{COMPANY_NAME\}/g) || []).length, 3);
assert.match(review, /import \{ COMPANY_NAME \} from ['"]@\/constants\/company['"]/);
assert.match(review, /\{COMPANY_NAME\}/);
assert.doesNotMatch(review, /COMPANY_REVIEW_NAME|포스넷/);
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
console.log('PASS: one full company name used in all source-backed branding, no nickname or brand environment variable');
