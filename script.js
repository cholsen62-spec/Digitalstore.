"use strict";

const MARCHAND_TCO = {
  nomEntreprise: "TCO Digital Hub / TCO Studio",
  editeur: "TCHIBINDA CHRISLAIN OLSEN",
  signature: "T.C.O",
  paypalMerchantId: "#CBWCJUQ5KN9TU",
  paypalEmail: "tchibinda.christ@gmail.com",
  contactEmail: "cholsen62@gmail.com",
  telephone: "+250796144304",
  adresse: "Gisozi after school belge (Kigali), Rwanda",
  releveBancaire: "TCODIGITALH",
  instagram: "https://www.instagram.com/kryslainritch/"
};

const ITEMS = [
  {
    n: "N°01",
    price: 9,
    slug: "cover-01-projet-petit-budget.svg",
    ebookSlug: "ebook-01-projet-petit-budget.html",
    cat: "business",
    hue: 190,
    line1: "Lancer un projet",
    line2: "avec un petit budget",
    sub: "Idée → Test → Offre → Client",
    titleFr: "Lancer un projet avec un petit budget",
    descFr: "Idée → Test → Offre → Client",
    detailFr: "Valider une idée sans s'endetter, tester auprès des premiers clients, structurer une offre claire et signer ses premières ventes.",
    chaptersFr: [
      { h: "1. Valider une idée à coût minimal", pts: ["Partir d'un problème concret déjà payé ou recherché.", "Lister les ressources gratuites ou déjà disponibles avant d'acheter un outil.", "Fixer un budget test strict."] },
      { h: "2. Construire un prototype / offre MVP", pts: ["Définir un résultat précis en 7 à 14 jours.", "Rédiger une promesse simple en une phrase.", "Préparer un exemple concret ou une démo rapide."] },
      { h: "3. Trouver et convertir les premiers clients", pts: ["Contacter 20 prospects ciblés avec un message direct.", "Recueillir les retours et ajuster l'offre sans tout refaire.", "Réinvestir les premiers revenus dans la croissance."] }
    ],
    titleEn: "Launch a project on a small budget",
    descEn: "Idea → Test → Offer → Client",
    detailEn: "Validate an idea without heavy debt, test with early users, structure a clear offer, and close initial sales.",
    chaptersEn: [
      { h: "1. Validate an idea on a tight budget", pts: ["Start from a concrete problem people actively solve.", "Use free or existing tools before paying for new software.", "Set a strict test budget."] },
      { h: "2. Build a lean MVP offer", pts: ["Define a clear outcome deliverable in 7 to 14 days.", "Write a sharp one-sentence value promise.", "Prepare a live sample or walkthrough."] },
      { h: "3. Land and serve early buyers", pts: ["Reach out directly to 20 targeted prospects.", "Refine the offer based on real feedback.", "Reinvest early revenue into distribution."] }
    ]
  },
  {
    n: "N°02",
    price: 12,
    slug: "cover-02-reseaux-administration.svg",
    ebookSlug: "ebook-02-reseaux-administration.html",
    cat: "tech",
    hue: 200,
    line1: "Informatique, réseaux",
    line2: "& admin pratique",
    sub: "Architecture · VLAN · Diagnostic · Sauvegarde",
    titleFr: "Informatique, réseaux & admin pratique",
    descFr: "Architecture · VLAN · Diagnostic · Sauvegarde",
    detailFr: "Bases solides sur la commutation, les VLAN, le routage inter-VLAN, le diagnostic réseau et la stratégie de sauvegarde.",
    chaptersFr: [
      { h: "1. Segmentation par VLAN et routage", pts: ["Isoler les flux (administration, invités, serveurs, postes).", "Vérifier l'adressage IP, les masques et la passerelle par défaut.", "Tester la connectivité étape par étape."] },
      { h: "2. Méthode de diagnostic réseau", pts: ["Vérifier la couche physique et le lien avant la configuration.", "Isoler si la panne est locale, passerelle, DNS ou amont.", "Documenter chaque changement effectué."] },
      { h: "3. Sauvegarde et continuité", pts: ["Appliquer la règle 3-2-1 sur les données critiques.", "Tester régulièrement la restauration d'une sauvegarde.", "Maintenir un journal d'incidents clair."] }
    ],
    titleEn: "IT, networks & practical admin",
    descEn: "Architecture · VLAN · Diagnostics · Backup",
    detailEn: "Practical foundations in switching, VLANs, inter-VLAN routing, network troubleshooting, and backup routines.",
    chaptersEn: [
      { h: "1. VLAN segmentation & routing", pts: ["Separate traffic into admin, guest, server, and workstation segments.", "Check IP addressing, subnet masks, and default gateways.", "Test connectivity methodically."] },
      { h: "2. Network troubleshooting workflow", pts: ["Verify physical link and interface status first.", "Pinpoint whether issues sit on local LAN, gateway, DNS, or WAN.", "Log every configuration change."] },
      { h: "3. Backups & recovery", pts: ["Follow the 3-2-1 backup rule for critical files.", "Test restores periodically rather than assuming backups work.", "Keep an incident runbook."] }
    ]
  },
  {
    n: "N°03",
    price: 9,
    slug: "cover-03-discipline-focus.svg",
    ebookSlug: "ebook-03-discipline-focus.html",
    cat: "business",
    hue: 160,
    line1: "Discipline, focus",
    line2: "& organisation personnelle",
    sub: "Sortir de la procrastination, pour de vrai",
    titleFr: "Discipline, focus & organisation personnelle",
    descFr: "Sortir de la procrastination, pour de vrai",
    detailFr: "Méthodes concrètes pour prioriser, tenir un rythme quotidien réaliste et transformer ses projets en habitudes exécutées.",
    chaptersFr: [
      { h: "1. Diagnostiquer la vraie cause du blocage", pts: ["Distinguer fatigue réelle, peur de mal faire et tâche trop floue.", "Découper une tâche bloquante en action de 15 minutes.", "Éliminer les notifications pendant les blocs de travail."] },
      { h: "2. Prioriser sans s'éparpiller", pts: ["Choisir 1 à 2 priorités majeures par jour maximum.", "Regrouper les tâches répétitives à heure fixe.", "Accepter de reporter ce qui n'est pas urgent."] },
      { h: "3. Tenir la cadence sur la durée", pts: ["Construire un rituel de démarrage simple.", "Faire une revue hebdomadaire de 15 minutes.", "Reprendre immédiatement après une journée creuse."] }
    ],
    titleEn: "Discipline, focus & personal organization",
    descEn: "Breaking free from procrastination, for real",
    detailEn: "Actionable routines to prioritize high-impact work, keep a steady pace, and execute consistently.",
    chaptersEn: [
      { h: "1. Identify the root of stalling", pts: ["Separate true fatigue from perfectionism or vague tasks.", "Shrink a stalled task into a 15-minute first step.", "Silence distractions during deep work blocks."] },
      { h: "2. Prioritize with restraint", pts: ["Pick 1 to 2 core priorities per day.", "Batch routine admin at set times.", "Deliberately defer low-leverage tasks."] },
      { h: "3. Sustain long-term momentum", pts: ["Use a repeatable starting ritual.", "Run a 15-minute weekly review.", "Restart right away after an off day."] }
    ]
  },
  {
    n: "N°04",
    price: 10,
    slug: "cover-04-argent-budget-mindset.svg",
    ebookSlug: "ebook-04-argent-budget-mindset.html",
    cat: "business",
    hue: 45,
    line1: "Gestion de l'argent,",
    line2: "budget & mentalité",
    sub: "Séparer, mesurer, durer",
    titleFr: "Gestion de l'argent, budget & mentalité",
    descFr: "Séparer, mesurer, durer",
    detailFr: "Séparer finances perso et activité, suivre ses flux, éviter les dépenses impulsives et bâtir une trésorerie durable.",
    chaptersFr: [
      { h: "1. Séparer les comptes et les rôles", pts: ["Distinguer clairement les dépenses personnelles et celles du projet.", "Éviter de confondre chiffre d'affaires et argent disponible.", "Fixer une règle claire avant tout retrait."] },
      { h: "2. Suivre les entrées et sorties", pts: ["Noter chaque encaissement et chaque dépense dès qu'elle arrive.", "Identifier les charges fixes récurrentes.", "Surveiller la marge nette plutôt que le volume seul."] },
      { h: "3. Construire une réserve de sécurité", pts: ["Constituer un matelas de trésorerie progressif.", "Appliquer un délai de réflexion avant les achats non essentiels.", "Décider avec des chiffres, pas sous l'émotion."] }
    ],
    titleEn: "Money management, budget & mindset",
    descEn: "Separate, measure, last",
    detailEn: "Separate personal and project finances, track cash flow, curb impulse spending, and build lasting reserves.",
    chaptersEn: [
      { h: "1. Separate money buckets", pts: ["Keep personal living expenses apart from project funds.", "Never treat gross revenue as spendable cash.", "Set clear rules before taking payouts."] },
      { h: "2. Track inflows and outflows", pts: ["Record every transaction consistently.", "Audit recurring subscriptions and fixed costs.", "Watch net margin, not just top-line numbers."] },
      { h: "3. Build a safety buffer", pts: ["Grow a dedicated cash reserve step by step.", "Use a cooling-off rule for non-essential purchases.", "Make decisions from numbers, not impulse."] }
    ]
  },
  {
    n: "N°05",
    price: 12,
    slug: "cover-05-creation-identite-storytelling.svg",
    ebookSlug: "ebook-05-creation-identite-storytelling.html",
    cat: "brand",
    hue: 270,
    line1: "Création digitale, identité",
    line2: "& storytelling",
    sub: "Un univers qui te ressemble",
    titleFr: "Création digitale, identité & storytelling",
    descFr: "Un univers qui te ressemble",
    detailFr: "Construire une identité visuelle cohérente, un univers narratif fort et une signature reconnaissable sur tous les supports.",
    chaptersFr: [
      { h: "1. Poser les fondations visuelles", pts: ["Choisir une palette limitée et constante (fond, texte, accents).", "Harmoniser typographies, logos et formats de visuels.", "Vérifier la lisibilité sur mobile et grand écran."] },
      { h: "2. Structurer un storytelling authentique", pts: ["Clarifier le point de départ, le défi et la vision.", "Relier chaque création à une valeur ou une promesse claire.", "Garder un ton cohérent sans copier un autre créateur."] },
      { h: "3. Décliner l'univers sur tous les supports", pts: ["Créer des modèles réutilisables (couvertures, bannières, posts).", "Nommer et classer ses fichiers proprement.", "Vérifier l'alignement visuel à chaque publication."] }
    ],
    titleEn: "Digital creation, identity & storytelling",
    descEn: "A world that looks like you",
    detailEn: "Build a cohesive visual identity, compelling narrative world, and recognizable signature across channels.",
    chaptersEn: [
      { h: "1. Set visual foundations", pts: ["Pick a focused, repeatable color palette and contrast rules.", "Keep typography, logo marks, and layouts consistent.", "Test readability on mobile and desktop."] },
      { h: "2. Craft authentic storytelling", pts: ["Clarify origin, challenge, and long-term direction.", "Connect every release to a clear promise or insight.", "Maintain a distinct voice rather than imitating trends."] },
      { h: "3. Scale across formats", pts: ["Build reusable templates for covers, headers, and cards.", "Keep clean asset naming and folder structure.", "Check consistency before every publish."] }
    ]
  },
  {
    n: "N°06",
    price: 12,
    slug: "cover-06-vendre-en-ligne.svg",
    ebookSlug: "ebook-06-vendre-en-ligne.html",
    cat: "brand",
    hue: 20,
    line1: "Vendre en ligne :",
    line2: "marketing & marque perso",
    sub: "Attirer, convaincre, fidéliser",
    titleFr: "Vendre en ligne : marketing & marque perso",
    descFr: "Attirer, convaincre, fidéliser",
    detailFr: "Positionner sa marque personnelle, créer du contenu qui attire les bons prospects et transformer l'audience en clients fidèles.",
    chaptersFr: [
      { h: "1. Clarifier son positionnement", pts: ["Identifier pour qui est faite l'offre et quel problème elle résout.", "Formuler un bénéfice concret plutôt qu'une simple liste de fonctions.", "Rendre le passage à l'action évident."] },
      { h: "2. Publier du contenu utile et régulier", pts: ["Partager des exemples, retours d'expérience et méthodes pratiques.", "Répondre aux objections fréquentes avant même qu'elles soient posées.", "Relier naturellement le contenu à l'offre."] },
      { h: "3. Soigner l'après-vente et la fidélisation", pts: ["Livrer clairement et répondre rapidement aux acheteurs.", "Proposer des suites logiques ou mises à jour utiles.", "Transformer les clients satisfaits en recommandations."] }
    ],
    titleEn: "Selling online: marketing & personal brand",
    descEn: "Attract, convince, retain",
    detailEn: "Position your personal brand, publish content that attracts qualified leads, and turn buyers into repeat customers.",
    chaptersEn: [
      { h: "1. Sharpen your positioning", pts: ["Define who the offer is for and the exact problem it solves.", "Lead with concrete outcomes rather than raw feature lists.", "Make the next step friction-free."] },
      { h: "2. Publish helpful, consistent content", pts: ["Share practical case notes, frameworks, and lessons learned.", "Address buyer objections upfront.", "Connect helpful posts naturally to your offer."] },
      { h: "3. Deliver & retain buyers", pts: ["Provide clear delivery and responsive support.", "Offer logical next steps or updates.", "Turn happy customers into word-of-mouth referrals."] }
    ]
  },
  {
    n: "N°07",
    price: 14,
    slug: "cover-07-ia-automatisation.svg",
    ebookSlug: "ebook-07-ia-automatisation.html",
    cat: "tech",
    hue: 175,
    line1: "IA & automatisation",
    line2: "pour entrepreneurs",
    sub: "Faire plus avec moins, sans perdre le contrôle",
    titleFr: "IA & automatisation pour entrepreneurs",
    descFr: "Faire plus avec moins, sans perdre le contrôle",
    detailFr: "Utiliser l'IA et des workflows simples pour gagner du temps sur la création, le tri et l'exécution tout en gardant la main.",
    chaptersFr: [
      { h: "1. Rédiger des instructions (prompts) précises", pts: ["Donner le contexte, le rôle, les contraintes et le format attendu.", "Demander une première structure avant la rédaction détaillée.", "Corriger et affiner plutôt que d'accepter un brouillon brut."] },
      { h: "2. Automatiser les tâches répétitives", pts: ["Repérer les étapes manuelles répétées chaque semaine.", "Standardiser les modèles de messages, fiches et checklists.", "Garder une validation humaine sur les envois et paiements."] },
      { h: "3. Vérifier la qualité et la propriété", pts: ["Relire systématiquement les faits, chiffres et liens générés.", "Éviter de coller des données sensibles dans des outils non vérifiés.", "Conserver la maîtrise du code et des fichiers sources."] }
    ],
    titleEn: "AI & automation for entrepreneurs",
    descEn: "Do more with less, without losing control",
    detailEn: "Use AI and lean automations to speed up creation and operations while keeping full human oversight.",
    chaptersEn: [
      { h: "1. Write clear, structured prompts", pts: ["Specify context, constraints, audience, and output format.", "Outline first before generating full drafts.", "Iterate critically instead of shipping raw output."] },
      { h: "2. Automate repetitive workflows", pts: ["Spot recurring weekly steps that slow you down.", "Standardize message templates, briefs, and checklists.", "Keep human sign-off on customer and payment actions."] },
      { h: "3. Guard quality & ownership", pts: ["Fact-check claims, figures, and links before publishing.", "Keep sensitive credentials and private data out of untrusted tools.", "Own your source files and workflows."] }
    ]
  },
  {
    n: "N°08",
    price: 14,
    slug: "cover-08-cybersecurite-souverainete.svg",
    ebookSlug: "ebook-08-cybersecurite-souverainete.html",
    cat: "tech",
    hue: 0,
    line1: "Cybersécurité &",
    line2: "souveraineté numérique",
    sub: "Protège tes comptes, tes données, ta réputation",
    titleFr: "Cybersécurité & souveraineté numérique",
    descFr: "Protège tes comptes, tes données, ta réputation",
    detailFr: "Sécuriser ses accès, protéger ses fichiers et ses domaines, éviter le phishing et garder la maîtrise de son écosystème.",
    chaptersFr: [
      { h: "1. Verrouiller les comptes critiques", pts: ["Utiliser des mots de passe uniques et longs par service.", "Activer la double authentification (2FA) sur e-mail, GitHub et paiement.", "Vérifier régulièrement les sessions et accès actifs."] },
      { h: "2. Déjouer l'hameçonnage et les faux liens", pts: ["Contrôler l'adresse exacte de l'expéditeur ou du domaine avant de cliquer.", "Ne jamais partager de codes de validation ni d'identifiants par message.", "Utiliser les canaux officiels pour confirmer une demande urgente."] },
      { h: "3. Protéger sa souveraineté numérique", pts: ["Garder le contrôle de ses noms de domaine, dépôts et sauvegardes.", "Ne pas dépendre d'un seul compte sans récupération prévue.", "Mettre à jour navigateur, système et extensions."] }
    ],
    titleEn: "Cybersecurity & digital sovereignty",
    descEn: "Protect accounts, data, reputation",
    detailEn: "Harden account access, safeguard files and domains, spot phishing, and stay in control of your digital assets.",
    chaptersEn: [
      { h: "1. Lock down key accounts", pts: ["Use unique, strong passwords for every account.", "Enable 2FA on email, code repositories, and payment accounts.", "Review active sessions and connected apps regularly."] },
      { h: "2. Spot phishing & social engineering", pts: ["Verify exact sender addresses and domains before clicking.", "Never share one-time codes or credentials over chat.", "Confirm urgent requests through a known secondary channel."] },
      { h: "3. Own your digital footprint", pts: ["Keep full control over domains, code repos, and backups.", "Maintain recovery options so you are never locked out.", "Keep browsers, OS, and extensions updated."] }
    ]
  },
  {
    n: "N°09",
    price: 15,
    slug: "cover-09-creer-site-web.svg",
    ebookSlug: "ebook-09-creer-site-web.html",
    cat: "tech",
    hue: 215,
    line1: "Créer son site web",
    line2: "de zéro, comme un pro",
    sub: "HTML · CSS · JavaScript · Mise en ligne",
    titleFr: "Créer son site web de zéro, comme un pro",
    descFr: "HTML · CSS · JavaScript · Mise en ligne",
    detailFr: "Structurer une page en HTML/CSS/JS, ajouter une interface interactive ou PWA et publier proprement sur GitHub Pages.",
    chaptersFr: [
      { h: "1. Structurer avec un HTML propre", pts: ["Utiliser des balises sémantiques (header, main, section, footer).", "Relier correctement feuilles de style, icônes et scripts en chemins relatifs.", "Éviter les doublons d'identifiants ou de balises racine."] },
      { h: "2. Soigner le style CSS et le responsive", pts: ["Définir des variables CSS pour les couleurs et surfaces.", "Utiliser Grid et Flexbox pour adapter l'affichage au mobile et au bureau.", "Vérifier les contrastes et la lisibilité."] },
      { h: "3. Ajouter l'interactivité JS et publier", pts: ["Gérer filtres, recherche, modales et stockage local proprement.", "Configurer manifest.json et sw.js pour la PWA.", "Publier sur GitHub Pages et vider le cache (Ctrl + Shift + R) pour vérifier."] }
    ],
    titleEn: "Build your website from scratch like a pro",
    descEn: "HTML · CSS · JavaScript · Go live",
    detailEn: "Structure pages with HTML/CSS/JS, add interactive or PWA features, and deploy cleanly on GitHub Pages.",
    chaptersEn: [
      { h: "1. Structure clean semantic HTML", pts: ["Use clear landmarks (header, main, section, footer).", "Link stylesheets, icons, and scripts with clean relative paths.", "Avoid duplicate root documents or conflicting IDs."] },
      { h: "2. Craft responsive CSS", pts: ["Use CSS variables for consistent colors and surfaces.", "Use Grid and Flexbox so layouts adapt across screen sizes.", "Check text contrast and spacing."] },
      { h: "3. Wire JS interactivity & deploy", pts: ["Handle filters, search, modals, and local storage cleanly.", "Add manifest.json and sw.js for PWA support.", "Deploy to GitHub Pages and hard-refresh (Ctrl + Shift + R) to verify."] }
    ]
  }
];

