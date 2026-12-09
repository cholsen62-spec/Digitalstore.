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
    cat: "business",
    hue: 190,
    line1: "Lancer un projet",
    line2: "avec un petit budget",
    sub: "Idée → Test → Offre → Client",
    titleFr: "Lancer un projet avec un petit budget",
    descFr: "Idée → Test → Offre → Client",
    detailFr: "Valider une idée sans s'endetter, tester auprès des premiers clients, structurer une offre claire et signer ses premières ventes.",
    titleEn: "Launch a project on a small budget",
    descEn: "Idea → Test → Offer → Client",
    detailEn: "Validate an idea without heavy debt, test with early users, structure a clear offer, and close initial sales."
  },
  {
    n: "N°02",
    price: 12,
    slug: "cover-02-reseaux-administration.svg",
    cat: "tech",
    hue: 200,
    line1: "Informatique, réseaux",
    line2: "& admin pratique",
    sub: "Architecture · VLAN · Diagnostic · Sauvegarde",
    titleFr: "Informatique, réseaux & admin pratique",
    descFr: "Architecture · VLAN · Diagnostic · Sauvegarde",
    detailFr: "Bases solides sur la commutation, les VLAN, le routage inter-VLAN, le diagnostic réseau et la stratégie de sauvegarde.",
    titleEn: "IT, networks & practical admin",
    descEn: "Architecture · VLAN · Diagnostics · Backup",
    detailEn: "Practical foundations in switching, VLANs, inter-VLAN routing, network troubleshooting, and backup routines."
  },
  {
    n: "N°03",
    price: 9,
    slug: "cover-03-discipline-focus.svg",
    cat: "business",
    hue: 160,
    line1: "Discipline, focus",
    line2: "& organisation personnelle",
    sub: "Sortir de la procrastination, pour de vrai",
    titleFr: "Discipline, focus & organisation personnelle",
    descFr: "Sortir de la procrastination, pour de vrai",
    detailFr: "Méthodes concrètes pour prioriser, tenir un rythme quotidien réaliste et transformer ses projets en habitudes exécutées.",
    titleEn: "Discipline, focus & personal organization",
    descEn: "Breaking free from procrastination, for real",
    detailEn: "Actionable routines to prioritize high-impact work, keep a steady pace, and execute consistently."
  },
  {
    n: "N°04",
    price: 10,
    slug: "cover-04-argent-budget-mindset.svg",
    cat: "business",
    hue: 45,
    line1: "Gestion de l'argent,",
    line2: "budget & mentalité",
    sub: "Séparer, mesurer, durer",
    titleFr: "Gestion de l'argent, budget & mentalité",
    descFr: "Séparer, mesurer, durer",
    detailFr: "Séparer finances perso et activité, suivre ses flux, éviter les dépenses impulsives et bâtir une trésorerie durable.",
    titleEn: "Money management, budget & mindset",
    descEn: "Separate, measure, last",
    detailEn: "Separate personal and project finances, track cash flow, curb impulse spending, and build lasting reserves."
  },
  {
    n: "N°05",
    price: 12,
    slug: "cover-05-creation-identite-storytelling.svg",
    cat: "brand",
    hue: 270,
    line1: "Création digitale, identité",
    line2: "& storytelling",
    sub: "Un univers qui te ressemble",
    titleFr: "Création digitale, identité & storytelling",
    descFr: "Un univers qui te ressemble",
    detailFr: "Construire une identité visuelle cohérente, un univers narratif fort et une signature reconnaissable sur tous les supports.",
    titleEn: "Digital creation, identity & storytelling",
    descEn: "A world that looks like you",
    detailEn: "Build a cohesive visual identity, compelling narrative world, and recognizable signature across channels."
  },
  {
    n: "N°06",
    price: 12,
    slug: "cover-06-vendre-en-ligne.svg",
    cat: "brand",
    hue: 20,
    line1: "Vendre en ligne :",
    line2: "marketing & marque perso",
    sub: "Attirer, convaincre, fidéliser",
    titleFr: "Vendre en ligne : marketing & marque perso",
    descFr: "Attirer, convaincre, fidéliser",
    detailFr: "Positionner sa marque personnelle, créer du contenu qui attire les bons prospects et transformer l'audience en clients fidèles.",
    titleEn: "Selling online: marketing & personal brand",
    descEn: "Attract, convince, retain",
    detailEn: "Position your personal brand, publish content that attracts qualified leads, and turn buyers into repeat customers."
  },
  {
    n: "N°07",
    price: 14,
    slug: "cover-07-ia-automatisation.svg",
    cat: "tech",
    hue: 175,
    line1: "IA & automatisation",
    line2: "pour entrepreneurs",
    sub: "Faire plus avec moins, sans perdre le contrôle",
    titleFr: "IA & automatisation pour entrepreneurs",
    descFr: "Faire plus avec moins, sans perdre le contrôle",
    detailFr: "Utiliser l'IA et des workflows simples pour gagner du temps sur la création, le tri et l'exécution tout en gardant la main.",
    titleEn: "AI & automation for entrepreneurs",
    descEn: "Do more with less, without losing control",
    detailEn: "Use AI and lean automations to speed up creation and operations while keeping full human oversight."
  },
  {
    n: "N°08",
    price: 14,
    slug: "cover-08-cybersecurite-souverainete.svg",
    cat: "tech",
    hue: 0,
    line1: "Cybersécurité &",
    line2: "souveraineté numérique",
    sub: "Protège tes comptes, tes données, ta réputation",
    titleFr: "Cybersécurité & souveraineté numérique",
    descFr: "Protège tes comptes, tes données, ta réputation",
    detailFr: "Sécuriser ses accès, protéger ses fichiers et ses domaines, éviter le phishing et garder la maîtrise de son écosystème.",
    titleEn: "Cybersecurity & digital sovereignty",
    descEn: "Protect accounts, data, reputation",
    detailEn: "Harden account access, safeguard files and domains, spot phishing, and stay in control of your digital assets."
  },
  {
    n: "N°09",
    price: 15,
    slug: "cover-09-creer-site-web.svg",
    cat: "tech",
    hue: 215,
    line1: "Créer son site web",
    line2: "de zéro, comme un pro",
    sub: "HTML · CSS · JavaScript · Mise en ligne",
    titleFr: "Créer son site web de zéro, comme un pro",
    descFr: "HTML · CSS · JavaScript · Mise en ligne",
    detailFr: "Structurer une page en HTML/CSS/JS, ajouter une interface interactive ou PWA et publier proprement sur GitHub Pages.",
    titleEn: "Build your website from scratch like a pro",
    descEn: "HTML · CSS · JavaScript · Go live",
    detailEn: "Structure pages with HTML/CSS/JS, add interactive or PWA features, and deploy cleanly on GitHub Pages."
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

const SW_JS = `const CACHE = "tco-studio-v3";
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

const STORAGE_KEY = "tco_digital_hub_cart_v1";
let lang = "fr";
let activeFilter = "all";
let searchQuery = "";
const cart = new Map();

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  if (Array.isArray(saved)) {
    saved.forEach(([k, v]) => {
      if (ITEMS.some(x => x.n === k) && Number(v) > 0) cart.set(k, Number(v));
    });
  }
} catch (_) {}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...cart.entries()]));
  } catch (_) {}
}

function itemTitle(item) { return lang === "fr" ? item.titleFr : item.titleEn; }
function itemDesc(item) { return lang === "fr" ? item.descFr : item.descEn; }
function itemDetail(item) { return lang === "fr" ? item.detailFr : item.detailEn; }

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
  saveCart();
  updateCartUI();
  if (btn) {
    const old = btn.textContent;
    btn.textContent = "✓";
    setTimeout(() => { btn.textContent = old; }, 900);
  }
}

function removeFromCart(num) {
  cart.delete(num);
  saveCart();
  updateCartUI();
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
        ? `Bonjour ${MARCHAND_TCO.editeur} (${MARCHAND_TCO.signature}), j'aimerais des infos sur les guides de la collection.`
        : `Hello ${MARCHAND_TCO.editeur} (${MARCHAND_TCO.signature}), I would like information about the collection guides.`);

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

  main.innerHTML = filtered.map(item => `
    <article>
      <div class="cover-box">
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
          <button type="button" class="btn-mini" data-action="detail" data-num="${item.n}">${lang === "fr" ? "Détail" : "Info"}</button>
          <button type="button" class="btn-mini" data-action="svg" data-num="${item.n}">SVG</button>
          <button type="button" class="btn-mini" data-action="dl" data-num="${item.n}" title="Télécharger SVG">↓</button>
        </div>
      </div>
    </article>
  `).join("");
}

