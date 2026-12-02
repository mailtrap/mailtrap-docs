#!/usr/bin/env node
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'api-docs');
const outDir = join(root, 'api-docs-eu');

const hostRules = [
  [/\b(send|bulk|sandbox)\.api\.mailtrap\.io\b/g, '$1.api.eu.mailtrap.io'],
  [/https:\/\/mailtrap\.io(?!\/(?:wp-content|terms|privacy)\b)/g, 'https://eu.mailtrap.io'],
  [/`mailtrap\.io`/g, '`eu.mailtrap.io`'],
  [/https:\/\/docs\.mailtrap\.io\/developers(?!\/eu\b)/g, 'https://docs.mailtrap.io/developers/eu'],
];

const namesApiHost = /\b(?:send|bulk|sandbox)\.api\.mailtrap\.io\b|\bmailtrap\.io\/api\//;
const dropped = '\u0000dropped\u0000';

const regionHint = `{% hint style="info" %}
These are the docs for accounts in the **EU region**. EU accounts use \`eu.mailtrap.io\`, \`send.api.eu.mailtrap.io\`, \`bulk.api.eu.mailtrap.io\` and \`sandbox.api.eu.mailtrap.io\`. Examples use cURL until the SDKs can target the EU region.
{% endhint %}
`;

function keepRegionAwareTabs(text) {
  return text
    .replace(/{% tabs %}\n([\s\S]*?){% endtabs %}\n/g, (block, body) => {
      const tabs = body.match(/{% tab title="[^"]*" %}[\s\S]*?{% endtab %}\n/g) ?? [];
      const kept = tabs.filter((tab) => namesApiHost.test(tab));
      return kept.length ? `{% tabs %}\n${kept.join('\n')}{% endtabs %}\n` : dropped;
    })
    .replace(/{% step %}\n(?:(?!{% endstep %})[\s\S])*?{% endstep %}\n\n?/g, (step) => (step.includes(dropped) ? '' : step))
    .replaceAll(dropped, '');
}

function toEu(file, text) {
  if (file === 'SUMMARY.md') return text.replace(/^(\s+spec: )([\w-]+)$/gm, '$1$2-eu');
  let eu = keepRegionAwareTabs(text);
  if (file === 'README.md') eu = eu.replace(/^# .+\n/m, (heading) => `${heading}\n${regionHint}`);
  return hostRules.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), eu);
}

function walk(dir, prefix = '') {
  return readdirSync(dir).flatMap((name) => {
    const rel = join(prefix, name);
    return statSync(join(dir, name)).isDirectory() ? walk(join(dir, name), rel) : [rel];
  });
}

rmSync(outDir, { recursive: true, force: true });
cpSync(srcDir, outDir, { recursive: true });

for (const file of walk(srcDir).filter((name) => name.endsWith('.md'))) {
  writeFileSync(join(outDir, file), toEu(file, readFileSync(join(srcDir, file), 'utf8')));
}
