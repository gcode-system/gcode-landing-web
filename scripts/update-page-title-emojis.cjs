#!/usr/bin/env node
'use strict';
/**
 * Only the pageTitle for greeting/business is changed. Firestore is never used.
 * Preference order avoids emoji collisions with every other page title.
 * Import this helper from export-page-titles.cjs so regeneration stays consistent.
 */
const fs = require('node:fs');
const path = require('node:path');

const TARGET_CHOICES = Object.freeze({
  greeting: Object.freeze(['💬', '🗣️', '👋', '✉️']),
  business: Object.freeze(['🙌', '🏢', '💼', '📊']),
});
const TARGET_NAMES = Object.keys(TARGET_CHOICES);

// Strip only one *leading* symbol and its following space; leave all original copy intact.
function removeLeadingEmoji(title) {
  if (typeof title !== 'string') throw new Error('pageTitle이 문자열이어야 합니다.');
  return title.replace(/^(?:\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*|\u00a9\uFE0F?)\s+/u, '');
}

function decoratePageTitles(rows) {
  const byName = new Map();
  for (const row of rows) {
    if (!row || typeof row.name !== 'string' || typeof row.pageTitle !== 'string') {
      throw new Error('유효하지 않은 타이틀 데이터입니다.');
    }
    if (byName.has(row.name)) throw new Error(`중복 페이지 데이터: ${row.name}`);
    byName.set(row.name, row);
  }
  for (const name of TARGET_NAMES) {
    if (!byName.has(name)) throw new Error(`페이지가 없습니다: ${name}`);
  }
  const takenTitles = Array.from(byName.values())
    .filter(row => !TARGET_NAMES.includes(row.name))
    .map(row => row.pageTitle);
  for (const name of TARGET_NAMES) {
    const row = byName.get(name);
    const icon = TARGET_CHOICES[name].find(emoji =>
      !takenTitles.some(title => title.includes(emoji))
    );
    if (!icon) throw new Error(`${name}: 중복되지 않는 이모지를 선택할 수 없습니다.`);
    const originalTitle = removeLeadingEmoji(row.pageTitle);
    if (!originalTitle.trim()) throw new Error(`${name}: 빈 페이지 제목입니다.`);
    const updated = { ...row, pageTitle: `${icon} ${originalTitle}` };
    byName.set(name, updated);
    takenTitles.push(updated.pageTitle);
  }
  return rows.map(row => byName.get(row.name));
}

// The existing exporter writes one JSON string value per pageTitle field. Keep
// all unrelated lines, expressions, whitespace, and brand variables byte-identical.
function rewriteGeneratedModule(source) {
  const blockPattern = /^  "([a-z]+)": \{\r?\n([\s\S]*?)^  \} as TitleType,/gm;
  const blocks = new Map();
  let match;
  while ((match = blockPattern.exec(source)) !== null) {
    const [, name, body] = match;
    const field = /^(\s*"pageTitle":\s*)(.+?)(,\r?)$/m.exec(body);
    if (!field) throw new Error(`${name}: pageTitle 필드를 찾지 못했습니다.`);
    let decoded;
    try {
      decoded = JSON.parse(field[2]);
    } catch (_) {
      // COMPANY_NAME expressions are possible on other pages. For emoji collision
      // checks, the raw expression still contains its literal emoji characters.
      if (TARGET_NAMES.includes(name)) throw new Error(`${name}: pageTitle이 JSON 문자열이 아닙니다.`);
      decoded = field[2];
    }
    if (typeof decoded !== 'string') throw new Error(`${name}: pageTitle이 문자열이 아닙니다.`);
    if (blocks.has(name)) throw new Error(`중복 정적 타이틀: ${name}`);
    blocks.set(name, { name, pageTitle: decoded });
  }
  if (blocks.size !== 8) throw new Error(`정적 페이지 개수가 8개가 아닙니다: ${blocks.size}`);
  const decorated = new Map(decoratePageTitles([...blocks.values()]).map(row => [row.name, row]));
  let changed = 0;
  const output = source.replace(blockPattern, (entire, name, body) => {
    if (!TARGET_NAMES.includes(name)) return entire;
    const updated = decorated.get(name);
    if (!updated) throw new Error(`타이틀 수정 실패: ${name}`);
    const newBody = body.replace(/^(\s*"pageTitle":\s*)(.+?)(,\r?)$/m,
      (_, start, old, suffix) => `${start}${JSON.stringify(updated.pageTitle)}${suffix}`
    );
    if (newBody !== body) changed++;
    return entire.replace(body, newBody);
  });
  if (changed !== 2 && changed !== 0) throw new Error(`타이틀 일부만 수정됐습니다: ${changed}`);
  return output;
}

function argValue(args, name) {
  const i = args.indexOf(name);
  if (i < 0 || !args[i + 1]) throw new Error(`필수 인자 누락: ${name}`);
  return args[i + 1];
}

if (require.main === module) {
  try {
    const input = path.resolve(argValue(process.argv, '--input'));
    const output = path.resolve(argValue(process.argv, '--output'));
    const original = fs.readFileSync(input, 'utf8');
    const updated = rewriteGeneratedModule(original);
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, updated, 'utf8');
    process.stdout.write('정적 타이틀: 대표인사말·사업소개 이모지 반영 (다른 문구 유지)\n');
  } catch (err) {
    process.stderr.write(`❌ 타이틀 이모지 변경 실패: ${err.message}\n`);
    process.exitCode = 1;
  }
}
module.exports = { TARGET_CHOICES, TARGET_NAMES, removeLeadingEmoji, decoratePageTitles, rewriteGeneratedModule };
