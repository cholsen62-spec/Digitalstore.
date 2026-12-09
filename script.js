"use strict";

// =====================================
// 1. CATALOGUE (eBooks mis en page verrouillés jusqu'achat, Livres, Logiciels & Locations)
// =====================================
const PRODUITS = [
  {
    id: 1,
    nom: "Entreprendre de Zéro à Client",
    unite: "",
    description: "eBook illustré : valider une idée, créer une offre et signer ses premiers clients.",
    prix: 5,
    ancienPrix: 8,
    categorie: "ebooks",
    labelType: "eBook Illustré",
    icone: "📘",
    etiquette: "Populaire",
    details: "eBook mis en page par TCO Studio avec schéma de lancement, chapitres pratiques et encadrés d'action.",
    encadreCle: "Règle T.C.O : valide l'intérêt réel avant d'investir lourdement, puis livre une promesse claire.",
    chapitres: [
      { titre: "Chapitre 1 — Identifier un besoin concret", texte: "Observe les problèmes récurrents autour de toi et formule une proposition de valeur simple en une phrase." },
      { titre: "Chapitre 2 — Construire une offre lisible", texte: "Précise ce que le client reçoit, le format, le délai et un tarif clair sans ambiguïté." },
      { titre: "Chapitre 3 — Trouver ses premiers retours", texte: "Présente ton offre directement à des personnes ciblées, écoute leurs objections et affine ton produit." }
    ]
  },
  {
    id: 2,
    nom: "Fondamentaux Informatique & Réseaux",
    unite: "",
    description: "eBook illustré : systèmes, adressage, VLANs, diagnostic et bonnes pratiques.",
    prix: 8,
    ancienPrix: null,
    categorie: "ebooks",
    labelType: "eBook Illustré",
    icone: "💻",
    etiquette: "Nouveau",
    details: "eBook structuré par TCO Studio pour comprendre l'architecture des systèmes, la segmentation réseau et la méthode de dépannage.",
    encadreCle: "Méthode T.C.O : vérifie toujours la couche physique, l'adressage et la résolution avant de conclure.",
    chapitres: [
      { titre: "Chapitre 1 — Architecture & traitement", texte: "Comprendre le rôle du processeur, de la mémoire, du stockage et des protocoles de communication." },
      { titre: "Chapitre 2 — Segmentation & routage", texte: "Isoler les flux (comme les VLANs), définir les passerelles et contrôler la circulation des paquets." },
      { titre: "Chapitre 3 — Diagnostic & fiabilité", texte: "Isoler une panne étape par étape, documenter la configuration et sécuriser les sauvegardes." }
    ]
  },
  {
    id: 3,
    nom: "Focus, Discipline & Organisation",
    unite: "",
    description: "eBook illustré : planification hebdomadaire, classement et constance.",
    prix: 6,
    ancienPrix: 9,
    categorie: "ebooks",
    labelType: "eBook Illustré",
    icone: "📗",
    etiquette: "eBook",
    details: "eBook mis en page avec méthode de revue hebdomadaire et organisation des dossiers numériques.",
    encadreCle: "Règle T.C.O : limite-toi aux priorités essentielles de la semaine et clôture chaque session par une action concrète.",
    chapitres: [
      { titre: "Chapitre 1 — Trier l'essentiel", texte: "Distingue l'urgence bruyante de l'importance réelle pour ton projet et tes études." },
      { titre: "Chapitre 2 — Classer ses fichiers", texte: "Utilise une arborescence sobre et des noms de fichiers clairs pour tout retrouver immédiatement." },
      { titre: "Chapitre 3 — Tenir dans la durée", texte: "Installe un point fixe hebdomadaire pour ajuster ton rythme sans culpabilité." }
    ]
  },
  {
    id: 4,
    nom: "Guide Pratique : Lancer & Structurer",
    unite: "",
    description: "Livre complet pour bâtir et organiser un projet durable.",
    prix: 14,
    ancienPrix: 18,
    categorie: "livres",
    labelType: "Livre",
    icone: "📖",
    etiquette: "Livre",
    details: "Ouvrage dédié à la structuration de projet, la relation client et le suivi opérationnel.",
    chapitres: []
  },
  {
    id: 5,
    nom: "Manuel Gestion & Croissance TCO",
    unite: "",
    description: "Livre de référence pour piloter son activité étape par étape.",
    prix: 12,
    ancienPrix: null,
    categorie: "livres",
    labelType: "Livre",
    icone: "📚",
    etiquette: "Édition TCO",
    details: "Un livre pratique pour organiser ses offres, suivre ses engagements et faire évoluer ses projets.",
    chapitres: []
  },
  {
    id: 6,
    nom: "Calculatrice Pro & Convertisseur",
    unite: "",
    description: "Application rapide pour calculs et conversions du quotidien.",
    prix: 5,
    ancienPrix: 7,
    categorie: "logiciels",
    labelType: "Application",
    icone: "🧮",
    etiquette: "Outil",
    details: "Application web légère et rapide utilisable sur ordinateur comme sur mobile.",
    chapitres: []
  },
  {
    id: 7,
    nom: "Gestion Budget & Trésorerie",
    unite: "",
    description: "Logiciel simple pour suivre revenus, dépenses et marges.",
    prix: 9,
    ancienPrix: null,
    categorie: "logiciels",
    labelType: "Logiciel",
    icone: "💰",
    etiquette: "Nouveau",
    details: "Outil de suivi budgétaire conçu pour garder une vision nette de ses entrées et sorties.",
    chapitres: []
  },
  {
    id: 8,
    nom: "Espace Travail & Réunion – Kigali",
    unite: "/ jour",
    description: "Location d'espace ou poste équipé à Gisozi.",
    prix: 15,
    ancienPrix: null,
    categorie: "locations",
    labelType: "Location",
    icone: "🏢",
    etiquette: "Location",
    details: "Offre de location à la journée pour travailler, préparer un projet ou recevoir un rendez-vous.",
    chapitres: []
  },
  {
    id: 9,
    nom: "Pack Équipement & Créneau Studio",
    unite: "/ session",
    description: "Location de créneau et matériel dédié projet / création.",
    prix: 25,
    ancienPrix: 30,
    categorie: "locations",
    labelType: "Location",
    icone: "🎛️",
    etiquette: "Dispo",
    details: "Réservation de créneau et matériel pour sessions de travail, présentations ou démonstrations.",
    chapitres: []
  }
];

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
};

