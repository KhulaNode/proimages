import { copyFile, mkdir, readFile, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = resolve(root, 'dist');
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const images = Array.from(html.matchAll(/<img\b[^>]*\bsrc="(assets\/[^"]+)"/g), ([, path]) => path);

await rm(output, { recursive: true, force: true });
for (const path of ['index.html', 'site.css', 'contact.js', 'favicon.ico', ...new Set(images)]) {
  const target = resolve(output, path);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(resolve(root, path), target);
}
console.log('Built dist/ with ' + images.length + ' images.');
