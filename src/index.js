import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from './args.js';
import { prompt } from './prompts.js';
import { downloadTemplate } from './download.js';
import { applyPlaceholders } from './replace.js';
import { initGit } from './git.js';

const TEMPLATE_REPO = 'codophonics/astrotauri-template';

export async function run(argv) {
  const args = parseArgs(argv);

  if (args.help) {
    printHelp();
    return;
  }

  let projectName = args.positional[0];
  if (!projectName) {
    projectName = await prompt('Project name', { required: true });
  }

  const slug = toSlug(projectName);
  if (!slug) throw new Error(`"${projectName}" is not a valid project name.`);

  const targetDir = resolve(process.cwd(), slug);
  if (existsSync(targetDir) && readdirSync(targetDir).length > 0) {
    throw new Error(`Directory "${slug}" already exists and is not empty.`);
  }

  const title = args.title ?? (await prompt('Display title', { default: toTitle(slug) }));
  const identifier =
    args.identifier ?? (await prompt('Bundle identifier (reverse-DNS)', { default: `com.${slug}` }));
  const description =
    args.description ?? (await prompt('Description', { default: `${title} desktop app.` }));
  const repo = args.repo ?? (await prompt('Git remote URL (blank to skip)', { default: '' }));

  console.log(`\nDownloading template from ${TEMPLATE_REPO}...`);
  await downloadTemplate(TEMPLATE_REPO, targetDir);

  console.log('Applying project values...');
  await applyPlaceholders(targetDir, {
    __PROJECT_SLUG__: slug,
    __PROJECT_TITLE__: title,
    __PROJECT_IDENTIFIER__: identifier,
    __PROJECT_DESCRIPTION__: description,
    __PROJECT_REPO__: repo,
  });

  console.log('Initialising git repository...');
  await initGit(targetDir, repo || null);

  console.log(`\n✓ Created ${slug} at ${targetDir}\n`);
  console.log('Next steps:');
  console.log(`  cd ${slug}`);
  console.log('  npm install');
  console.log('  npm run tauri:dev');
  if (repo) console.log(`  git push -u origin main`);
  console.log('');
}

function toSlug(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function toTitle(slug) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join(' ');
}

function printHelp() {
  console.log(`
create-astrotauri — scaffold a new Astro + Tauri + Tailwind desktop app

Usage:
  npm create @codophonics/astrotauri <project-name> [options]
  npx @codophonics/create-astrotauri <project-name> [options]

Options:
  --title <title>            Window/page display title
  --identifier <id>          Bundle identifier (e.g. com.example.app)
  --description <text>       Project description
  --repo <url>               Git remote URL (added as origin)
  -h, --help                 Show this help

Any option not provided will be prompted for interactively.
`);
}
