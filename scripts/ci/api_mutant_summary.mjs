// Tổng hợp kết quả suite API theo từng mutant: in các logical case (API-TC-xx) bị fail ở mỗi target.
// Dùng: node scripts/ci/api_mutant_summary.mjs <thư mục chứa results-<mutant>/results.json>
import fs from 'node:fs'; import path from 'node:path';
const dir = process.argv[2] ?? 'api-results';
const rows = [];
for (const d of fs.readdirSync(dir).sort()) {
  const f = path.join(dir, d, 'results.json'); if (!fs.existsSync(f)) continue;
  const r = JSON.parse(fs.readFileSync(f, 'utf8'));
  const failed = new Set(); let total = 0;
  const walk = s => { for (const spec of s.specs ?? []) for (const t of spec.tests ?? []) { total++; if (t.status === 'unexpected') failed.add(spec.title.split(' ')[0]); } (s.suites ?? []).forEach(walk); };
  (r.suites ?? []).forEach(walk);
  rows.push(`| ${d.replace('results-', '')} | ${r.stats.expected} | ${r.stats.unexpected} | ${[...failed].sort().join(', ') || '–'} |`);
}
const out = ['| Target | Test đạt | Test fail | Logical case fail |', '|---|---|---|---|', ...rows].join('\n');
console.log(out);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## A7-3 – API suite theo target\n\n${out}\n`);
