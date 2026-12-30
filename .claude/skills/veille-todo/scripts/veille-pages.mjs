// Veille de la semaine : pages des candidats modifiées depuis la veille précédente, pages illisibles par un robot (à ouvrir à la main) et contrôles des données.
// Usage : node .claude/skills/veille-todo/scripts/veille-pages.mjs [--precedente <issue.md>] [--sortie <veille.md>] [--sans-controles]
// L'état (empreinte du texte de chaque page) est rangé en fin de rapport, dans un commentaire HTML : la veille suivante le relit dans l'issue précédente.
import { Buffer } from 'node:buffer';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const args = process.argv.slice(2);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
// Robot déclaré comme tel : un site qui le refuse part dans « à vérifier à la main », on ne contourne pas.
const UA = 'elire-veille/1.0';
const CONCURRENCY = 8;
const ETAT = /<!-- veille-etat:([A-Za-z0-9+/=]+) -->/;
// Page de défi anti-robot servie avec un code 200.
const DEFI =
  /<title>\s*(Just a moment|Attention Required|Access denied)|cf-chl-|id="challenge-form"|Please enable JavaScript and cookies/i;
const today = new Date().toISOString().slice(0, 10);

const lireJson = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));

function pagesSuivies() {
  const candidats = lireJson('data/candidats.json');
  const partis = lireJson('data/partis.json');
  const pages = new Map();
  const ajouter = (url, nom, extraire) => {
    if (url && !pages.has(url)) pages.set(url, { nom, extraire });
  };
  // Candidats retirés : rien à surveiller, leur fiche est une archive.
  for (const c of candidats.filter((x) => !x.retrait)) {
    ajouter(c.programme?.url, `${c.nom}, programme`);
    const parti = partis.find((p) => p.id === c.partiId);
    ajouter(parti?.siteWeb, `${c.nom}, site du parti ${parti?.nom}`);
  }
  for (const p of lireJson('.claude/skills/veille-todo/pages.json').pages) ajouter(p.url, p.nom, p.extraire);
  return pages;
}

function texte(html) {
  const zone = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html.match(/<article[\s\S]*?<\/article>/i)?.[0] ?? html;
  return zone
    .replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

const empreinte = (contenu) => crypto.createHash('sha256').update(contenu).digest('hex').slice(0, 16);

async function lire(url) {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, 'Accept-Language': 'fr' },
      redirect: 'follow',
      signal: AbortSignal.timeout(30000),
    });
    const brut = Buffer.from(await res.arrayBuffer());
    if (!res.ok || res.status === 202) return { lu: false, raison: `HTTP ${res.status}` };
    const finale = res.url;
    if ((res.headers.get('content-type') ?? '').includes('pdf')) return { lu: true, h: empreinte(brut), finale };
    const html = brut.toString('utf8');
    const t = texte(html);
    if (t.length < 300 || DEFI.test(html)) return { lu: false, raison: 'page vide ou défi anti-robot' };
    return { lu: true, h: empreinte(t), texte: t, finale };
  } catch (e) {
    return { lu: false, raison: String(e.cause?.code ?? e.name ?? e) };
  }
}

function etatPrecedent(fichier) {
  if (!fichier || !fs.existsSync(fichier)) return null;
  const m = fs.readFileSync(fichier, 'utf8').match(ETAT);
  return m ? JSON.parse(Buffer.from(m[1], 'base64').toString('utf8')) : null;
}

// Dernière ligne d'un contrôle (son bilan) et ses lignes ERREUR.
function controle(cmd, argv) {
  let out;
  try {
    out = execFileSync(cmd, argv, {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: 1 << 26,
    });
  } catch (e) {
    out = e.stdout ?? `échec : ${e.message}`;
  }
  const lignes = out.trim().split('\n').filter(Boolean);
  return { bilan: lignes.at(-1) ?? 'aucune sortie', erreurs: lignes.filter((l) => l.startsWith('ERREUR')) };
}

function annoncesPassees() {
  return lireJson('data/candidats.json')
    .filter((c) => c.programme?.annonce?.date && c.programme.annonce.date <= today)
    .map((c) => `${c.nom} (${c.programme.annonce.date})`);
}

