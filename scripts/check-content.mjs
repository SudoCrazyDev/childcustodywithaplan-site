#!/usr/bin/env node
/**
 * Compliance and quality gate. Runs before every agent publish and in CI.
 * Exit code 1 blocks the publish.
 *
 *   node scripts/check-content.mjs          # source checks (blog front matter, wording)
 *   node scripts/check-content.mjs --dist   # also checks the built site in dist/
 *
 * Wording rules follow the Maryland Attorneys' Rules of Professional Conduct on
 * advertising (19-307.1 false or misleading statements, 19-307.4 specialization).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BLOG = path.join(ROOT, 'src/content/blog');
const DIST = path.join(ROOT, 'dist');
const errors = [];
const warnings = [];
const err = (f, m) => errors.push(`${path.relative(ROOT, f)}: ${m}`);
const warn = (f, m) => warnings.push(`${path.relative(ROOT, f)}: ${m}`);

// Phrases that create unjustified expectations, unverifiable comparisons or specialist claims.
const BANNED = [
  [/\bguarantee(d|s)?\b/i, 'promises an outcome'],
  [/\b(will|always) win\b/i, 'promises an outcome'],
  [/\bnever lose\b/i, 'promises an outcome'],
  [/\b100\s?% (success|win)/i, 'promises an outcome'],
  [/\b(best|top|leading|#1|number one|premier) (custody |family law |divorce )?(lawyer|attorney|firm)s?\b/i, 'unverifiable comparison'],
  [/\bspeciali[sz](t|ts|e|es|ing|ed) in\b/i, 'specialist claim (MRPC 19-307.4); use "focus on" instead'],
  [/\b(certified|board[- ]certified) specialist\b/i, 'specialist claim (MRPC 19-307.4)'],
  [/\bexperts? in\b/i, 'expertise claim; use "experienced in"'],
  [/\bno risk\b/i, 'misleading'],
  // The firm removed all "Free ..." CTA wording (repo commit 07a5e1f); keep it out.
  [/\bfree (consultation|consult|case evaluation|case review)s?\b/i, 'firm does not advertise free consultations; use "Schedule a Consultation"'],
  [/\byou should (definitely )?(file|sue|move|leave)\b/i, 'individual legal advice'],
];
// A line that disclaims an outcome is allowed to say "guarantee".
const DISCLAIMER = /not legal advice|do(es)? not guarantee|cannot guarantee|can't guarantee|no (lawyer|attorney|one) can guarantee|not a guarantee|not a [^.]*guarantee|do not guarantee/i;

// Sources an article may cite. Keeps agents on primary and authoritative material.
const SOURCE_DOMAINS = [
  'mgaleg.maryland.gov', 'mdcourts.gov', 'courts.state.md.us', 'msa.maryland.gov', 'dhs.maryland.gov',
  'marylandattorneygeneral.gov', 'peoples-law.org', 'law.cornell.edu', 'govinfo.gov', 'uscourts.gov',
  'law.justia.com', 'childsupport.maryland.gov', 'msba.org',
];
const FIRM_PHONE_DIGITS = '2403267712';

function walk(dir, ext) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p, ext) : p.endsWith(ext) ? [p] : [];
  });
}

function checkWording(file, text) {
  text.split('\n').forEach((line, i) => {
    for (const [re, why] of BANNED) {
      const m = line.match(re);
      // Award titles (attorneys.ts honors) are names of third-party awards, not firm claims.
      if (m && !DISCLAIMER.test(line) && !/^\s*honors:/.test(line)) err(file, `line ${i + 1}: "${m[0]}" (${why})`);
    }
    for (const m of line.matchAll(/\(?\b\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b/g)) {
      if (m[0].replace(/\D/g, '') !== FIRM_PHONE_DIGITS) err(file, `line ${i + 1}: phone number ${m[0]} is not the firm's`);
    }
  });
}

// ---------- Blog posts ----------
for (const file of walk(BLOG, '.md')) {
  if (path.basename(file).startsWith('_')) continue;
  const raw = fs.readFileSync(file, 'utf8');
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!fm) { err(file, 'missing front matter'); continue; }
  let d;
  try { d = yaml.load(fm[1]); } catch (e) { err(file, `front matter YAML: ${e.message}`); continue; }
  const body = fm[2];
  const slug = path.basename(file, '.md');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) err(file, 'file name must be lowercase-kebab-case');
  checkWording(file, raw);
  if (d.draft) continue;

  const words = body.split(/\s+/).filter(Boolean).length;
  if (words < 600) err(file, `body has ${words} words; minimum 600`);
  if (words > 2500) warn(file, `body has ${words} words; consider splitting`);
  if (!d.answer) err(file, 'missing `answer` (40–80 word direct answer)');
  else {
    const n = d.answer.split(/\s+/).length;
    if (n < 30 || n > 100) err(file, `answer is ${n} words; keep it 40–80`);
  }
  if (!Array.isArray(d.takeaways) || d.takeaways.length < 3) err(file, 'needs 3–5 `takeaways`');
  if (!Array.isArray(d.faqs) || d.faqs.length < 3) err(file, 'needs at least 3 `faqs`');
  if (!Array.isArray(d.sources) || d.sources.length < 1) err(file, 'needs at least 1 authoritative `sources` entry');
  for (const s of d.sources ?? []) {
    let host = '';
    try { host = new URL(s.url).hostname.replace(/^www\./, ''); } catch { err(file, `bad source URL ${s.url}`); continue; }
    if (!SOURCE_DOMAINS.some((dom) => host === dom || host.endsWith('.' + dom))) err(file, `source ${host} is not on the allowed list`);
  }
  if (d.generatedBy && d.reviewedBy) {
    err(file, '`reviewedBy` names an attorney but `generatedBy` is set. Only a human adds reviewedBy after a real review, and removes generatedBy at the same time.');
  }
  if (!/^## /m.test(body)) err(file, 'use H2 (##) section headings');
  if (/^# /m.test(body)) err(file, 'do not use H1 in the body; the title is the H1');
  const internal = [...body.matchAll(/\]\((\/[^)\s]*)\)/g)];
  if (internal.length < 2) err(file, 'link to at least 2 internal pages (practice pages or posts)');
  const updated = d.updatedDate ?? d.pubDate;
  if (updated && new Date(updated) > new Date(Date.now() + 86400000)) err(file, 'pubDate/updatedDate is in the future');
}

// ---------- Practice-area data ----------
for (const f of walk(path.join(ROOT, 'src/data'), '.ts')) checkWording(f, fs.readFileSync(f, 'utf8'));

// ---------- Built site ----------
if (process.argv.includes('--dist')) {
  if (!fs.existsSync(DIST)) { console.error('dist/ missing: run npm run build first'); process.exit(1); }
  const pages = walk(DIST, '.html');
  const routes = new Set(pages.map((p) => '/' + path.relative(DIST, p).replace(/\\/g, '/').replace(/(index)?\.html$/, '').replace(/\/$/, '')));
  routes.add('/');
  for (const f of ['llms.txt', 'llms-full.txt', 'robots.txt', 'rss.xml', 'sitemap-index.xml']) {
    if (!fs.existsSync(path.join(DIST, f))) err(path.join(DIST, f), 'missing from build');
  }
  for (const file of pages) {
    const html = fs.readFileSync(file, 'utf8');
    const isUtility = /(404|thank-you)\.html$/.test(file);
    if (!/<title>[^<]{10,}<\/title>/.test(html)) err(file, 'missing or short <title>');
    const desc = html.match(/<meta name="description" content="([^"]*)"/);
    if (!desc || desc[1].length < 50) err(file, 'missing or short meta description');
    if (!isUtility && !/<link rel="canonical"/.test(html)) err(file, 'missing canonical');
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) err(file, `has ${h1} <h1> elements; needs exactly 1`);
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try { JSON.parse(m[1]); } catch { err(file, 'invalid JSON-LD'); }
    }
    for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
      const href = m[1].replace(/(.)\/$/, '$1');
      if (/\.[a-z0-9]+$/i.test(href)) {
        if (!fs.existsSync(path.join(DIST, href))) err(file, `broken file link ${href}`);
      } else if (!routes.has(href)) err(file, `broken internal link ${href}`);
    }
  }
}

for (const w of warnings) console.warn(`WARN  ${w}`);
for (const e of errors) console.error(`ERROR ${e}`);
console.log(`\ncheck-content: ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
