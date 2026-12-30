// Questions dont le texte a changé sous le même id depuis la version publiée : les votes déjà posés y restent attachés.
// Usage : node .claude/skills/verifier-donnees/scripts/check-numeros.mjs [--base origin/main]
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import Papa from 'papaparse';

const args = process.argv.slice(2);
const base = args.includes('--base') ? args[args.indexOf('--base') + 1] : 'origin/main';
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

const parseCsv = (text) => Papa.parse(text, { header: true, skipEmptyLines: true }).data;
const LISTES = ['lois.json', 'enjeux.json'];

// Une proposition d'une question commune ne porte pas de vote : c'est la question qui le porte.
function questions(read, csvFiles) {
  const byId = new Map();
  const communes = new Set(
    JSON.parse(read('data/enjeux.json')).flatMap((e) => e.positions.map((p) => p.propositionId)),
  );
  for (const file of csvFiles) {
    for (const row of parseCsv(read(file))) {
      if (!communes.has(row.id)) byId.set(row.id, row.titre);
    }
  }
  for (const file of LISTES) {
    for (const item of JSON.parse(read(`data/${file}`))) byId.set(item.id, item.question);
  }
  return byId;
}

const oldFiles = git('ls-tree', '--name-only', base, 'data/candidats/')
  .split('\n')
  .filter((f) => f.endsWith('.csv'));
const newFiles = fs
  .readdirSync('data/candidats')
  .filter((f) => f.endsWith('.csv'))
  .map((f) => `data/candidats/${f}`);
const before = questions((f) => git('show', `${base}:${f}`), oldFiles);
const after = questions((f) => fs.readFileSync(f, 'utf8'), newFiles);

const changed = [...after].filter(([id, text]) => before.has(id) && before.get(id) !== text);
for (const [id, text] of changed) {
  console.log(`A LIRE ${id}\n  avant : ${before.get(id)}\n  après : ${text}`);
}
console.log(`\n${changed.length} question(s) modifiée(s) sous le même numéro depuis ${base}.`);
if (changed.length > 0) {
  console.log("Quelqu'un pourrait-il voter autrement sur le nouveau texte ? Oui : nouvel id. Non : garder l'id.");
}