const RAYS = [
  [1000,300],[985,446],[940,585],[866,711],[768,820],[650,906],[516,966],[373,996],
  [227,996],[84,966],[-50,906],[-168,820],[-266,712],[-339,585],[-385,446],[-400,300],
  [-385,155],[-340,16],[-267,-111],[-169,-220],[-50,-306],[83,-366],[226,-396],[373,-396],
  [516,-366],[649,-307],[768,-221],[866,-112],[939,15],[985,154]
];

const CAT_LABELS = {
  all: { fr: "Tous (01–09)", en: "All (01–09)" },
  business: { fr: "Projet & argent", en: "Project & money" },
  brand: { fr: "Identité & vente", en: "Identity & sales" },
  tech: { fr: "Tech, IA & web", en: "Tech, AI & web" }
};

const CLEAN_LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#d4af37"/></linearGradient></defs><rect width="400" height="120" rx="14" fill="#060b1a"/><polygon points="60,18 94,38 94,78 60,98 26,78 26,38" fill="none" stroke="url(#g)" stroke-width="4"/><text x="60" y="68" font-family="Arial Black,Arial" font-size="26" fill="url(#g)" text-anchor="middle">TCO</text><text x="115" y="56" font-family="Arial Black,Arial" font-size="30" fill="#fff" letter-spacing="3">TCO STUDIO</text><text x="116" y="82" font-family="Arial" font-size="13" fill="#22d3ee" letter-spacing="5">DIGITAL HUB · KIGALI</text></svg>`;

