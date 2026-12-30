// Recalcule depuis data/ le tableau des candidats et les chiffres du README et de PRODUCT.md.
// Usage : node .claude/skills/verifier-donnees/scripts/sync-docs.mjs [--fix]   (sans --fix : liste les écarts, code 1 s'il y en a)
import fs from 'node:fs';
import path from 'node:path';
import Papa from 'papaparse';

const ROOT = process.cwd();
const fix = process.argv.includes('--fix');
const json = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8'));

const candidats = json('candidats.json');
const partis = new Map(json('partis.json').map((p) => [p.id, p]));
const enjeux = json('enjeux.json');
const nb = {
  lois: json('lois.json').length,
  sujets: json('sujets.json').length,
  mots: json('mots.json').length,
  themes: json('thematiques.json').length,
};

const csvPath = (id) => path.join(ROOT, 'data', 'candidats', `${id}.csv`);
function propositions(id) {
  if (!fs.existsSync(csvPath(id))) {
    return null;
  }
  const { data } = Papa.parse(fs.readFileSync(csvPath(id), 'utf8'), { header: true, skipEmptyLines: true });
  return data.filter((r) => r.id?.startsWith('prop-')).length;
}

const STATUT = { aucun: 'Aucun', partiel: 'Partiel', complet: 'Complet' };
const dateFr = (iso) => iso.split('-').reverse().join('/');
const lignes = [...candidats]
  .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
  .map((c) => {
    const n = propositions(c.id);
    const nom = n === null ? c.nom : `[${c.nom}](data/candidats/${c.id}.csv)`;
    const parti = c.partiId ? (partis.get(c.partiId)?.sigle ?? partis.get(c.partiId)?.nom ?? c.partiId) : 'Indépendant';
    const annonce = c.programme.annonce ? `, annoncé pour le ${dateFr(c.programme.annonce.date)}` : '';
    // Candidature retirée : gardée au tableau en archive, hors des chiffres.
    const statut = c.retrait
      ? `Candidature retirée le ${dateFr(c.retrait.date)}`
      : `${STATUT[c.programme.statut] ?? c.programme.statut}${annonce}`;
    return { n: n ?? 0, enLice: !c.retrait, ligne: `| ${nom} | ${parti} | ${n ?? 0} | ${statut} |` };
  });
const total = lignes.filter((l) => l.enLice).reduce((s, l) => s + l.n, 0);
const avec8 = lignes.filter((l) => l.enLice && l.n === 8).length;
const positions = enjeux.reduce((s, e) => s + e.positions.length, 0);

// [motif, valeur] : le premier groupe capturé est remplacé par la valeur.
const CHIFFRES = {
  'README.md': [
    [/\[lois\.json\]\(data\/lois\.json\), (\d+) votes/, nb.lois],
    [/\[sujets\.json\]\(data\/sujets\.json\), (\d+) sujets/, nb.sujets],
    [/\[mots\.json\]\(data\/mots\.json\), (\d+) mots/, nb.mots],
    [/les (\d+) thèmes de l'app/, nb.themes],
  ],
  'PRODUCT.md': [
    [/\((\d+) propositions sourcées/, total],
    [/8 par candidat pour (\d+) d'entre eux/, avec8],
    [/d'entre eux, (\d+) candidats/, candidats.filter((c) => !c.retrait).length],
    [/(\d+) questions communes qui réunissent/, enjeux.length],
    [/qui réunissent (\d+) propositions/, positions],
    [/\((\d+) scrutins parlementaires/, nb.lois],
    [/data\/sujets\.json \((\d+) sujets/, nb.sujets],
    [/data\/mots\.json \((\d+) mots/, nb.mots],
  ],
};

let ecarts = 0;
for (const [fichier, motifs] of Object.entries(CHIFFRES)) {
  const p = path.join(ROOT, fichier);
  let texte = fs.readFileSync(p, 'utf8');
  for (const [motif, valeur] of motifs) {
    const m = texte.match(motif);
    if (!m) {
      console.log(`${fichier} : motif introuvable ${motif}, phrase à revoir à la main`);
      ecarts++;
      continue;
    }
    if (m[1] !== String(valeur)) {
      console.log(`${fichier} : ${m[0]} -> ${valeur}`);
      ecarts++;
      texte = texte.replace(m[0], m[0].replace(m[1], String(valeur)));
    }
  }
  if (fichier === 'README.md') {
    const avant = texte.split('\n');
    const debut = avant.findIndex((l) => l.startsWith('| Candidat | Parti | Propositions | Programme 2027 |'));
    if (debut === -1) {
      console.log('README.md : tableau des candidats introuvable');
      ecarts++;
    } else {
      let fin = debut + 2;
      while (avant[fin]?.startsWith('|')) {
        fin++;
      }
      const anciennes = avant.slice(debut + 2, fin);
      const nouvelles = lignes.map((l) => l.ligne);
      for (const l of nouvelles.filter((l) => !anciennes.includes(l))) {
        console.log(`README.md : + ${l}`);
        ecarts++;
      }
      for (const l of anciennes.filter((l) => !nouvelles.includes(l))) {
        console.log(`README.md : - ${l}`);
      }
      avant.splice(debut + 2, fin - debut - 2, ...nouvelles);
      texte = avant.join('\n');
    }
  }
  if (fix) {
    fs.writeFileSync(p, texte);
  }
}

console.log(
  ecarts === 0
    ? 'README.md et PRODUCT.md à jour.'
    : fix
      ? `${ecarts} écart(s) corrigé(s).`
      : `${ecarts} écart(s) : relancer avec --fix.`,
);
process.exitCode = ecarts > 0 && !fix ? 1 : 0;
