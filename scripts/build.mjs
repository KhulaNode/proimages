import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = resolve(root, 'dist');
const rawSiteUrl = process.env.SITE_URL?.trim();
const siteUrl = rawSiteUrl ? new URL(rawSiteUrl) : null;
if (siteUrl && (!['https:', 'http:'].includes(siteUrl.protocol) || siteUrl.pathname !== '/' || siteUrl.search || siteUrl.hash || siteUrl.username || siteUrl.password)) {
  throw new Error('SITE_URL must be an HTTP(S) origin, e.g. https://your-domain.example');
}
const pages = (await readdir(root)).filter((name) => name.endsWith('.html'));
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const name of [...pages, 'site.css', 'contact.js', 'site.js', 'studio-thumbnails.js', 'favicon.ico']) {
  await copyFile(resolve(root, name), resolve(output, name));
}
const assets = new Set();
for (const page of pages) {
  const html = await readFile(resolve(root, page), 'utf8');
  for (const [, asset] of html.matchAll(/content="\/(assets\/[^"]+)"/g)) assets.add(asset);
  if (siteUrl) {
    const rewritten = html
      .replace(/(property="og:url" content=")(\/[^"]*)"/g, (match, prefix, path) => `${prefix}${siteUrl.origin}${path}"`)
      .replace(/(content=")(\/assets\/[^"]+)"/g, (match, prefix, path) => `${prefix}${siteUrl.origin}${path}"`);
    await writeFile(resolve(output, page), rewritten);
  }
  for (const [, asset] of html.matchAll(/(?:src|poster)="(assets\/[^"]+)"/g)) assets.add(asset);
}
for (const asset of assets) {
  const target = resolve(output, asset);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(resolve(root, asset), target);
}
console.log('Built dist/ with ' + pages.length + ' pages.');
