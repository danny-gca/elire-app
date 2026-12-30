export const meta = {
  name: 'verif-donnees',
  description:
    "Vérification totale des données d'élire (candidats, propositions, lois) : recherches, contre-vérification, correctifs dans data/ sans commit, récap",
  whenToUse:
    "À lancer à la main pour une revue complète, après une veille chargée ou avant une publication. args : { portee: 'tout' | 'candidats' | 'propositions' | 'lois', tout: false } ; tout: true relit chaque élément, sinon seulement ceux signalés.",
  phases: [
    { title: 'Inventaire', detail: 'contrôles mécaniques et liste de ce qui est à relire' },
    { title: 'Recherche', detail: 'un agent par lot, lecture des sources, rien n’est écrit' },
    { title: 'Contre-vérification', detail: 'chaque correction relue par un autre agent dans sa source' },
    { title: 'Correctifs', detail: 'un seul agent écrit dans data/, build, validation' },
    { title: 'Contrôles', detail: 'typecheck, lint, tests, todo.md' },
  ],
};

const PORTEE = (args && args.portee) || 'tout';
const TOUT = Boolean(args && args.tout);
const avec = (p) => PORTEE === 'tout' || PORTEE === p;
const lots = (liste, taille) => {
  const out = [];
  for (let i = 0; i < liste.length; i += taille) out.push(liste.slice(i, i + taille));
  return out;
};

const CORRECTION = {
  type: 'object',
  properties: {
    fichier: {
      type: 'string',
      description: 'ex. data/candidats.json, data/candidats/eric-zemmour.csv, data/lois.json',
    },
    element: { type: 'string', description: 'id du candidat, de la proposition ou de la loi' },
    champ: { type: 'string', description: 'ex. programme.url, description, statut, votes.marine-le-pen.position' },
    actuel: { type: 'string' },
    propose: { type: 'string' },
    source_url: { type: 'string' },
    citation: { type: 'string', description: 'phrase exacte lue dans la source, qui prouve la nouvelle valeur' },
    raison: { type: 'string' },
  },
  required: ['fichier', 'element', 'champ', 'actuel', 'propose', 'source_url', 'citation', 'raison'],
};
const DECISION = {
  type: 'object',
  properties: {
    type: {
      type: 'string',
      enum: [
        'retrait_candidat',
        'nouveau_candidat',
        'proposition_a_remplacer',
        'nouvelle_proposition',
        'question_commune',
        'scrutin',
        'autre',
      ],
    },
    element: { type: 'string' },
    resume: { type: 'string', description: 'une phrase : le fait, sa date, ce qu’il faudrait décider' },
    source_url: { type: 'string' },
    citation: { type: 'string' },
  },
  required: ['type', 'element', 'resume', 'source_url', 'citation'],
};
const NON_LU = {
  type: 'object',
  properties: { url: { type: 'string' }, raison: { type: 'string' }, pour: { type: 'string' } },
  required: ['url', 'raison', 'pour'],
};
const RAPPORT = {
  type: 'object',
  properties: {
    corrections: { type: 'array', items: CORRECTION },
    decisions: { type: 'array', items: DECISION },
    non_lus: { type: 'array', items: NON_LU },
    rien_de_neuf: { type: 'array', items: { type: 'string' } },
  },
  required: ['corrections', 'decisions', 'non_lus', 'rien_de_neuf'],
};
const VERDICTS = {
  type: 'object',
  properties: {
    verdicts: {
      type: 'array',
      items: {
        type: 'object',
        properties: { index: { type: 'number' }, confirme: { type: 'boolean' }, raison: { type: 'string' } },
        required: ['index', 'confirme', 'raison'],
      },
    },
  },
  required: ['verdicts'],
};
const INVENTAIRE = {
  type: 'object',
  properties: {
    aujourdhui: { type: 'string' },
    candidats: {
      type: 'array',
      items: {
        type: 'object',
        properties: { id: { type: 'string' }, nom: { type: 'string' } },
        required: ['id', 'nom'],
      },
    },
    propositions_signalees: {
      type: 'array',
      items: {
        type: 'object',
        properties: { candidat: { type: 'string' }, id: { type: 'string' }, motif: { type: 'string' } },
        required: ['candidat', 'id', 'motif'],
      },
    },
    lois: { type: 'array', items: { type: 'string' } },
    lois_signalees: {
      type: 'array',
      items: {
        type: 'object',
        properties: { id: { type: 'string' }, motif: { type: 'string' } },
        required: ['id', 'motif'],
      },
    },
    bilans: { type: 'array', items: { type: 'string' }, description: 'dernière ligne de chaque contrôle' },
  },
  required: ['aujourdhui', 'candidats', 'propositions_signalees', 'lois', 'lois_signalees', 'bilans'],
};
const APPLIQUE = {
  type: 'object',
  properties: {
    appliquees: { type: 'array', items: { type: 'string' }, description: 'element.champ' },
    echecs: { type: 'array', items: { type: 'string' }, description: 'element.champ : raison' },
    build: { type: 'string' },
  },
  required: ['appliquees', 'echecs', 'build'],
};
const FIN = {
  type: 'object',
  properties: { controles: { type: 'array', items: { type: 'string' } }, todo: { type: 'string' } },
  required: ['controles', 'todo'],
};

