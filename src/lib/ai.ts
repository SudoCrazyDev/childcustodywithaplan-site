import { getCollection } from 'astro:content';
import { SITE, OFFICES, AREAS_SERVED } from '../data/site';
import { SERVICES, type Section } from '../data/services';
import { ATTORNEYS } from '../data/attorneys';

/** Strip inline markdown links "[text](/path)" to "text (https://site/path)". */
const plain = (s: string) => s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, h) => `${t} (${h.startsWith('/') ? SITE.url + h : h})`);

export async function publishedPosts() {
  return (await getCollection('blog', ({ data }) => !data.draft)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

function firmBlock() {
  return [
    `> ${SITE.name} is a Maryland family law practice (part of ${SITE.parentBrand.name}) focused on child custody, custody modification, divorce, alimony and property division. Offices in Rockville and Baltimore. Phone ${SITE.phone}.`,
    '',
    `- Offices: ${OFFICES.map((o) => `${o.street}, ${o.city}, ${o.state} ${o.zip}`).join('; ')}`,
    `- Areas served: ${AREAS_SERVED.join(', ')} (Maryland)`,
    `- Hours: ${SITE.hours}`,
    `- Attorneys: ${ATTORNEYS.map((a) => `${a.name} (${a.role})`).join('; ')}`,
    `- Consultations: ${SITE.url}/free-consultation`,
    '',
    'Content on this site is general information about Maryland law, not legal advice.',
  ].join('\n');
}

/** llms.txt — short index for AI crawlers (https://llmstxt.org). */
export async function llmsTxt() {
  const posts = await publishedPosts();
  const lines = [
    `# ${SITE.name}`,
    '',
    firmBlock(),
    '',
    '## Practice areas',
    '',
    ...SERVICES.map((s) => `- [${s.name}](${SITE.url}/${s.slug}): ${s.description}`),
    '',
    '## Firm',
    '',
    `- [Attorneys](${SITE.url}/attorneys): Attorney bios, bar admissions and education`,
    `- [About](${SITE.url}/about): Firm approach and history`,
    `- [Contact](${SITE.url}/contact): Office addresses and phone`,
  ];
  if (posts.length) {
    lines.push('', '## Articles', '', ...posts.map((p) => `- [${p.data.title}](${SITE.url}/blog/${p.id}): ${p.data.description}`));
  }
  lines.push('', '## Optional', '', `- [Full text for LLMs](${SITE.url}/llms-full.txt): All practice pages and articles as plain text`);
  return lines.join('\n') + '\n';
}

function sectionText(s: Section): string {
  switch (s.type) {
    case 'prose':
    case 'callout':
      return `### ${s.heading}\n\n${s.paras.map(plain).join('\n\n')}`;
    case 'cards':
      return `### ${s.heading}\n\n${s.intro ? plain(s.intro) + '\n\n' : ''}${s.items.map((i) => `- **${i.title}:** ${plain(i.text)}${i.bullets ? ' ' + i.bullets.join('; ') : ''}`).join('\n')}`;
    case 'list':
      return `### ${s.heading}\n\n${s.intro ? plain(s.intro) + '\n\n' : ''}${s.items.map((i) => `- ${plain(i)}`).join('\n')}`;
    case 'steps':
      return `### ${s.heading}\n\n${s.items.map((i, n) => `${n + 1}. **${i.title}:** ${plain(i.text)}`).join('\n')}`;
    case 'pair':
      return s.items.map((i) => `### ${i.title}\n\n${i.paras.map(plain).join('\n\n')}`).join('\n\n');
  }
}

/** llms-full.txt — every practice page and article as markdown. */
export async function llmsFullTxt() {
  const posts = await publishedPosts();
  const out = [`# ${SITE.name}`, '', firmBlock(), ''];
  for (const s of SERVICES) {
    out.push(`## ${s.h1}`, '', `URL: ${SITE.url}/${s.slug}`, '', plain(s.lede), '', ...s.sections.map(sectionText).flatMap((t) => [t, '']));
    if (s.faqs.length) out.push('### FAQ', '', ...s.faqs.flatMap((f) => [`**${f.q}**`, '', plain(f.a), '']));
  }
  for (const p of posts) {
    const d = p.data;
    out.push(`## ${d.title}`, '', `URL: ${SITE.url}/blog/${p.id}`, `Updated: ${(d.updatedDate ?? d.pubDate).toISOString().slice(0, 10)}`, '');
    if (d.answer) out.push(`**Short answer:** ${d.answer}`, '');
    if (d.takeaways.length) out.push(...d.takeaways.map((t) => `- ${t}`), '');
    out.push((p.body ?? '').trim(), '');
    if (d.faqs.length) out.push('### FAQ', '', ...d.faqs.flatMap((f) => [`**${f.q}**`, '', f.a, '']));
  }
  return out.join('\n');
}
