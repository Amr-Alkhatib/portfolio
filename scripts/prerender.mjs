// Runs after `vite build`: renders the home page to HTML and puts it inside #root in
// dist/index.html, so search engines and visitors without JavaScript get the full text.
// main.jsx removes this copy and React draws the live page in its place.
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = `${root}.prerender`;

await build({
  root, configFile: false, logLevel: 'warn', plugins: [react()],
  build: { ssr: 'src/entry-server.jsx', outDir: out, emptyOutDir: true, target: 'node22' },
});
const { render } = await import(pathToFileURL(`${out}/entry-server.js`).href);
const body = render();

const page = `${root}dist/index.html`;
const html = await readFile(page, 'utf8');
const slot = '<div id="root"></div>';
if (html.split(slot).length !== 2) throw new Error('prerender: expected exactly one empty #root in dist/index.html');
if (!body.includes('Amr Alkhatib') || body.length < 5000) throw new Error(`prerender: output looks wrong (${body.length} chars)`);
await writeFile(page, html.replace(slot, `<div id="root"><div data-prerender>${body}</div></div>`));
await rm(out, { recursive: true, force: true });
console.log(`prerender: ${body.length} characters of HTML in dist/index.html`);
