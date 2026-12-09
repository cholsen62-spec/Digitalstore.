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

const CLEAN_LOGO = `<svg xmlns="