const MANIFEST_JSON = JSON.stringify({
  name: "TCO STUDIO · TCO DIGITAL HUB",
  short_name: "TCO Studio",
  start_url: "./",
  scope: "./",
  display: "standalone",
  background_color: "#060b1a",
  theme_color: "#060b1a",
  icons: [{ src: "./logo-tco-studio.svg", sizes: "any", type: "image/svg+xml" }]
}, null, 2);

const SW_JS = `const CACHE = "tco-studio-v4";
const ASSETS = ["./", "./index.html", "./style.css", "./script.js", "./manifest.json", "./logo-tco-studio.svg", "./legal.html"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});`;

const CART_KEY = "tco_digital_hub_cart_v2";
const UNLOCKED_KEY = "tco_digital_hub_unlocked_v2";
let lang = "fr";
let activeFilter = "all";
let searchQuery = "";
const cart = new Map();
const unlocked = new Set();

try {
  const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  if (Array.isArray(savedCart)) {
    savedCart.forEach(([k, v]) => {
      if (ITEMS.some(x => x.n === k) && Number(v) > 0) cart.set(k, Number(v));
    });
  }
  const savedUnlocked = JSON.parse(localStorage.getItem(UNLOCKED_KEY) || "[]");
  if (Array.isArray(savedUnlocked)) {
    savedUnlocked.forEach(k => {
      if (ITEMS.some(x => x.n === k)) unlocked.add(k);
    });
  }
} catch (_) {}

