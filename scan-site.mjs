// Full-site accessibility scan (read-only), on demand: every page in one site's sitemap, with axe-core.
// Usage: node scan-site.mjs <site key>   (keys below), or node scan-site.mjs <base URL> for testing.
// Reads the sitemap (Rank Math's sitemap_index.xml, or WordPress's wp-sitemap.xml), then opens each page
// as a logged-out visitor at phone and desktop size and runs WCAG 2.0-2.2 A/AA + best-practice rules.
// Writes reports/full/<key>-latest.md/.json and a dated copy. Never changes a site.
import { chromium, devices, request } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import fs from 'node:fs';

const SITES = {
  'empire-drywall': ['Empire Drywall', 'https://empiredrywallandframing.com/'],
  'trade-school': ['The Trade School', 'https://thetradeschool.org/'],
  'white-bear': ['White Bear Construction', 'https://whitebearconstruction.com/'],
  'community-fund': ['SBE Community Fund', 'https://sbecfund.org/'],
  'empire-painting': ['Empire Painting', 'https://empirepaintingcompany.com/'],
  'numa': ['Numa Financial', 'https://numafinancialservices.com/'],
  'mobilehomes4less': ['MobileHomes4Less', 'https://mobilehomes4less.com/'],
  'shasta-builds': ['Shasta Builds', 'https://shastabuilds.com/'],
  'taste-of-redding': ['Taste of Redding', 'https://tasteofredding.org/'],
  // Temporary (6 Dec 2026): the Taste of Redding Divi rebuild before launch. Only works while its coming-soon screen is paused. Remove after launch.
  'taste-of-redding-staging': ['Taste of Redding (staging)', 'https://staging.tasteofredding.org/'],
};
const arg = process.argv[2] || 'trade-school';
const [NAME, BASE] = SITES[arg] || ['Test site', arg];
const KEY = SITES[arg] ? arg : 'test';
const MAX_PAGES = 60;
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const VIEWS = { phone: devices['Pixel 7'], desktop: { viewport: { width: 1366, height: 900 } } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const date = new Date().toISOString().slice(0, 10);

// 1. Page list from the sitemap
const api = await request.newContext();
async function locs(url) {
  const r = await api.get(url, { timeout: 30000 }).catch(() => null);
  if (!r || !r.ok()) return null;
  const xml = await r.text();
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));
}
let urls = [], source = '';
for (const index of ['sitemap_index.xml', 'wp-sitemap.xml']) {
  const top = await locs(new URL(index, BASE).href);
  if (!top || !top.length) continue;
  source = index;
  for (const u of top) {
    if (/\.xml(\?|$)/.test(u)) {
      if (/(author|category|tag|users|taxonom)/i.test(u)) continue; // pages and posts only
      urls.push(...((await locs(u)) || []));
      await sleep(1500);
    } else urls.push(u);
  }
  break;
}
if (!urls.length) { urls = [BASE]; source = 'no sitemap found; home page only'; }
urls = [...new Set(urls)].filter((u) => u.startsWith(BASE.replace(/\/$/, ''))).slice(0, MAX_PAGES);
await api.dispose();
console.log(`${NAME}: ${urls.length} pages from ${source}`);