const regles = (
  date,
) => `Règles (CONTRIBUTING.md et les skills verifier-donnees et collecter-donnees du dépôt font foi) :
- Rien ne change sans une citation exacte lue dans la source : document ou site du candidat ou du parti, discours, ou presse qui le cite entre guillemets. Un agrégateur (comparateur de programmes, Wikipédia, site de fans, dépôt tiers) peut signaler une piste, jamais la confirmer.
- Lire la page entière (WebFetch, curl pour un PDF puis pdftotext). Page refusée (403, anti-robot, 429) : Claude in Chrome, outils chargés en un seul ToolSearch, dans ton propre onglet (tabs_create_mcp) fermé à la fin. Ne jamais contourner un anti-robot (pas de faux user-agent, pas de script injecté). Toujours illisible : la mettre dans non_lus.
- Pas de supposition : un fait non lu dans une source n'entraîne aucune correction.
- Un choix éditorial (ajouter, retirer ou remplacer un candidat, une proposition, une question commune, un scrutin) va dans decisions, jamais dans corrections.
- Tu ne modifies aucun fichier : tu rapportes.
- Aujourd'hui : ${date}.`;

// --- Inventaire ---
phase('Inventaire');
const inv = await agent(
  `Dans le dépôt elire (répertoire courant), lance et lis ces contrôles, sans rien modifier :
- date +%F ;
- npm run a-verifier, puis lis docs/a-verifier.md ;
- node .claude/skills/verifier-donnees/scripts/check-sources.mjs --lois ;
- node .claude/skills/verifier-donnees/scripts/check-votes.mjs ;
- node .claude/skills/verifier-donnees/scripts/check-links.mjs.
Rends : la date ; la liste des candidats en lice de data/candidats.json (id, nom), sans ceux qui ont un champ retrait (archive figée, jamais relue) ; les propositions signalées (ERREUR ou A LIRE de check-sources, à revoir dans a-verifier, lien mort de check-links) avec leur candidat et le motif ; les ids de toutes les lois de data/lois.json ; les lois signalées (ERREUR ou A LIRE de check-votes ou check-sources, statut en_cours, à revoir dans a-verifier, lien mort) ; la dernière ligne (bilan) de chaque contrôle.`,
  { label: 'inventaire', schema: INVENTAIRE, effort: 'low', agentType: 'general-purpose' },
);
if (!inv) throw new Error('Inventaire impossible : rien n’a été vérifié.');
const R = regles(inv.aujourdhui);
const noms = inv.candidats.map((c) => `${c.nom} (${c.id})`).join(', ');
log(
  `${inv.candidats.length} candidats, ${inv.propositions_signalees.length} propositions et ${inv.lois_signalees.length} lois signalées.`,
);

