import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const TEXT_EXTENSIONS = new Set([
  '.json',
  '.toml',
  '.md',
  '.astro',
  '.rs',
  '.css',
  '.html',
  '.js',
  '.mjs',
  '.cjs',
  '.ts',
  '.tsx',
  '.jsx',
  '.txt',
  '.yml',
  '.yaml',
]);

const SKIP_DIRS = new Set(['node_modules', 'dist', 'target', '.git']);

export async function applyPlaceholders(rootDir, replacements) {
  await walk(rootDir, async (file) => {
    if (!TEXT_EXTENSIONS.has(extname(file))) return;
    const original = await readFile(file, 'utf8');
    let updated = original;
    for (const [token, value] of Object.entries(replacements)) {
      updated = updated.split(token).join(value);
    }
    if (updated !== original) {
      await writeFile(file, updated);
    }
  });
}

async function walk(dir, visit) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      await walk(full, visit);
    } else if (entry.isFile()) {
      await visit(full);
    }
  }
}
