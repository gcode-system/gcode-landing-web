'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { decoratePageTitles, rewriteGeneratedModule } = require('./update-page-title-emojis.cjs');
const { renderModule, PAGE_NAMES } = require('./export-page-titles.cjs');

function fixture(otherTitles = {}) {
  return PAGE_NAMES.map((name, i) => ({
    id: `test-${i}`, name, order: i,
    pageTitle: otherTitles[name] || ({
      store: '🙌 설치 매장',
      contact: '🤝 상담신청',
      greeting: '대표인사말',
      business: '사업소개',
    }[name] || `page ${name}`),
    title_1: name === 'greeting' ? '부경포스넷을 찾아주셔서' : '원래 제목',
    title_2: name === 'greeting' ? '진심으로 감사합니다.' : '원래 설명',
  }));
}
const data = fixture();
const decorated = decoratePageTitles(data);
const get = (rows, name) => rows.find(row => row.name === name);
assert.equal(get(decorated, 'greeting').pageTitle, '💬 대표인사말');
assert.equal(get(decorated, 'business').pageTitle, '🏢 사업소개');
assert.equal(get(decorated, 'store').pageTitle, '🙌 설치 매장');
assert.equal(get(decorated, 'contact').pageTitle, '🤝 상담신청');
assert.equal(get(decorated, 'greeting').title_1, '부경포스넷을 찾아주셔서');
assert.equal(get(decorated, 'greeting').title_2, '진심으로 감사합니다.');
assert.equal(get(data, 'greeting').pageTitle, '대표인사말'); // no in-place mutation
assert.deepEqual(decoratePageTitles(decorated), decorated); // idempotent

const collision = decoratePageTitles(fixture({ faq: '💬 FAQ', introduction: '🏢 회사소개' }));
assert.equal(get(collision, 'greeting').pageTitle, '🗣️ 대표인사말');
assert.equal(get(collision, 'business').pageTitle, '💼 사업소개');
const exported = renderModule(data);
assert.match(exported, /"greeting": \{[\s\S]*?"pageTitle": "💬 대표인사말"/);
assert.match(exported, /"business": \{[\s\S]*?"pageTitle": "🏢 사업소개"/);
assert.match(exported, /"title_1": COMPANY_NAME \+ "을 찾아주셔서"/);
assert.equal(rewriteGeneratedModule(exported), exported);
const legacyGenerated = exported.replace('"pageTitle": "💬 대표인사말"', '"pageTitle": "대표인사말"')
  .replace('"pageTitle": "🏢 사업소개"', '"pageTitle": "사업소개"');
assert.equal(rewriteGeneratedModule(legacyGenerated), exported);
assert.equal(rewriteGeneratedModule(rewriteGeneratedModule(legacyGenerated)), exported);

if (process.env.CHECK_GENERATED_TITLES === '1') {
  const generated = fs.readFileSync(path.join(__dirname, '..', 'src/constants/pageTitles.generated.ts'), 'utf8');
  assert.equal(rewriteGeneratedModule(generated), generated);
  assert.match(generated, /"greeting": \{[\s\S]*?"pageTitle": "(?:💬|🗣️|👋|✉️) 대표인사말"/);
  assert.match(generated, /"business": \{[\s\S]*?"pageTitle": "(?:🙌|🏢|💼|📊) 사업소개"/);
}
console.log('PASS: unique heading emojis, business 🙌 fallback, preserved title copy, export consistency, idempotence');