// --- Lots de recherche ---
const travaux = [];
if (avec('candidats')) {
  travaux.push({
    portee: 'candidats',
    label: 'nouveaux et retraits',
    prompt: `Candidats présents dans l'app élire : ${noms}.
Cherche (WebSearch en mode extended, plusieurs recherches dans le même message) les candidatures à la présidentielle 2027 annoncées et absentes de cette liste, et les retraits ou ralliements de candidats de la liste (data/candidats.json garde les retirés avec un champ retrait : ne pas les reproposer). Partir des listes de presse datées (franceinfo, LCP, Toute l'Europe), puis confirmer chaque fait par l'annonce elle-même (phrase exacte, date, source).
Rends seulement des decisions (nouveau_candidat ou retrait_candidat) et des non_lus ; corrections et rien_de_neuf vides.
${R}`,
  });
  for (const lot of lots(inv.candidats, 7)) {
    travaux.push({
      portee: 'candidats',
      label: `fiches ${lot[0].id}…`,
      prompt: `Vérifie la fiche de ces candidats dans data/candidats.json et data/partis.json : ${lot.map((c) => c.id).join(', ')}.
Pour chacun, lis sa fiche et son parti, puis cherche sur le web (WebSearch en mode extended) :
1. Candidature : date et source exactes, investiture par son parti (annoncee devient investie), retrait ou ralliement (decision).
2. Programme : nouveau programme 2027 ou livret publié, page déplacée ou redirigée, date de publication, date de sortie annoncée (programme.annonce), statut aucun, partiel ou complet selon CONTRIBUTING. Un nouveau programme qui rend des propositions à revoir : decision proposition_a_remplacer.
3. Biographie et parti : fait devenu faux, parti renommé, site du parti mort ou déplacé.
Rends corrections (champ factuel de la fiche ou du parti, avec la citation qui le prouve), decisions, non_lus, rien_de_neuf (ids sans changement).
${R}`,
    });
  }
}
if (avec('propositions')) {
  const parCandidat = new Map();
  for (const p of inv.propositions_signalees) {
    if (!parCandidat.has(p.candidat)) parCandidat.set(p.candidat, []);
    parCandidat.get(p.candidat).push(`${p.id} (${p.motif})`);
  }
  const cibles = TOUT ? inv.candidats.map((c) => c.id) : [...parCandidat.keys()];
  if (!TOUT)
    log(
      `Propositions : ${inv.candidats.length - cibles.length} candidats sans signalement non relus (args.tout pour tout relire).`,
    );
  for (const lot of lots(cibles, 3)) {
    const signalees = lot.flatMap((id) => parCandidat.get(id) || []);
    travaux.push({
      portee: 'propositions',
      label: `propositions ${lot[0]}…`,
      prompt: `Relis les propositions de ces candidats dans data/candidats/<id>.csv : ${lot.join(', ')}.
${TOUT ? 'Relis toutes leurs propositions.' : `Relis ces propositions signalées : ${signalees.join(' ; ')}.`}
Suis .claude/skills/verifier-donnees/SKILL.md, étape 2 « Lecture, élément par élément » : la source est le document qui contient la mesure ; description = citation exacte, coupures [...] ; titre fidèle et neutre ; date ; type_source ; contexte tiré de la source ; anonymat (ni nom, ni parti, ni slogan dans titre, description et contexte).
Source morte ou redirigée : chercher un remplaçant dans l'ordre du skill (même page déplacée, page officielle équivalente, copie web.archive.org) et ne le proposer qu'après l'avoir lu.
Regarde aussi si le candidat a publié un programme 2027 plus récent que ses sources : une mesure à remplacer est une decision.
Rends corrections (champ du CSV : titre, description, source_url, date_declaration, type_source, contexte), decisions, non_lus, rien_de_neuf.
${R}`,
    });
  }
}
if (avec('lois')) {
  const motifs = new Map(inv.lois_signalees.map((l) => [l.id, l.motif]));
  const cibles = TOUT ? inv.lois : [...motifs.keys()];
  if (!TOUT)
    log(`Lois : ${inv.lois.length - cibles.length} scrutins sans signalement non relus (args.tout pour tout relire).`);
  for (const lot of lots(cibles, 8)) {
    travaux.push({
      portee: 'lois',
      label: `lois ${lot[0]}…`,
      prompt: `Relis ces scrutins de data/lois.json : ${lot.map((id) => (motifs.has(id) ? `${id} (${motifs.get(id)})` : id)).join(' ; ')}.
Suis .claude/skills/verifier-donnees/SKILL.md (scrutins et votes) et la règle 11 de CONTRIBUTING (vote individuel ou de groupe). Pour chaque loi : statut (en_cours devenu adoptee ou rejetee ?), date, page officielle du scrutin, vote de chaque candidat recalculé depuis la page (check-votes.mjs pour l'Assemblée, Sénat et Parlement européen à la main), vote de groupe à revoir si un candidat est entré ou sorti de l'app. Candidats de l'app : ${noms}.
Rends corrections (champ de lois.json, ex. statut, dateVote, votes.<candidat>.position), decisions (scrutin à ajouter ou à retirer), non_lus, rien_de_neuf.
${R}`,
    });
  }
}
log(`${travaux.length} lots de recherche.`);

