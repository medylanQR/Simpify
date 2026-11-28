import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const ssrOutDir = resolve(rootDir, '.ssr-dist');
const distHtmlPath = resolve(rootDir, 'dist', 'index.html');

try {
  await build({
    root: rootDir,
    logLevel: 'silent',
    build: {
      ssr: resolve(rootDir, 'src', 'entry-server.jsx'),
      outDir: ssrOutDir,
      emptyOutDir: true,
    },
  });

  const entryUrl = pathToFileURL(resolve(ssrOutDir, 'entry-server.js')).href;
  const { render } = await import(entryUrl);
  const appHtml = render();

  const template = readFileSync(distHtmlPath, 'utf-8');
  if (!template.includes('<!--app-html-->')) {
    throw new Error('Marker <!--app-html--> not found in dist/index.html');
  }

  const prerenderedHtml = template.replace('<!--app-html-->', appHtml);
  writeFileSync(distHtmlPath, prerenderedHtml, 'utf-8');
  console.log('Pre-rendered dist/index.html with initial semantic HTML.');
} finally {
  rmSync(ssrOutDir, { recursive: true, force: true });
}