function saveState() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify([...cart.entries()]));
    localStorage.setItem(UNLOCKED_KEY, JSON.stringify([...unlocked]));
  } catch (_) {}
}

function itemTitle(item) { return lang === "fr" ? item.titleFr : item.titleEn; }
function itemDesc(item) { return lang === "fr" ? item.descFr : item.descEn; }
function itemDetail(item) { return lang === "fr" ? item.detailFr : item.detailEn; }
function itemChapters(item) { return lang === "fr" ? item.chaptersFr : item.chaptersEn; }
function isUnlocked(num) { return unlocked.has(num); }

function buildCoverSvg(item, includeSymbol = true) {
  const lines = RAYS.map(([x2, y2]) =>
    `<line x1="300" y1="300" x2="${x2}" y2="${y2}" stroke="hsl(${item.hue},90%,60%)" stroke-opacity=".12" stroke-width="12"/>`
  ).join("");
  const sym = includeSymbol ? `
    <symbol id="m" viewBox="0 0 160 200">
      <rect x="35" y="120" width="90" height="75" rx="26" fill="#0e7490"/>
      <text x="80" y="175" font-family="Arial Black" font-size="16" fill="#d4af37" text-anchor="middle">TCO</text>
      <circle cx="80" cy="85" r="46" fill="#a0632f" stroke="#111" stroke-width="3"/>
      <polygon points="32,70 40,18 62,48 80,8 98,48 120,18 128,70 110,52 80,60 50,52" fill="#111" stroke="#22d3ee" stroke-width="3"/>
      <rect x="36" y="62" width="88" height="11" fill="#d4af37" stroke="#111" stroke-width="2"/>
      <ellipse cx="62" cy="92" rx="11" ry="14" fill="#fff" stroke="#111" stroke-width="2"/>
      <ellipse cx="98" cy="92" rx="11" ry="14" fill="#fff" stroke="#111" stroke-width="2"/>
      <circle cx="64" cy="94" r="7" fill="#1e3a8a"/>
      <circle cx="100" cy="94" r="7" fill="#1e3a8a"/>
      <circle cx="67" cy="90" r="3" fill="#fff"/>
      <circle cx="103" cy="90" r="3" fill="#fff"/>
      <path d="M64 114 Q80 130 96 114" fill="#fff" stroke="#111" stroke-width="3"/>
    </symbol>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800"><defs>${sym}<linearGradient id="b-${item.n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${item.hue},70%,14%)"/><stop offset="1" stop-color="#060b1a"/></linearGradient></defs><rect width="600" height="800" fill="url(#b-${item.n})"/>${lines}<use href="#m" x="150" y="110" width="300" height="375"/><text x="40" y="60" font-family="Arial" font-size="16" fill="#d4af37" letter-spacing="6">TCO STUDIO · ${item.n}</text><text x="40" y="560" font-family="Impact,Arial Black" font-size="46" fill="#fff" stroke="#000" stroke-width="1.5">${item.line1}</text><text x="40" y="615" font-family="Impact,Arial Black" font-size="46" fill="hsl(${item.hue},90%,65%)" stroke="#000" stroke-width="1.5">${item.line2}</text><text x="40" y="665" font-family="Arial" font-size="18" fill="#9fb2d8">${item.sub}</text><text x="40" y="750" font-family="Arial" font-size="16" fill="#d4af37">TCHIBINDA CHRISLAIN OLSEN · TCO DIGITAL HUB</text></svg>`;
}