// Colle ici ton Client ID REST PayPal (public) pour activer les boutons SDK PayPal.
const PAYPAL_CLIENT_ID = "";

const CLES = {
  panier: "tco-hub-panier",
  favoris: "tco-hub-favoris",
  theme: "tco-hub-theme",
  achats: "tco-hub-achats"
};

function lire(cle, defaut) {
  try {
    const val = localStorage.getItem(cle);
    return val !== null ? JSON.parse(val) : defaut;
  } catch (e) {
    return defaut;
  }
}

function ecrire(cle, valeur) {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur));
  } catch (e) {}
}

function trouverProduit(id) {
  return PRODUITS.find(function (p) { return p.id === id; });
}

function formaterPrix(n) {
  return n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 0 });
}

function prixHtml(p) {
  const unite = p.unite ? `<small> ${p.unite}</small>` : "";
  if (!p.ancienPrix) return `${formaterPrix(p.prix)}${unite}`;
  return `<s class="ancien-prix">${formaterPrix(p.ancienPrix)}</s> ${formaterPrix(p.prix)}${unite}`;
}

function estDebloque(id) {
  return achetes.includes(id);
}

function exporterEbookHtml(p) {
  const chapitresHtml = (p.chapitres || []).map(function (c) {
    return `<section style="margin-bottom:18px;padding:14px;border:1px solid #dbe4f0;border-radius:10px;">
      <h2 style="margin:0 0 6px;font-size:1.05rem;color:#1d5eff;">${c.titre}</h2>
      <p style="margin:0;line-height:1.6;">${c.texte}</p>
    </section>`;
  }).join("");

  const htmlDoc = `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>${p.nom} – ${MARCHAND_TCO.nomEntreprise}</title></head><body style="font-family:Arial,sans-serif;max-width:740px;margin:32px auto;padding:24px;color:#0f1c33;">
    <div style="background:#091e42;color:#fff;padding:20px;border-radius:12px;margin-bottom:20px;">
      <div style="font-size:0.8rem;opacity:0.85;">${MARCHAND_TCO.nomEntreprise} • ${MARCHAND_TCO.editeur} (${MARCHAND_TCO.signature})</div>
      <h1 style="margin:8px 0 4px;">${p.nom}</h1>
      <p style="margin:0;opacity:0.9;">${p.details}</p>
    </div>
    ${chapitresHtml}
    <div style="background:#f0f9ff;border-left:4px solid #0ea5e9;padding:12px 14px;border-radius:8px;">${p.encadreCle || ""}</div>
  </body></html>`;

  const blob = new Blob([htmlDoc], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = p.nom.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-tco-studio.html";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}

let panier = lire(CLES.panier, []);
let favoris = lire(CLES.favoris, []);
let achetes = lire(CLES.achats, []);
let filtreActif = "tous";
let texteRecherche = "";
let tri = "defaut";

if (!Array.isArray(panier)) panier = [];
if (!Array.isArray(favoris)) favoris = [];
if (!Array.isArray(achetes)) achetes = [];
panier = panier.filter(function (l) { return trouverProduit(l.id) && l.quantite > 0; });

const catalogue = document.getElementById("catalogue");
const aucunResultat = document.getElementById("aucun-resultat");
const champRecherche = document.getElementById("recherche-produit");
const zoneFiltres = document.getElementById("filtres");
const listePanier = document.getElementById("liste-panier");
const nombrePanier = document.getElementById("nombre-panier");
const totalPanier = document.getElementById("total-panier");
const boutonVider = document.getElementById("bouton-vider");
const boutonValiderCommande = document.getElementById("bouton-valider-commande");
const boutonCommanderMail = document.getElementById("bouton-commander-mail");
const boutonCommanderWa = document.getElementById("bouton-commander-wa");
const clientNom = document.getElementById("client-nom");
const clientEmail = document.getElementById("client-email");
const clientNote = document.getElementById("client-note");
const selectTri = document.getElementById("tri-produits");
const dialogue = document.getElementById("fenetre-produit");
const zonePaypal = document.getElementById("zone-paypal");
const telechargements = document.getElementById("telechargements");
const messageCommande = document.getElementById("message-commande");
const boutonTheme = document.getElementById("bouton-theme");
const burger = document.getElementById("burger");
const liensMenu = document.getElementById("liens-menu");

function afficherProduits() {
  if (!catalogue) return;
  const q = texteRecherche.trim().toLowerCase();

  const liste = PRODUITS.filter(function (p) {
    let okCat = false;
    if (filtreActif === "tous") okCat = true;
    else if (filtreActif === "favoris") okCat = favoris.includes(p.id);
    else okCat = p.categorie === filtreActif;

    const okTexte = (p.nom + " " + p.description + " " + p.labelType).toLowerCase().includes(q);
    return okCat && okTexte;
  });

  if (tri === "prix-asc") liste.sort(function (a, b) { return a.prix - b.prix; });
  if (tri === "prix-desc") liste.sort(function (a, b) { return b.prix - a.prix; });

  if (aucunResultat) aucunResultat.hidden = liste.length > 0;

  catalogue.innerHTML = liste.map(function (p) {
    const estFav = favoris.includes(p.id);
    const badge = p.ancienPrix ? "-" + Math.round(100 - (p.prix / p.ancienPrix) * 100) + " %" : p.etiquette;
    const actionLabel = p.categorie === "locations" ? "Réserver" : "Ajouter au panier";

    return `
      <article class="carte">
        <div class="couverture cat-${p.categorie}">
          <span aria-hidden="true">${p.icone}</span>
          ${badge ? `<span class="etiquette">${badge}</span>` : ""}
          <button type="button" class="favori ${estFav ? "actif" : ""}"
                  data-action="favori" data-id="${p.id}" aria-pressed="${estFav}"
                  aria-label="${estFav ? "Retirer des favoris" : "Ajouter aux favoris"} : ${p.nom}">
            ${estFav ? "★" : "☆"}
          </button>
        </div>
        <div class="carte-corps">
          <span class="type-tag">${p.labelType}</span>
          <h3><button type="button" class="lien-titre" data-action="details" data-id="${p.id}">${p.nom}</button></h3>
          <p class="description">${p.description}</p>
          <div class="carte-bas">
            <span class="prix">${prixHtml(p)}</span>
            <button type="button" class="bouton" data-action="ajouter" data-id="${p.id}">${actionLabel}</button>
          </div>
        </div>
      </article>`;
  }).join("");
}

function calculerTotal() {
  return panier.reduce(function (somme, l) {
    const p = trouverProduit(l.id);
    return somme + (p ? p.prix * l.quantite : 0);
  }, 0);
}

function ajouterAuPanier(id) {
  if (!trouverProduit(id)) return;
  const ligne = panier.find(function (l) { return l.id === id; });
  if (ligne) ligne.quantite += 1;
  else panier.push({ id: id, quantite: 1 });
  mettreAJourPanier();
}

function changerQuantite(id, diff) {
  const ligne = panier.find(function (l) { return l.id === id; });
  if (!ligne) return;
  ligne.quantite += diff;
  panier = panier.filter(function (l) { return l.quantite > 0; });
  mettreAJourPanier();
}

function supprimerDuPanier(id) {
  panier = panier.filter(function (l) { return l.id !== id; });
  mettreAJourPanier();
}

function mettreAJourLienCommande() {
  const lignes = panier.map(function (l) {
    const p = trouverProduit(l.id);
    return "- [" + p.labelType + "] " + p.nom + " x" + l.quantite + " (" + formaterPrix(p.prix * l.quantite) + ")";
  }).join("\n");

  const nomClient = (clientNom && clientNom.value.trim()) || "Non renseigné";
  const emailClient = (clientEmail && clientEmail.value.trim()) || "Non renseigné";
  const noteClient = (clientNote && clientNote.value.trim()) || "Aucune précision";

  const texteCommande =
    "Bonjour " + MARCHAND_TCO.editeur + " (" + MARCHAND_TCO.signature + "),\n\n" +
    "Client : " + nomClient + " (" + emailClient + ")\n" +
    "Précision : " + noteClient + "\n\n" +
    "Articles / Réservations :\n" + (lignes || "Aucun article") + "\n" +
    "Total : " + formaterPrix(calculerTotal()) + "\n" +
    "Compte PayPal : " + MARCHAND_TCO.paypalMerchantId + " (" + MARCHAND_TCO.paypalEmail + ")";

  if (boutonCommanderMail) {
    if (panier.length === 0) {
      boutonCommanderMail.href = "#catalogue-section";
    } else {
      const sujet = encodeURIComponent("Commande " + MARCHAND_TCO.nomEntreprise + " (" + MARCHAND_TCO.signature + ")");
      boutonCommanderMail.href = "mailto:" + MARCHAND_TCO.contactEmail + "?subject=" + sujet + "&body=" + encodeURIComponent(texteCommande);
    }
  }

  if (boutonCommanderWa) {
    const waNum = MARCHAND_TCO.telephone.replace(/[^0-9]/g, "");
    boutonCommanderWa.href = "https://wa.me/" + waNum + "?text=" + encodeURIComponent(texteCommande);
  }
}

function mettreAJourPanier() {
  ecrire(CLES.panier, panier);
  if (messageCommande) messageCommande.textContent = "";
  afficherPanier();
  mettreAJourLienCommande();
}

function afficherPanier() {
  let total = 0;
  let qteTotale = 0;

  if (listePanier) {
    if (panier.length === 0) {
      listePanier.innerHTML = `<p class="panier-vide">Ton panier est vide. <a href="#catalogue-section">Parcourir le catalogue</a></p>`;
    } else {
      listePanier.innerHTML = panier.map(function (ligne) {
        const p = trouverProduit(ligne.id);
        total += p.prix * ligne.quantite;
        qteTotale += ligne.quantite;
        return `
          <div class="ligne">
            <div>
              <strong>${p.nom} <small style="display:inline;color:var(--cyan);">(${p.labelType})</small></strong>
              <small>${formaterPrix(p.prix)}${p.unite} × ${ligne.quantite}</small>
            </div>
            <div class="ligne-actions">
              <button type="button" data-action="moins" data-id="${p.id}" aria-label="Retirer 1 : ${p.nom}">−</button>
              <span>${ligne.quantite}</span>
              <button type="button" data-action="plus" data-id="${p.id}" aria-label="Ajouter 1 : ${p.nom}">+</button>
              <button type="button" class="supprimer" data-action="supprimer" data-id="${p.id}">Supprimer</button>
            </div>
          </div>`;
      }).join("");
    }
  } else {
    panier.forEach(function (ligne) {
      const p = trouverProduit(ligne.id);
      total += p.prix * ligne.quantite;
      qteTotale += ligne.quantite;
    });
  }

  if (nombrePanier) nombrePanier.textContent = qteTotale;
  if (totalPanier) totalPanier.textContent = formaterPrix(total);
  if (boutonVider) boutonVider.disabled = panier.length === 0;
  if (boutonValiderCommande) boutonValiderCommande.disabled = panier.length === 0;
  if (zonePaypal) zonePaypal.hidden = panier.length === 0;
}

function basculerFavori(id) {
  if (favoris.includes(id)) favoris = favoris.filter(function (f) { return f !== id; });
  else favoris.push(id);
  ecrire(CLES.favoris, favoris);
  afficherProduits();
}

function appliquerTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (boutonTheme) {
    boutonTheme.textContent = theme === "sombre" ? "☀️" : "🌙";
    boutonTheme.setAttribute("aria-label", theme === "sombre" ? "Activer le mode clair" : "Activer le mode sombre");
  }
}

function renduLecteurEbook(p) {
  const chapitresHtml = (p.chapitres || []).map(function (c) {
    return `<div class="ebook-chapitre"><h4>${c.titre}</h4><p>${c.texte}</p></div>`;
  }).join("");

  return `
    <div class="ebook-livre">
      <div class="ebook-entete">
        <div>
          <span class="type-tag">Édition débloquée • ${MARCHAND_TCO.nomEntreprise}</span>
          <h3 style="margin:4px 0 0;">${p.nom}</h3>
          <small style="color:var(--texte-doux);">Par ${MARCHAND_TCO.editeur} (${MARCHAND_TCO.signature})</small>
        </div>
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="50" height="50" rx="14" fill="#1d5eff"/>
          <path d="M14 18H42M28 18V40" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="42" cy="39" r="6" fill="#0ea5e9"/>
        </svg>
      </div>
      ${chapitresHtml}
      ${p.encadreCle ? `<div class="ebook-encadre">${p.encadreCle}</div>` : ""}
      <div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:10px;">
        <button type="button" class="bouton" data-action="telecharger-ebook" data-id="${p.id}">Télécharger l'eBook (.html)</button>
      </div>
    </div>`;
}

function ouvrirDetails(id, modeLecteur) {
  const p = trouverProduit(id);
  const detailsContenu = document.getElementById("details-contenu");
  if (!p || !dialogue || !detailsContenu) return;

  if (modeLecteur && p.chapitres && p.chapitres.length > 0 && estDebloque(p.id)) {
    detailsContenu.innerHTML = renduLecteurEbook(p);
    if (!dialogue.open) dialogue.showModal();
    return;
  }

  const statutEbook = p.chapitres && p.chapitres.length > 0
    ? (estDebloque(p.id)
        ? `<button type="button" class="bouton bouton-contour" data-action="lire-ebook" data-id="${p.id}">Ouvrir l'eBook débloqué</button>`
        : `<p class="message-commande">🔒 eBook mis en page inclus : ajoute-le au panier et valide la commande pour débloquer la lecture et le téléchargement.</p>`)
    : "";

  detailsContenu.innerHTML = `
    <div class="couverture cat-${p.categorie}"><span aria-hidden="true">${p.icone}</span></div>
    <span class="type-tag">${p.labelType}</span>
    <h3>${p.nom}</h3>
    <p>${p.details}</p>
    <p class="prix">${prixHtml(p)}</p>
    ${statutEbook}
    <div style="margin-top:14px;">
      <button type="button" class="bouton" data-action="ajouter-details" data-id="${p.id}">Ajouter au panier</button>
    </div>`;
  if (!dialogue.open) dialogue.showModal();
}

function chargerPayPal() {
  if (!zonePaypal) return;
  if (!PAYPAL_CLIENT_ID) {
    zonePaypal.innerHTML = `<p class="message-commande">Compte PayPal : <code>${MARCHAND_TCO.paypalMerchantId}</code> (<code>${MARCHAND_TCO.paypalEmail}</code>). Ajoute ton <code>PAYPAL_CLIENT_ID</code> dans <code>script.js</code> pour activer le bouton PayPal, ou utilise <strong>Valider &amp; Débloquer mes achats</strong> / <strong>Commander par email</strong>.</p>`;
    return;
  }
  const script = document.createElement("script");
  script.src = "https://www.paypal.com/sdk/js?client-id=" + encodeURIComponent(PAYPAL_CLIENT_ID) + "&currency=EUR";
  script.onload = afficherBoutonsPayPal;
  script.onerror = function () {
    if (messageCommande) messageCommande.textContent = "Impossible de charger PayPal. Contacte " + MARCHAND_TCO.contactEmail + ".";
  };
  document.head.appendChild(script);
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
}

function terminerCommande() {
  const nomClient = (clientNom && clientNom.value.trim()) || "Client";
  const noteClient = (clientNote && clientNote.value.trim()) || "";
  panier.forEach(function (l) {
    if (!achetes.includes(l.id)) achetes.push(l.id);
  });
  ecrire(CLES.achats, achetes);
  panier = [];
  mettreAJourPanier();
  if (messageCommande) {
    messageCommande.textContent = "Commande validée pour " + nomClient + (noteClient ? " (" + noteClient + ")" : "") + ". Tes accès débloqués sont ci-dessous.";
  }
  afficherAchats();
}

function afficherAchats() {
  if (!telechargements) return;
  if (achetes.length === 0) {
    telechargements.innerHTML = "";
    return;
  }
  telechargements.innerHTML = `
    <h3>Mes achats débloqués</h3>
    <ul>${achetes.map(function (id) {
      const p = trouverProduit(id);
      if (!p) return "";
      if (p.chapitres && p.chapitres.length > 0) {
        return `<li><strong>${p.nom}</strong> — <button type="button" data-action="lire-ebook" data-id="${p.id}">Lire mis en page</button> • <button type="button" data-action="telecharger-ebook" data-id="${p.id}">Télécharger (.html)</button></li>`;
      }
      return `<li><strong>${p.nom} (${p.labelType})</strong> — Suivi via ${MARCHAND_TCO.contactEmail} / ${MARCHAND_TCO.telephone}</li>`;
    }).join("")}</ul>`;
}

if (catalogue) {
  catalogue.addEventListener("click", function (e) {
    const bouton = e.target.closest("[data-action]");
    if (!bouton) return;
    const id = Number(bouton.dataset.id);

    if (bouton.dataset.action === "ajouter") {
      ajouterAuPanier(id);
      const txt = bouton.textContent;
      bouton.textContent = "Ajouté ✓";
      setTimeout(function () { bouton.textContent = txt; }, 1200);
    }
    if (bouton.dataset.action === "favori") basculerFavori(id);
    if (bouton.dataset.action === "details") ouvrirDetails(id, false);
  });
}

if (listePanier) {
  listePanier.addEventListener("click", function (e) {
    const bouton = e.target.closest("[data-action]");
    if (!bouton) return;
    const id = Number(bouton.dataset.id);

    if (bouton.dataset.action === "plus") changerQuantite(id, 1);
    if (bouton.dataset.action === "moins") changerQuantite(id, -1);
    if (bouton.dataset.action === "supprimer") supprimerDuPanier(id);
  });
}

if (telechargements) {
  telechargements.addEventListener("click", function (e) {
    const bouton = e.target.closest("[data-action]");
    if (!bouton) return;
    const p = trouverProduit(Number(bouton.dataset.id));
    if (!p) return;
    if (bouton.dataset.action === "lire-ebook") ouvrirDetails(p.id, true);
    if (bouton.dataset.action === "telecharger-ebook") exporterEbookHtml(p);
  });
}

if (boutonValiderCommande) {
  boutonValiderCommande.addEventListener("click", function () {
    if (panier.length === 0) return;
    terminerCommande();
  });
}

[clientNom, clientEmail, clientNote].forEach(function (champ) {
  if (champ) champ.addEventListener("input", mettreAJourLienCommande);
});

if (boutonVider) {
  boutonVider.addEventListener("click", function () {
    panier = [];
    mettreAJourPanier();
  });
}

if (selectTri) {
  selectTri.addEventListener("change", function () {
    tri = selectTri.value;
    afficherProduits();
  });
}

if (dialogue) {
  dialogue.addEventListener("click", function (e) {
    if (e.target === dialogue) dialogue.close();
    const btnAjouter = e.target.closest("[data-action='ajouter-details']");
    if (btnAjouter) {
      ajouterAuPanier(Number(btnAjouter.dataset.id));
      dialogue.close();
    }
    const btnLire = e.target.closest("[data-action='lire-ebook']");
    if (btnLire) {
      ouvrirDetails(Number(btnLire.dataset.id), true);
    }
    const btnDl = e.target.closest("[data-action='telecharger-ebook']");
    if (btnDl) {
      const p = trouverProduit(Number(btnDl.dataset.id));
      if (p) exporterEbookHtml(p);
    }
  });
}

if (champRecherche) {
  champRecherche.addEventListener("input", function () {
    texteRecherche = champRecherche.value;
    afficherProduits();
  });
}

if (zoneFiltres) {
  zoneFiltres.addEventListener("click", function (e) {
    const bouton = e.target.closest("[data-filtre]");
    if (!bouton) return;
    filtreActif = bouton.dataset.filtre;
    zoneFiltres.querySelectorAll(".filtre").forEach(function (b) {
      b.classList.toggle("actif", b === bouton);
    });
    afficherProduits();
  });
}

if (boutonTheme) {
  boutonTheme.addEventListener("click", function () {
    const nouveau = document.documentElement.dataset.theme === "sombre" ? "clair" : "sombre";
    appliquerTheme(nouveau);
    ecrire(CLES.theme, nouveau);
  });
}

if (burger && liensMenu) {
  burger.addEventListener("click", function () {
    const ouvert = liensMenu.classList.toggle("ouvert");
    burger.setAttribute("aria-expanded", ouvert);
    burger.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
  });

  liensMenu.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      liensMenu.classList.remove("ouvert");
      burger.setAttribute("aria-expanded", "false");
    }
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./sw.js").catch(function () {});
  });
}

let deferredPrompt = null;
const boutonInstaller = document.getElementById("bouton-installer");

window.addEventListener("beforeinstallprompt", function (e) {
  e.preventDefault();
  deferredPrompt = e;
  if (boutonInstaller) boutonInstaller.hidden = false;
});

if (boutonInstaller) {
  boutonInstaller.addEventListener("click", async function () {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    boutonInstaller.hidden = true;
  });
}

window.addEventListener("appinstalled", function () {
  if (boutonInstaller) boutonInstaller.hidden = true;
});

const themeEnregistre = lire(CLES.theme, null);
const themeSysteme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "sombre" : "clair";
appliquerTheme(themeEnregistre || themeSysteme);

const elAnnee = document.getElementById("annee");
if (elAnnee) elAnnee.textContent = new Date().getFullYear();

afficherProduits();
afficherPanier();
mettreAJourLienCommande();
afficherAchats();
chargerPayPal();

const boutonHaut = document.getElementById("retour-haut");
if (boutonHaut) {
  window.addEventListener("scroll", function () {
    boutonHaut.classList.toggle("visible", window.scrollY > 600);
  });
}
