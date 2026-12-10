// Copies the latin-subset variable woff2 files from @fontsource-variable packages
// into public/fonts so they are self-hosted with stable, unhashed URLs
// (needed for <link rel="preload"> and long-term caching via .htaccess).
// Run with: npm run fonts:copy
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = resolve(root, 'public/fonts');
mkdirSync(out, { recursive: true });

const files = [
  // Archivo: wdth + wght axes (wdth 62-125, wght 100-900).
  ['@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2', 'archivo-latin-wdth-normal.woff2'],
  ['@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2', 'inter-tight-latin-wght-normal.woff2'],
  ['@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2', 'geist-mono-latin-wght-normal.woff2'],
];

for (const [src, dest] of files) {
  copyFileSync(resolve(root, 'node_modules', src), resolve(out, dest));
  console.log(`copied ${dest}`);
}