function buildEbookHtml(item) {
  const title = itemTitle(item);
  const subtitle = itemDesc(item);
  const chapters = itemChapters(item).map(ch => `
    <section style="margin-bottom:20px;padding:16px;border:1px solid #223260;border-radius:12px;background:#0d1630;">
      <h2 style="color:#22d3ee;margin-top:0;font-size:1.15rem;">${ch.h}</h2>
      <ul style="color:#e6edf7;line-height:1.65;padding-left:20px;margin:0;">
        ${ch.pts.map(p => `<li style="margin-bottom:6px;">${p}</li>`).join("")}
      </ul>
    </section>
  `).join("");

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${item.n} — ${title} | TCO STUDIO</title>
</head>
<body style="margin:0;background:#060b1a;color:#e6edf7;font-family:Arial,sans-serif;padding:24px;">
  <div style="max-width:780px;margin:0 auto;background:#091126;border:2px solid #223260;border-radius:18px;padding:28px;">
    <div style="color:#d4af37;font-weight:bold;letter-spacing:2px;font-size:13px;">TCO STUDIO · TCO DIGITAL HUB · ${item.n}</div>
    <h1 style="color:#fff;margin:8px 0 6px;font-size:1.8rem;">${title}</h1>
    <p style="color:#22d3ee;margin:0 0 14px;font-weight:bold;">${subtitle}</p>
    <p style="color:#9fb2d8;line-height:1.6;margin-bottom:22px;">${itemDetail(item)}</p>
    ${chapters}
    <hr style="border:0;border-top:1px solid #223260;margin:24px 0;">
    <p style="color:#9fb2d8;font-size:13px;line-height:1.6;margin:0;">
      <strong>${MARCHAND_TCO.editeur} (${MARCHAND_TCO.signature})</strong> — ${MARCHAND_TCO.nomEntreprise}<br>
      ${MARCHAND_TCO.adresse} · Tél/WhatsApp : ${MARCHAND_TCO.telephone} · E-mail : ${MARCHAND_TCO.contactEmail}
    </p>
  </div>
</body>
</html>`;
}

function downloadFile(filename, content, mime = "image/svg+xml;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

function getCartSummary() {
  let count = 0;
  let total = 0;
  const lines = [];
  for (const [num, qty] of cart.entries()) {
    const it = ITEMS.find(x => x.n === num);
    if (!it) continue;
    count += qty;
    total += it.price * qty;
    lines.push(`- ${it.n} (${itemTitle(it)}) x${qty} = $${it.price * qty}`);
  }
  return { count, total, lines };
}

function addToCart(num, btn) {
  cart.set(num, (cart.get(num) || 0) + 1);
  saveState();
  updateCartUI();
  if (btn) {
    const old = btn.textContent;
    btn.textContent = "✓";
    setTimeout(() => { btn.textContent = old; }, 900);
  }
}

function removeFromCart(num) {
  cart.delete(num);
  saveState();
  updateCartUI();
  renderCartDrawer();
}

function unlockCartItems() {
  if (!cart.size) return;
  for (const num of cart.keys()) {
    unlocked.add(num);
  }
  saveState();
  renderCatalog();
  renderCartDrawer();
}

function updateCartUI() {
  const { count, total, lines } = getCartSummary();
  const label = lang === "fr"
    ? `Panier : ${count} guide${count > 1 ? "s" : ""} ($${total})`
    : `Basket: ${count} guide${count > 1 ? "s" : ""} ($${total})`;
  document.getElementById("openCartBtn").textContent = label;
  document.getElementById("drawerTotal").textContent = `$${total}`;

  const msg = count
    ? (lang === "fr"
        ? `Bonjour ${MARCHAND_TCO.editeur} (${MARCHAND_TCO.signature}), je souhaite commander :\n${lines.join("\n")}\nTotal : $${total}\nPayPal : ${MARCHAND_TCO.paypalEmail} (${MARCHAND_TCO.paypalMerchantId})`
        : `Hello ${MARCHAND_TCO.editeur} (${MARCHAND_TCO.signature}), I would like to order:\n${lines.join("\n")}\nTotal: $${total}\nPayPal: ${MARCHAND_TCO.paypalEmail} (${MARCHAND_TCO.paypalMerchantId})`)
    : (lang === "fr"
        ? `Bonjour ${MARCHAND_TCO.editeur} (${MARCHAND_TCO.signature}), j'aimerais des infos sur les eBooks et guides de la collection.`
        : `Hello ${MARCHAND_TCO.editeur} (${MARCHAND_TCO.signature}), I would like info on the collection eBooks and guides.`);

  const waNum = MARCHAND_TCO.telephone.replace(/[^0-9]/g, "");
  document.getElementById("waCheckout").href = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
  document.getElementById("mailCheckout").href = `mailto:${MARCHAND_TCO.contactEmail}?subject=${encodeURIComponent("Commande — " + MARCHAND_TCO.nomEntreprise)}&body=${encodeURIComponent(msg)}`;
}

