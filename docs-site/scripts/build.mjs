#!/usr/bin/env node
// Builds the docs for one target and checks the result before it can be published.
//   node scripts/build.mjs prod      -> build/           https://dicra.nabard.org/docs/
//   node scripts/build.mjs preprod   -> build-preprod/   https://docs.dicra-pre-prod.dev2prod.co/
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const TARGETS = {
  prod: { out: 'build', site: 'https://dicra.nabard.org/docs/', base: '/docs/' },
  preprod: { out: 'build-preprod', site: 'https://docs.dicra-pre-prod.dev2prod.co/', base: '/' },
};
// Addresses of the retired Azure hosting. Nothing served from AWS may point there.
const FORBIDDEN = ['blob.core.windows.net', 'cloudapp.azure.com', 'azurewebsites.net'];

const name = process.argv[2];
const target = TARGETS[name];
if (!target) {
  console.error(`usage: node scripts/build.mjs ${Object.keys(TARGETS).join(' | ')} [--check-only]`);
  process.exit(2);
}
if (!process.argv.includes('--check-only')) {
  const run = spawnSync('npx', ['docusaurus', 'build', '--out-dir', target.out], {
    stdio: 'inherit',
    env: { ...process.env, DOCS_TARGET: name },
  });
  if (run.status !== 0) process.exit(run.status ?? 1);
}

const problems = [];
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(join(dir, e.name)) : /\.(js|css|html|json|xml)$/.test(e.name) ? [join(dir, e.name)] : []);
if (!existsSync(join(target.out, 'index.html'))) {
  problems.push(`${target.out}/index.html not found`);
} else {
  const index = readFileSync(join(target.out, 'index.html'), 'utf8');
  if (!index.includes(`"${target.base}assets/`))
    problems.push(`the home page does not load its files from "${target.base}assets/" (built for the other target?)`);
  const sitemap = existsSync(join(target.out, 'sitemap.xml')) ? readFileSync(join(target.out, 'sitemap.xml'), 'utf8') : '';
  if (!sitemap.includes(`<loc>${target.site}`)) problems.push(`sitemap.xml does not list pages under ${target.site}`);
  for (const [other, t] of Object.entries(TARGETS))
    if (other !== name && sitemap.includes(`<loc>${t.site}`)) problems.push(`sitemap.xml lists pages of "${other}"`);
  for (const file of walk(target.out)) {
    const body = readFileSync(file, 'utf8');
    for (const host of FORBIDDEN) if (body.includes(host)) problems.push(`${file} contains ${host}`);
  }
}
if (problems.length) {
  console.error(`\nBUILD CHECK FAILED for "${name}" (${target.out}):`);
  for (const p of [...new Set(problems)]) console.error(`  - ${p}`);
  console.error('Do not publish this build.\n');
  process.exit(1);
}
console.log(`build check passed for "${name}": ${target.out} is safe to publish`);
