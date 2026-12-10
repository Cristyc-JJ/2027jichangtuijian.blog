import fs from 'node:fs';
import path from 'node:path';

const esc = (s) => '"' + String(s ?? '').replace(/"/g, '""') + '"';

// 1. Export keyword-database.csv
const kwData = JSON.parse(fs.readFileSync('src/data/keywords.json', 'utf8'));
const kwHeader = 'keyword,search_intent,keyword_type,target_url,seo_title,h1_suggestion,related_long_tails,internal_links,status';
const kwRows = kwData.map((r) =>
  [
    r.keyword,
    r.searchIntent,
    r.keywordType,
    r.targetUrl,
    r.seoTitle,
    r.h1Suggestion,
    r.relatedLongTails.join(' | '),
    r.internalLinks.join(' | '),
    r.status,
  ]
    .map(esc)
    .join(',')
);
fs.writeFileSync('research/keyword-database.csv', [kwHeader, ...kwRows].join('\n'), 'utf8');
console.log('Exported research/keyword-database.csv:', kwData.length, 'clusters');

// 2. Export full dist SEO Title & Description inventory if dist/ exists
const dist = path.resolve('dist');
if (fs.existsSync(dist)) {
  const walk = (d) =>
    fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
      const p = path.join(d, e.name);
      return e.isDirectory() ? walk(p) : e.name.endsWith('.html') ? [p] : [];
    });
  const htmlFiles = walk(dist).sort();
  const seoHeader = 'url,title,description,h1_count,has_canonical,json_ld_types';
  const seoRows = htmlFiles.map((f) => {
    const rel = '/' + path.relative(dist, f).replace(/\\/g, '/').replace(/index\.html$/, '');
    const html = fs.readFileSync(f, 'utf8');
    const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || '';
    const desc = (html.match(/<meta name="description" content="([^"]+)"/) || [])[1] || '';
    const h1Count = (html.match(/<h1[\s>]/g) || []).length;
    const hasCanon = /<link rel="canonical" href="https:\/\/2027jichangtuijian\.blog\//.test(html);
    const types = [];
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try {
        const obj = JSON.parse(m[1]);
        if (obj['@type']) types.push(obj['@type']);
      } catch {}
    }
    return [rel, title, desc, h1Count, hasCanon, types.join(' | ')].map(esc).join(',');
  });
  fs.writeFileSync('research/seo-titles-audit.csv', [seoHeader, ...seoRows].join('\n'), 'utf8');
  console.log('Exported research/seo-titles-audit.csv:', htmlFiles.length, 'pages');
}