function renderCartDrawer() {
  const list = document.getElementById("cartList");
  if (!cart.size) {
    list.innerHTML = `<p class="desc">${lang === "fr" ? "Votre panier est vide." : "Your basket is empty."}</p>`;
    return;
  }
  list.innerHTML = [...cart.entries()].map(([num, qty]) => {
    const it = ITEMS.find(x => x.n === num);
    return `
      <div class="cart-item">
        <div>
          <strong>${it.n} · ${itemTitle(it)}</strong><br>
          <small class="desc">${qty} × $${it.price} = <strong class="price">$${qty * it.price}</strong></small>
        </div>
        <button type="button" class="btn-mini" data-remove="${it.n}">✕</button>
      </div>
    `;
  }).join("");
}

function renderCatalog() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = ITEMS.filter(item => {
    const okCat = activeFilter === "all" || item.cat === activeFilter;
    const okText = !q ||
      itemTitle(item).toLowerCase().includes(q) ||
      itemDesc(item).toLowerCase().includes(q) ||
      item.n.toLowerCase().includes(q);
    return okCat && okText;
  });

  const main = document.getElementById("catalog");
  if (!filtered.length) {
    main.innerHTML = `<p class="desc">${lang === "fr" ? "Aucun guide trouvé." : "No guide found."}</p>`;
    return;
  }

  main.innerHTML = filtered.map(item => {
    const ok = isUnlocked(item.n);
    const badgeText = ok
      ? (lang === "fr" ? "Débloqué" : "Unlocked")
      : (lang === "fr" ? "Aperçu / eBook" : "Preview / eBook");
    return `
      <article>
        <div class="cover-box">
          <span class="status-badge ${ok ? "unlocked" : ""}">${badgeText}</span>
          <span class="n">${item.n}</span>
          ${buildCoverSvg(item, false)}
        </div>
        <div>
          <div class="meta-row">
            <span class="cat-tag">${CAT_LABELS[item.cat][lang]}</span>
            <span class="price">$${item.price}</span>
          </div>
          <h3>${itemTitle(item)}</h3>
          <p class="desc">${itemDesc(item)}</p>
          <div class="card-btns">
            <button type="button" class="btn-buy" data-action="add" data-num="${item.n}">${lang === "fr" ? "Ajouter" : "Add"}</button>
            <button type="button" class="btn-mini" data-action="read" data-num="${item.n}">${lang === "fr" ? "Lire" : "Read"}</button>
            <button type="button" class="btn-mini" data-action="dlEbook" data-num="${item.n}" title="${lang === "fr" ? "Télécharger eBook" : "Download eBook"}">eBook</button>
            <button type="button" class="btn-mini" data-action="svg" data-num="${item.n}">SVG</button>
            <button type="button" class="btn-mini" data-action="dl" data-num="${item.n}" title="Télécharger SVG">↓</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function openModal(title, html) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = html;
  document.getElementById("modalBackdrop").classList.add("open");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
}

function openEbookModal(num) {
  const item = ITEMS.find(x => x.n === num);
  if (!item) return;
  const ok = isUnlocked(item.n);
  const chaptersHtml = itemChapters(item).map(ch => `
    <h3>${ch.h}</h3>
    <ul>${ch.pts.map(p => `<li>${p}</li>`).join("")}</ul>
  `).join("");

  openModal(`${item.n} — ${itemTitle(item)} ($${item.price})`, `
    <p class="desc">${itemDetail(item)}</p>
    <div class="actions">
      <button type="button" class="btn-buy" id="dlEbookBtn">${lang === "fr" ? "Télécharger l'eBook (.html)" : "Download eBook (.html)"}</button>
      ${!ok ? `<button type="button" class="btn-mini" id="unlockOneBtn">${lang === "fr" ? "Marquer comme débloqué" : "Mark as unlocked"}</button>` : ""}
      <button type="button" class="btn-mini" id="addFromEbookBtn">${lang === "fr" ? "Ajouter au panier" : "Add to basket"}</button>
    </div>
    <div class="ebook-reader">${chaptersHtml}</div>
  `);

  document.getElementById("dlEbookBtn").addEventListener("click", () => {
    downloadFile(item.ebookSlug, buildEbookHtml(item), "text/html;charset=utf-8");
  });
  document.getElementById("addFromEbookBtn").addEventListener("click", () => {
    addToCart(item.n);
    closeModal();
  });
  const unlockBtn = document.getElementById("unlockOneBtn");
  if (unlockBtn) {
    unlockBtn.addEventListener("click", () => {
      unlocked.add(item.n);
      saveState();
      renderCatalog();
      openEbookModal(item.n);
    });
  }
}

function openSvgModal(num) {
  const item = ITEMS.find(x => x.n === num);
  if (!item) return;
  const svgStr = buildCoverSvg(item, true);
  openModal(`SVG · ${item.slug}`, `
    <div class="modal-grid">
      <div>${svgStr}</div>
      <div>
        <div class="actions">
          <button type="button" class="btn-buy" id="copyCodeBtn">${lang === "fr" ? "Copier SVG" : "Copy SVG"}</button>
          <button type="button" class="btn-mini" id="dlModalSvgBtn">${lang === "fr" ? "Télécharger .svg" : "Download .svg"}</button>
        </div>
        <pre>${svgStr.replace(/</g, "&lt;")}</pre>
      </div>
    </div>
  `);
  document.getElementById("copyCodeBtn").addEventListener("click", e => {
    navigator.clipboard?.writeText(svgStr);
    e.target.textContent = "✓";
    setTimeout(() => { e.target.textContent = lang === "fr" ? "Copier SVG" : "Copy SVG"; }, 1200);
  });
  document.getElementById("dlModalSvgBtn").addEventListener("click", () => {
    downloadFile(item.slug, svgStr);
  });
}

function openPaypalModal() {
  const { count, total, lines } = getCartSummary();
  const summaryText = count ? lines.join("\n") : (lang === "fr" ? "Aucun guide sélectionné." : "No guide selected.");
  const paypalMail = MARCHAND_TCO.paypalEmail;
  openModal(lang === "fr" ? "Règlement via PayPal" : "PayPal Checkout", `
    <p class="desc">${lang === "fr"
      ? "Copiez l'adresse PayPal de TCO DIGITAL HUB ci-dessous, indiquez la référence de votre commande, puis finalisez le transfert :"
      : "Copy the TCO DIGITAL HUB PayPal address below, include your order reference, and complete the transfer:"}</p>
    <div class="cart-item">
      <div>
        <span>PayPal : <strong class="cat-tag">${paypalMail}</strong></span><br>
        <strong class="price">Total : $${total}</strong>
      </div>
      <button type="button" class="btn-mini" id="copyPaypalMailBtn">${lang === "fr" ? "Copier e-mail" : "Copy email"}</button>
    </div>
    <pre>${summaryText}</pre>
    <div class="actions">
      <a class="checkout-link pp-btn" href="https://www.paypal.com/myaccount/transfer/send" target="_blank" rel="noopener">${lang === "fr" ? "Ouvrir PayPal" : "Open PayPal"}</a>
    </div>
  `);
  document.getElementById("copyPaypalMailBtn").addEventListener("click", e => {
    navigator.clipboard?.writeText(paypalMail);
    e.target.textContent = "✓";
    setTimeout(() => { e.target.textContent = lang === "fr" ? "Copier e-mail" : "Copy email"; }, 1200);
  });
}

function openGithubModal() {
  openModal(lang === "fr" ? "Mise en ligne sur GitHub Pages & PWA" : "GitHub Pages & PWA Deployment", `
    <ol>
      <li>Place <code>index.html</code>, <code>style.css</code>, <code>script.js</code>, <code>manifest.json</code>, <code>sw.js</code>, <code>legal.html</code> et <code>logo-tco-studio.svg</code> à la racine de <code>Digitalstore.</code>.</li>
      <li>Va dans <strong>Settings → Pages</strong>, choisis <strong>Deploy from a branch</strong> (<code>main</code> et <code>/ (root)</code>).</li>
      <li>Recharge avec <code>Ctrl + Shift + R</code> après déploiement.</li>
    </ol>
    <div class="actions">
      <button type="button" class="btn-buy" id="dlManifestBtn">manifest.json</button>
      <button type="button" class="btn-mini" id="dlSwBtn">sw.js</button>
      <button type="button" class="btn-mini" id="dlLogoModalBtn">logo-tco-studio.svg</button>
    </div>
  `);
  document.getElementById("dlManifestBtn").addEventListener("click", () => {
    downloadFile("manifest.json", MANIFEST_JSON, "application/json");
  });
  document.getElementById("dlSwBtn").addEventListener("click", () => {
    downloadFile("sw.js", SW_JS, "application/javascript");
  });
  document.getElementById("dlLogoModalBtn").addEventListener("click", () => {
    downloadFile("logo-tco-studio.svg", CLEAN_LOGO);
  });
}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.getElementById("heroTitle").textContent = lang === "fr" ? "LA COLLECTION TCO" : "THE TCO COLLECTION";
  document.getElementById("heroSub").textContent = lang === "fr"
    ? "9 eBooks complets, guides pratiques & couvertures SVG — TCO Digital Hub (Kigali)."
    : "9 full eBooks, practical guides & clean SVG covers — TCO Digital Hub (Kigali).";
  document.getElementById("openGithubBtn").textContent = lang === "fr" ? "GitHub Pages & PWA" : "GitHub Pages & PWA";
  document.getElementById("legalLinkBtn").textContent = lang === "fr" ? "Mentions légales" : "Legal notice";
  document.getElementById("fAll").textContent = CAT_LABELS.all[lang];
  document.getElementById("fBiz").textContent = CAT_LABELS.business[lang];
  document.getElementById("fBrand").textContent = CAT_LABELS.brand[lang];
  document.getElementById("fTech").textContent = CAT_LABELS.tech[lang];
  document.getElementById("searchInput").placeholder = lang === "fr" ? "Rechercher un guide..." : "Search a guide...";
  document.getElementById("downloadLogoBtn").textContent = lang === "fr" ? "Logo SVG" : "SVG Logo";
  document.getElementById("drawerTitle").textContent = lang === "fr" ? "Votre panier" : "Your basket";
  document.getElementById("totalLabel").textContent = lang === "fr" ? "Total :" : "Total:";
  document.getElementById("unlockCartBtn").textContent = lang === "fr" ? "Débloquer les guides du panier" : "Unlock basket guides";
  document.getElementById("waCheckout").textContent = lang === "fr" ? "Commander sur WhatsApp" : "Order via WhatsApp";
  document.getElementById("mailCheckout").textContent = lang === "fr" ? "Commander par E-mail" : "Order via Email";
  document.getElementById("ppCheckoutBtn").textContent = lang === "fr" ? "Payer via PayPal" : "Pay via PayPal";
  renderCatalog();
  renderCartDrawer();
  updateCartUI();
}

document.getElementById("catalog").addEventListener("click", e => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const { action, num } = btn.dataset;
  const item = ITEMS.find(x => x.n === num);
  if (!item) return;
  if (action === "add") addToCart(num, btn);
  if (action === "read") openEbookModal(num);
  if (action === "dlEbook") downloadFile(item.ebookSlug, buildEbookHtml(item), "text/html;charset=utf-8");
  if (action === "svg") openSvgModal(num);
  if (action === "dl") downloadFile(item.slug, buildCoverSvg(item, true));
});

document.getElementById("cartList").addEventListener("click", e => {
  const btn = e.target.closest("button[data-remove]");
  if (btn) removeFromCart(btn.dataset.remove);
});

document.getElementById("unlockCartBtn").addEventListener("click", unlockCartItems);

document.querySelectorAll(".pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderCatalog();
  });
});

document.getElementById("searchInput").addEventListener("input", e => {
  searchQuery = e.target.value;
  renderCatalog();
});

document.getElementById("downloadLogoBtn").addEventListener("click", () => {
  downloadFile("logo-tco-studio.svg", CLEAN_LOGO);
});

document.getElementById("openCartBtn").addEventListener("click", () => {
  renderCartDrawer();
  document.getElementById("drawerBackdrop").classList.add("open");
});

document.getElementById("closeDrawerBtn").addEventListener("click", () => {
  document.getElementById("drawerBackdrop").classList.remove("open");
});

document.getElementById("drawerBackdrop").addEventListener("click", e => {
  if (e.target.id === "drawerBackdrop") document.getElementById("drawerBackdrop").classList.remove("open");
});

document.getElementById("ppCheckoutBtn").addEventListener("click", () => {
  document.getElementById("drawerBackdrop").classList.remove("open");
  openPaypalModal();
});

document.getElementById("openGithubBtn").addEventListener("click", openGithubModal);
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", e => {
  if (e.target.id === "modalBackdrop") closeModal();
});

document.getElementById("langToggleBtn").addEventListener("click", () => {
  lang = lang === "fr" ? "en" : "fr";
  applyLanguage();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

applyLanguage();
