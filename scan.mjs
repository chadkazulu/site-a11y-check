// Weekly accessibility scan (read-only) of the managed sites' home pages, with axe-core.
// Each page is opened as a logged-out visitor at phone and desktop size; delayed scripts are
// triggered with a scroll, then axe runs the WCAG 2.0-2.2 A/AA rules plus axe best practices.
// Writes reports/latest.json, reports/latest.md and a dated copy of each. Never changes a site.
import { chromium, devices } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import fs from 'node:fs';

const SITES = [
  ['Empire Drywall', 'https://empiredrywallandframing.com/'],
  ['The Trade School', 'https://thetradeschool.org/'],
  ['White Bear Construction', 'https://whitebearconstruction.com/'],
  ['SBE Community Fund', 'https://sbecfund.org/'],
  ['Empire Painting', 'https://empirepaintingcompany.com/'],
  ['Numa Financial', 'https://numafinancialservices.com/'],
  ['MobileHomes4Less', 'https://mobilehomes4less.com/'],
  ['Shasta Builds', 'https://shastabuilds.com/'],
  ['Taste of Redding', 'https://tasteofredding.org/'],
];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const VIEWS = { phone: devices['Pixel 7'], desktop: { viewport: { width: 1366, height: 900 } } };
const only = process.argv[2]; // optional: one URL, for testing

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const date = new Date().toISOString().slice(0, 10);
const browser = await chromium.launch();
const results = [];

async function scanOnce(name, url, view) {
  const ctx = await browser.newContext({ ...VIEWS[view], userAgent: undefined });
  const page = await ctx.newPage();
  const row = { site: name, url, view, status: 'ok' };
  try {
    const resp = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    row.http = resp ? resp.status() : null;
    // Trigger LiteSpeed's delayed scripts (they start on the first scroll or key press).
    await page.mouse.wheel(0, 400); await sleep(2500);
    await page.mouse.wheel(0, -400); await sleep(1500);
    const title = await page.title();
    row.title = title;
    const body = (await page.locator('body').innerText().catch(() => '')).slice(0, 400);
    if (row.http >= 400 || /one moment, please|verify you are human|access denied|attention required/i.test(title + ' ' + body)) {
      row.status = 'blocked';
      row.note = `HTTP ${row.http}; the host's firewall or bot check answered instead of the site ("${title}")`;
      return row;
    }
    const r = await new AxeBuilder({ page }).withTags(TAGS).exclude('#wpadminbar').analyze();
    row.axe = r.testEngine.version;
    row.passes = r.passes.length;
    row.violations = r.violations.map((v) => ({
      id: v.id, impact: v.impact, help: v.help, helpUrl: v.helpUrl, count: v.nodes.length,
      nodes: v.nodes.slice(0, 5).map((n) => ({ target: n.target.join(' '), summary: n.failureSummary, html: n.html.slice(0, 200) })),
    }));
    row.needsReview = r.incomplete.map((v) => ({ id: v.id, impact: v.impact, count: v.nodes.length,
      reasons: [...new Set(v.nodes.map((n) => (n.any[0] && n.any[0].data && n.any[0].data.messageKey) || 'unknown'))] }));
  } catch (e) {
    row.status = 'error';
    row.note = String(e.message || e).split('\n')[0];
  } finally {
    await ctx.close();
  }
  return row;
}

for (const [name, url] of SITES) {
  if (only && url !== only && !url.startsWith(only)) continue;
  for (const view of Object.keys(VIEWS)) {
    let row = await scanOnce(name, url, view);
    if (row.status !== 'ok') { await sleep(75000); row = await scanOnce(name, url, view); row.retried = true; } // host firewall: wait, retry once
    results.push(row);
    console.log(`${name} (${view}): ${row.status}${row.violations ? `, ${row.violations.length} violations, ${row.passes} passes` : ''}${row.note ? ' - ' + row.note : ''}`);
    await sleep(4000); // keep well under the host's burst limit
  }
}
await browser.close();

// Markdown summary
const lines = [`# Accessibility scan (axe-core), ${date}`, '',
  'Read-only scan of each home page as a logged-out visitor, phone (Pixel 7) and desktop (1366 px), WCAG 2.0-2.2 A/AA plus axe best practices.', '',
  '| Site | View | Result | Violations | Needs review | Passed rules |', '|---|---|---|---|---|---|'];
for (const r of results) {
  const res = r.status === 'ok' ? (r.violations.length ? '**Issues**' : 'Clean') : (r.status === 'blocked' ? 'Blocked by host' : 'Error');
  const nr = r.needsReview ? r.needsReview.map((x) => `${x.id} (${x.count}${x.reasons.includes('bgImage') ? ', text over photo' : ''})`).join(', ') || '0' : '-';
  lines.push(`| ${r.site} | ${r.view} | ${res} | ${r.violations ? r.violations.length : '-'} | ${nr} | ${r.passes ?? '-'} |`);
}
for (const r of results.filter((r) => r.status !== 'ok' || r.violations.length)) {
  lines.push('', `## ${r.site} (${r.view})`);
  if (r.note) lines.push('', r.note);
  for (const v of r.violations || []) {
    lines.push('', `- **${v.help}** (${v.id}, ${v.impact}, ${v.count} element${v.count > 1 ? 's' : ''}) ${v.helpUrl}`);
    for (const n of v.nodes) lines.push(`  - \`${n.target}\`: ${n.summary.replace(/\n+/g, ' ').slice(0, 300)}`);
  }
}
const md = lines.join('\n') + '\n';
fs.mkdirSync('reports', { recursive: true });
const json = JSON.stringify({ date, results }, null, 1);
if (!only) {
  fs.writeFileSync(`reports/${date}.json`, json); fs.writeFileSync(`reports/${date}.md`, md);
  fs.writeFileSync('reports/latest.json', json); fs.writeFileSync('reports/latest.md', md);
} else {
  fs.writeFileSync('reports/test.md', md);
}
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
console.log(md);
