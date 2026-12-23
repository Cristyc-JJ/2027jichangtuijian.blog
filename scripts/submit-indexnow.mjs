import fs from 'node:fs';
import path from 'node:path';

const HOST = '2027jichangtuijian.blog';
const KEY = '4afcc25484ba4539a07ffa674c976100';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('dist', 'sitemap.xml');
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function extractUrlsFromSitemap(xml) {
  const matches = [...xml.matchAll(/<loc>\s*(https?:\/\/[^<\s]+)\s*<\/loc>/g)];
  return Array.from(new Set(matches.map((m) => m[1])));
}

async function main() {
  let xml;
  if (fs.existsSync(SITEMAP_PATH)) {
    xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
    console.log(`[indexnow] Loaded sitemap from ${SITEMAP_PATH}`);
  } else {
    const res = await fetch(`https://${HOST}/sitemap.xml`);
    if (!res.ok) {
      throw new Error(`Failed to fetch sitemap.xml: HTTP ${res.status}`);
    }
    xml = await res.text();
    console.log(`[indexnow] Fetched sitemap from https://${HOST}/sitemap.xml`);
  }

  const urlList = extractUrlsFromSitemap(xml);
  if (urlList.length === 0) {
    throw new Error('No URLs found in sitemap.xml');
  }

  // Verify live key file is reachable before submitting
  const keyRes = await fetch(KEY_LOCATION, {
    headers: { 'User-Agent': '2027jichangtuijian-IndexNow/1.0' },
  });
  const keyBody = (await keyRes.text()).trim();
  if (!keyRes.ok || keyBody !== KEY) {
    console.error(`[indexnow] Key file not live yet at ${KEY_LOCATION} (HTTP ${keyRes.status}).`);
    console.error('[indexnow] Wait for deployment to finish, then re-run: npm run indexnow');
    process.exitCode = 1;
    return;
  }
  console.log(`[indexnow] Verified live key file: ${KEY_LOCATION} (HTTP ${keyRes.status})`);

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`[indexnow] Submitting ${urlList.length} URLs to ${ENDPOINT}...`);
  const submitRes = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const text = await submitRes.text();
  console.log(`[indexnow] Response status: HTTP ${submitRes.status} ${submitRes.statusText}`);
  if (text) console.log(`[indexnow] Response body: ${text}`);

  if (submitRes.status === 200 || submitRes.status === 202) {
    console.log('[indexnow] Submission accepted successfully.');
  } else {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('[indexnow] Error:', err?.message || err);
  process.exit(1);
});
