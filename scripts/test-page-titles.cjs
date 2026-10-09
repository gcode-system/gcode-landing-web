'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { PAGE_NAMES, brandExpression, renderModule } = require('./export-page-titles.cjs');

assert.equal(brandExpression('부경포스넷과 함께'), 'COMPANY_NAME + "과 함께"');
assert.equal(brandExpression('부경포스넷'), 'COMPANY_NAME');
assert.equal(brandExpression('포스넷도 동일'), 'COMPANY_NAME + "도 동일"');
assert.equal(brandExpression('부경포스넷 + 부경포스넷'), 'COMPANY_NAME + " + " + COMPANY_NAME');
assert.equal(brandExpression('해당 업체'), '"해당 업체"');
const evaluatedTitle = Function('COMPANY_NAME', `return ${brandExpression('부경포스넷과 포스넷이 함께')};`)('새로운상호명');
assert.equal(evaluatedTitle, '새로운상호명과 새로운상호명이 함께');
assert.equal(brandExpression('` ${name} \\n부경포스넷'), '"` ${name} \\\\n" + COMPANY_NAME');
const docs = PAGE_NAMES.map((name, index) => ({
  id: String(index), name, order: index,
  pageTitle: name === 'store' ? '🙌 설치 매장' : `page ${name}`,
  title_1: name === 'store' ? '부경포스넷과 함께 더 멀리 나아가는' : '변경 없음',
  title_2: name === 'store' ? '가맹점들을 소개합니다.' : '설명',
  createdAt: '2024-05-20T09:22:33.123Z', updatedAt: '2024-05-20T09:22:33.123Z',
}));
const source = renderModule(docs);
assert.match(source, /"store": \{/);
assert.match(source, /"title_1": COMPANY_NAME \+ "과 함께 더 멀리 나아가는"/);
assert.match(source, /"title_2": "가맹점들을 소개합니다\."/);
assert.doesNotMatch(source, /포스넷/);
assert.throws(() => renderModule(docs.slice(1)), /필요한 문서/);
assert.throws(() => renderModule([...docs, docs[0]]), /중복된 name/);
const common = fs.readFileSync(path.join(__dirname, '..', 'src/application/firebase/services/common.ts'), 'utf8');
assert.match(common, /STATIC_PAGE_TITLES\[name\]/);
assert.doesNotMatch(common, /firebaseAdminDB|\.collection\(/);
if (process.env.CHECK_GENERATED_TITLES === '1') {
  const generated = fs.readFileSync(path.join(__dirname, '..', 'src/constants/pageTitles.generated.ts'), 'utf8');
  for (const name of PAGE_NAMES) assert(generated.includes(`"${name}": {`), name);
  assert.match(generated, /COMPANY_NAME/);
}
console.log('PASS: 8 Firestore titles -> static exact strings, company name substitution, no runtime title reads');