// 2. Scan each page
const browser = await chromium.launch();
async function scanOnce(url, view) {
  const ctx = await browser.newContext({ ...VIEWS[view] });
  const page = await ctx.newPage();
  const row = { url, path: new URL(url).pathname, view, status: 'ok' };
  try {
    const resp = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    row.http = resp ? resp.status() : null;
    await page.mouse.wheel(0, 400); await sleep(2500);
    await page.mouse.wheel(0, -400); await sleep(1500);
    row.title = await page.title();
    const body = (await page.locator('body').innerText().catch(() => '')).slice(0, 400);
    if (row.http >= 400 || /one moment, please|verify you are human|access denied|attention required/i.test(row.title + ' ' + body)) {
      row.status = 'blocked'; row.note = `HTTP ${row.http}; the host answered instead of the page ("${row.title}")`; return row;
    }
    const r = await new AxeBuilder({ page }).withTags(TAGS).exclude('#wpadminbar').analyze();
    row.axe = r.testEngine.version;
    row.passes = r.passes.length;
    row.violations = r.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, helpUrl: v.helpUrl, count: v.nodes.length,
      nodes: v.nodes.slice(0, 5).map((n) => ({ target: n.target.join(' '), summary: n.failureSummary, html: n.html.slice(0, 200) })) }));
    row.needsReview = r.incomplete.map((v) => ({ id: v.id, impact: v.impact, count: v.nodes.length,
      reasons: [...new Set(v.nodes.map((n) => (n.any[0] && n.any[0].data && n.any[0].data.messageKey) || 'unknown'))] }));
  } catch (e) {
    row.status = 'error'; row.note = String(e.message || e).split('\n')[0];
  } finally { await ctx.close(); }
  return row;
}
const results = [];
for (const url of urls) {
  for (const view of Object.keys(VIEWS)) {
    let row = await scanOnce(url, view);
    if (row.status !== 'ok') { await sleep(75000); row = await scanOnce(url, view); row.retried = true; }
    results.push(row);
    console.log(`${row.path} (${view}): ${row.status}${row.violations ? `, ${row.violations.length} violations` : ''}${row.note ? ' - ' + row.note : ''}`);
    await sleep(4000);
  }
}
await browser.close();

// 3. Report: one row per page, then details of every violation, grouped by rule
const ok = results.filter((r) => r.status === 'ok');
const pagesWithIssues = new Set(ok.filter((r) => r.violations.length).map((r) => r.path));
const lines = [`# Full-site accessibility scan (axe-core): ${NAME}, ${date}`, '',
  `${urls.length} pages from ${source}, each at phone (Pixel 7) and desktop (1366 px), logged out. WCAG 2.0-2.2 A/AA plus axe best practices. Read-only.`, '',
  `**Summary:** ${pagesWithIssues.size} of ${urls.length} pages have violations; ${results.filter((r) => r.status !== 'ok').length} page views could not be scanned.`, '',
  '| Page | Phone | Desktop | Needs review (phone / desktop) |', '|---|---|---|---|'];
const cell = (r) => !r ? '-' : r.status !== 'ok' ? (r.status === 'blocked' ? 'Blocked' : 'Error') : r.violations.length ? `**${r.violations.reduce((a, v) => a + v.count, 0)} issue(s)**` : 'Clean';
const nr = (r) => r && r.needsReview ? (r.needsReview.reduce((a, x) => a + x.count, 0) || 0) : '-';
for (const u of urls) {
  const p = results.find((r) => r.url === u && r.view === 'phone'), d = results.find((r) => r.url === u && r.view === 'desktop');
  lines.push(`| ${new URL(u).pathname} | ${cell(p)} | ${cell(d)} | ${nr(p)} / ${nr(d)} |`);
}
const byRule = {};
for (const r of ok) for (const v of r.violations) {
  (byRule[v.id] ||= { help: v.help, impact: v.impact, helpUrl: v.helpUrl, hits: [] }).hits.push({ path: r.path, view: r.view, count: v.count, nodes: v.nodes });
}
if (Object.keys(byRule).length) lines.push('', '## Violations by rule');
for (const [id, x] of Object.entries(byRule)) {
  lines.push('', `### ${x.help} (${id}, ${x.impact})`, x.helpUrl, '');
  for (const h of x.hits) {
    lines.push(`- **${h.path}** (${h.view}, ${h.count} element${h.count > 1 ? 's' : ''})`);
    for (const n of h.nodes) lines.push(`  - \`${n.target}\`: ${n.summary.replace(/\n+/g, ' ').slice(0, 260)}`);
  }
}
const failed = results.filter((r) => r.status !== 'ok');
if (failed.length) { lines.push('', '## Not scanned'); for (const r of failed) lines.push(`- ${r.path} (${r.view}): ${r.note}`); }
const md = lines.join('\n') + '\n';
fs.mkdirSync('reports/full', { recursive: true });
const json = JSON.stringify({ date, site: NAME, base: BASE, source, results }, null, 1);
fs.writeFileSync(`reports/full/${KEY}-${date}.md`, md); fs.writeFileSync(`reports/full/${KEY}-latest.md`, md);
fs.writeFileSync(`reports/full/${KEY}-${date}.json`, json); fs.writeFileSync(`reports/full/${KEY}-latest.json`, json);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
console.log(md);