const pages = pagesSuivies();
const avant = etatPrecedent(opt('--precedente'));
const urls = [...pages.keys()];
const resultats = new Map();
let suivant = 0;
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (suivant < urls.length) {
      const url = urls[suivant++];
      resultats.set(url, await lire(url));
    }
  }),
);

const etat = { date: today, pages: {} };
const modifiees = [];
const redirigees = [];
const aLaMain = [];
const nouvelles = [];
for (const url of urls) {
  const { nom, extraire } = pages.get(url);
  const r = resultats.get(url);
  const ancien = avant?.pages?.[url];
  const lien = `[${nom}](${url})`;
  if (!r.lu) {
    aLaMain.push(`- [ ] ${lien} : ${r.raison}`);
    // On garde la dernière empreinte connue : le changement se verra quand la page redeviendra lisible.
    if (ancien) etat.pages[url] = ancien;
    continue;
  }
  const x = extraire && r.texte ? r.texte.match(new RegExp(extraire))?.[0] : undefined;
  etat.pages[url] = { h: r.h, ...(x ? { x } : {}) };
  const compteur = x ? ` : « ${x} »${ancien?.x && ancien.x !== x ? ` (avant : « ${ancien.x} »)` : ''}` : '';
  if (new URL(r.finale).pathname.replace(/\/$/, '') !== new URL(url).pathname.replace(/\/$/, '')) {
    redirigees.push(`- [ ] ${lien} redirige vers ${r.finale}`);
  }
  if (!ancien) nouvelles.push(`- ${lien}${compteur}`);
  else if (ancien.h !== r.h) modifiees.push(`- [ ] ${lien}${compteur}`);
}

const section = (titre, lignes, intro) =>
  lignes.length ? [`### ${titre} (${lignes.length})`, ...(intro ? [intro] : []), ...lignes, ''] : [];
const rapport = [
  `## Veille du ${today}`,
  '',
  `${avant ? `Comparée à la veille du ${avant.date}.` : 'Première veille : chaque page est relevée, sans comparaison.'} ${urls.length} pages suivies : ${modifiees.length} modifiées, ${redirigees.length} redirigées, ${aLaMain.length} à vérifier à la main.`,
  '',
  ...section(
    'Pages modifiées',
    modifiees,
    "Le texte de la page a changé : la relire et voir si une donnée de l'app change.",
  ),
  ...section('Pages redirigées', redirigees, 'La source a peut-être déménagé : vérifier les liens de data/.'),
  ...section(
    'À vérifier à la main',
    aLaMain,
    "Pages qu'un robot ne peut pas lire (anti-robot, erreur, délai) : les ouvrir dans le navigateur.",
  ),
  ...section('Nouvelles pages suivies', nouvelles),
];

if (!args.includes('--sans-controles')) {
  const verifier = controle('npm', ['run', '-s', 'a-verifier']);
  const liens = controle('node', ['.claude/skills/verifier-donnees/scripts/check-links.mjs']);
  const votes = controle('node', ['.claude/skills/verifier-donnees/scripts/check-votes.mjs']);
  const annonces = annoncesPassees();
  const erreurs = [...liens.erreurs, ...votes.erreurs];
  rapport.push(
    '### Contrôles des données',
    `- À revoir : ${verifier.bilan}`,
    `- Liens : ${liens.bilan}`,
    `- Votes : ${votes.bilan}`,
    `- Dates de programme annoncées et passées : ${annonces.length ? annonces.join(', ') : 'aucune'}`,
    '',
    ...(erreurs.length
      ? ['<details><summary>Erreurs des contrôles</summary>', '', '```text', ...erreurs, '```', '</details>', '']
      : []),
  );
}

rapport.push(
  'Pour traiter : dans Claude Code, le skill `veille-todo` ou le workflow `verif-donnees`.',
  '',
  `<!-- veille-etat:${Buffer.from(JSON.stringify(etat)).toString('base64')} -->`,
);

const sortie = opt('--sortie');
if (sortie) fs.writeFileSync(sortie, rapport.join('\n') + '\n');
else console.log(rapport.join('\n'));
console.error(
  `${urls.length} pages : ${modifiees.length} modifiées, ${redirigees.length} redirigées, ${aLaMain.length} à vérifier à la main, ${nouvelles.length} nouvelles.`,
);