function openModal(title, html) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = html;
  document.getElementById("modalBackdrop").classList.add("open");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
}

function openGuideModal(num) {
  const item = ITEMS.find(x => x.n === num);
  if (!item) return;
  openModal(`${item.n} — ${itemTitle(item)} ($${item.price})`, `
    <div class="modal-grid">
      <div>${buildCoverSvg(item, true)}</div>
      <div>
        <p class="cat-tag">${itemDesc(item)}</p>
        <p class="desc">${itemDetail(item)}</p>
        <div class="actions">
          <button type="button" class="btn-buy" id="modalAddBtn">${lang === "fr" ? "Ajouter au panier" : "Add to basket"}</button>
          <button type="button" class="btn-mini" id="modalSeeSvgBtn">${lang === "fr" ? "Voir code SVG" : "View SVG code"}</button>
        </div>
      </div>
    </div>
  `);
  document.getElementById("modalAddBtn").addEventListener("click", () => {
    addToCart(item.n);
    closeModal();
  });
  document.getElementById("modalSeeSvgBtn").addEventListener("click", () => {
    openSvgModal(item.n);
  });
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
    ? "9 guides pratiques & couvertures SVG prêts à l'emploi — TCO Digital Hub (Kigali)."
    : "9 practical guides & clean SVG covers ready to use — TCO Digital Hub (Kigali).";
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
  if (action === "detail") openGuideModal(num);
  if (action === "svg") openSvgModal(num);
  if (action === "dl") downloadFile(item.slug, buildCoverSvg(item, true));
});

document.getElementById("cartList").addEventListener("click", e => {
  const btn = e.target.closest("button[data-remove]");
  if (btn) removeFromCart(btn.dataset.remove);
});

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