// --- Recherche puis contre-vérification, lot par lot ---
const rapports = await pipeline(
  travaux,
  (t) => agent(t.prompt, { label: t.label, phase: 'Recherche', schema: RAPPORT, agentType: 'general-purpose' }),
  async (rapport, t) => {
    if (!rapport)
      return {
        t,
        rapport: {
          corrections: [],
          decisions: [],
          non_lus: [{ url: '-', raison: 'agent en échec', pour: t.label }],
          rien_de_neuf: [],
        },
        verdicts: [],
      };
    if (!rapport.corrections.length) return { t, rapport, verdicts: [] };
    const v = await agent(
      `Contre-vérifie ces corrections proposées par un autre agent pour les données d'élire. Pour chacune, ouvre toi-même la source et ne confirme que si : la citation y figure mot pour mot (aux apostrophes et espaces près), elle prouve bien la nouvelle valeur, et la nouvelle valeur respecte CONTRIBUTING.md (source précise, neutralité, anonymat). Lis aussi la valeur actuelle dans le fichier du dépôt. Dans le doute : confirme = false.
Corrections (index à partir de 0) :
${JSON.stringify(rapport.corrections, null, 1)}
${R}`,
      {
        label: `contre-vérif ${t.label}`,
        phase: 'Contre-vérification',
        schema: VERDICTS,
        agentType: 'general-purpose',
      },
    );
    return { t, rapport, verdicts: v ? v.verdicts : [] };
  },
);

const confirmees = [];
const refusees = [];
for (const r of rapports.filter(Boolean)) {
  r.rapport.corrections.forEach((c, i) => {
    const v = r.verdicts.find((x) => x.index === i);
    if (v && v.confirme) confirmees.push({ ...c, portee: r.t.portee });
    else refusees.push({ ...c, portee: r.t.portee, refus: v ? v.raison : 'non contre-vérifiée' });
  });
}
const decisions = rapports
  .filter(Boolean)
  .flatMap((r) => r.rapport.decisions.map((d) => ({ ...d, portee: r.t.portee })));
const nonLus = rapports.filter(Boolean).flatMap((r) => r.rapport.non_lus);
log(
  `${confirmees.length} corrections confirmées, ${refusees.length} refusées, ${decisions.length} décisions pour Danny.`,
);

// --- Correctifs : un seul agent écrit dans data/ ---
let applique = { appliquees: [], echecs: [], build: 'aucune correction à appliquer' };
if (confirmees.length) {
  phase('Correctifs');
  applique = (await agent(
    `Applique ces corrections contre-vérifiées dans data/ du dépôt élire, une par une :
${JSON.stringify(confirmees, null, 1)}
- Relis la valeur actuelle avant d'écrire : si elle a déjà changé, ne touche à rien et note un échec.
- Garde le format de chaque fichier : JSON réécrit par JSON.stringify(données, null, 2) + "\\n", sauf data/enjeux.json et data/questions-distinctes.json (format compact : édition de texte ciblée) ; CSV réécrit avec un vrai écrivain CSV (guillemets dès qu'un champ contient une virgule, un guillemet ou un retour à la ligne), jamais par remplacement de texte brut.
- N'écris jamais les champs de validation à la main.
- Puis : npm run build:data:strict (si une correction casse le build, annule-la et note-la en échec) ; npm run valider -- <ids corrigés> --par claude --note "corrigée : <source>, <ce qui a changé>" (une commande par groupe de même note, apostrophes conservées) ; node .claude/skills/verifier-donnees/scripts/sync-docs.mjs --fix.
- Ne stage rien, ne commit rien, ne crée pas de branche.
Rends appliquees (element.champ), echecs (element.champ : raison) et la dernière ligne du build.`,
    { label: 'correctifs', schema: APPLIQUE, agentType: 'general-purpose' },
  )) || { appliquees: [], echecs: ['agent des correctifs en échec : rien n’est garanti appliqué'], build: 'inconnu' };
}

// --- Contrôles finaux et todo ---
phase('Contrôles');
const fin = await agent(
  `Dans le dépôt élire, sans rien stager ni commiter :
1. Lance npm run build:data:strict, npm run typecheck, npm run lint, npm test, et rends la dernière ligne de chacun (ne corrige pas le code applicatif).
2. Ajoute à todo.md, section « Candidats : à décider » (crée-la en tête si elle manque), une ligne par décision ci-dessous qui n'y figure pas déjà, au style du fichier (phrase courte, fait daté, source en lien). Rends le nombre de lignes ajoutées.
Décisions :
${JSON.stringify(decisions, null, 1)}`,
  { label: 'contrôles et todo', schema: FIN, effort: 'low', agentType: 'general-purpose' },
);

// --- Récap ---
const ligne = (c) => `- ${c.element} · ${c.champ} : « ${c.actuel} » -> « ${c.propose} » ([source](${c.source_url}))`;
const recap = [
  `# Vérification des données (${PORTEE}${TOUT ? ', tout relu' : ', éléments signalés'}) du ${inv.aujourdhui}`,
  '',
  '## Contrôles mécaniques avant',
  ...inv.bilans.map((b) => `- ${b}`),
  '',
  `## Correctifs confirmés (${confirmees.length}, dont ${applique.appliquees.length} appliqués)`,
  ...confirmees.map(
    (c) =>
      `${ligne(c)}${applique.appliquees.includes(`${c.element}.${c.champ}`) ? '' : ' (non rapporté comme appliqué)'}`,
  ),
  ...(applique.echecs.length
    ? ['', `## Correctifs en échec (${applique.echecs.length})`, ...applique.echecs.map((e) => `- ${e}`)]
    : []),
  '',
  `## Corrections refusées à la contre-vérification (${refusees.length})`,
  ...refusees.map((c) => `${ligne(c)} : ${c.refus}`),
  '',
  `## À décider par Danny (${decisions.length})`,
  ...decisions.map((d) => `- [${d.type}] ${d.element} : ${d.resume} ([source](${d.source_url}))`),
  '',
  `## À vérifier à la main (${nonLus.length})`,
  ...nonLus.map((n) => `- [ ] ${n.url} (${n.pour}) : ${n.raison}`),
  '',
  '## Contrôles après',
  `- Build des correctifs : ${applique.build}`,
  ...(fin ? fin.controles.map((c) => `- ${c}`) : ['- contrôles finaux en échec']),
  ...(fin ? [`- todo.md : ${fin.todo}`] : []),
  '',
  'Rien n’est stagé ni commité.',
];
return recap.join('\n');
