"use strict";

// =====================================
// 1. CATALOGUE (eBooks créés, Livres, Logiciels & Locations)
// =====================================
const PRODUITS = [
  {
    id: 1,
    nom: "Entreprendre de Zéro à Client (eBook)",
    unite: "",
    description: "Passer d'une idée concrète à tes premiers clients avec méthode.",
    prix: 5,
    ancienPrix: 8,
    categorie: "ebooks",
    labelType: "eBook",
    icone: "📘",
    etiquette: "Populaire",
    details: "eBook TCO Studio : valider un besoin réel, construire une offre claire, fixer un prix juste et prospecter efficacement.",
    contenuEbook: "CHAPITRE 1 — PARTIR D'UN PROBLÈME RÉEL\nObserve ce que les gens cherchent à résoudre chaque jour plutôt que de deviner.\n\nCHAPITRE 2 — CONSTRUIRE UNE OFFRE CLAIRE\nDéfinis exactement ce que tu livres, en combien de temps et pour quel résultat.\n\nCHAPITRE 3 — PREMIERS CLIENTS & SUIVI\nPropose ton offre simplement, recueille les retours et améliore chaque version."
  },
  {
    id: 2,
    nom: "Fondamentaux Informatique & Réseaux (eBook)",
    unite: "",
    description: "Comprendre systèmes, réseaux, IP, DNS et logique numérique.",
    prix: 8,
    ancienPrix: null,
    categorie: "ebooks",
    labelType: "eBook",
    icone: "💻",
    etiquette: "Nouveau",
    details: "eBook TCO Studio : comprendre comment communiquent les machines, comment fonctionne le web et structurer ses bases techniques.",
    contenuEbook: "CHAPITRE 1 — ARCHITECTURE & DONNÉES\nComment un appareil stocke, traite et transmet l'information.\n\nCHAPITRE 2 — RÉSEAUX, ROUTAGE & VLANs\nComprendre les adresses, passerelles, sous-réseaux et segmentation.\n\nCHAPITRE 3 — BONNES PRATIQUES\nSauvegardes, sécurité de base et méthode de diagnostic pas à pas."
  },
  {
    id: 3,
    nom: "Organisation, Focus & Exécution (eBook)",
    unite: "",
    description: "Structurer ses projets, ses fichiers et son rythme de travail.",
    prix: 6,
    ancienPrix: 9,
    categorie: "ebooks",
    labelType: "eBook",
    icone: "📗",
    etiquette: "eBook",
    details: "eBook TCO Studio : transformer des objectifs ambitieux en tâches simples et mesurables chaque semaine.",
    contenuEbook: "CHAPITRE 1 — CLARIFIER SES PRIORITÉS\nChoisis 1 à 2 objectifs majeurs par période pour éviter l'éparpillement.\n\nCHAPITRE 2 — SYSTÈME DE NOTES & FICHIERS\nClasse tes documents de façon logique pour retrouver tout en quelques secondes.\n\nCHAPITRE 3 — REVUE HEBDOMADAIRE\nFais le point chaque semaine sur ce qui a avancé et ce qu'il faut ajuster."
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
    contenuEbook: ""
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
    contenuEbook: ""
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
    contenuEbook: ""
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
    contenuEbook: ""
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
    contenuEbook: ""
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
    contenuEbook: ""
  }
];

// =====================================
// 2. IDENTITÉ & PAYPAL
// =====================================
const MARCHAND_TCO = {
  nomEntreprise: "TCO Digital Hub / TCO Studio",
  editeur: "TCHIBINDA CHRISLAIN OLSEN",
  signature: "T.C.O",
  paypalMerchantId: "#CBWCJUQ5KN9TU",
  paypalEmail: "tchibinda.christ@gmail.com",
  contactEmail: "cholsen62@gmail.com",
  telephone: "+250796144304",
  adresse: "Kigali, Gisozi, Kibanza 0000, RWANDA",
  releveBancaire: "TCODIGITALH",
  instagram: "https://www.instagram.com/kryslainritch/"
};

// Colle ici ton Client ID REST PayPal (public) quand tu souhaites afficher les boutons SDK PayPal.
const PAYPAL_CLIENT_ID = "";

const CLES = {
  panier: "tco-hub-panier",
  favoris: "tco-hub-favoris",
  theme: "tco-hub-theme",
  achats: "tco-hub-achats"
};

// =====================================
// 3. OUTILS
// =====================================
function lire(cle, defaut) {
  try {
    const val = localStorage.getItem(cle);
    return val ? JSON.parse(val) : defaut;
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

function telechargerEbookFichier(p) {
  const texte = `${p.nom}\nÉditeur : ${MARCHAND_TCO.editeur} (${MARCHAND_TCO.signature})\nPlateforme : ${MARCHAND_TCO.nomEntreprise}\n\n${p.details}\n\n----------------------------------------\n\n${p.contenuEbook}`;
  const blob = new Blob([texte], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const lien = document.createElement("a");
  lien.href = url;
  lien.download = p.nom.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".txt";
  document.body.appendChild(lien);
  lien.click();
  lien.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}

// =====================================
// 4. ÉTAT & DOM
// =====================================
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

// =====================================
// 5. AFFICHAGE CATALOGUE
// =====================================
function afficherProduits() {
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

  aucunResultat.hidden = liste.length > 0;

  catalogue.innerHTML = liste.map(function (p) {
    const estFav = favoris.includes(p.id);
    const badge = p.ancienPrix ? "-" + Math.round(100 - (p.prix / p.ancienPrix) * 100) + " %" : p.etiquette;
    const actionLabel = p.categorie === "locations" ? "Réserver" : "Ajouter";
    const boutonEbook = p.contenuEbook
      ? `<button type="button" class="bouton bouton-contour bouton-petit" data-action="lire-ebook" data-id="${p.id}">Lire / Télécharger</button>`
      : "";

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
            <div class="carte-prix-ligne">
              <span class="prix">${prixHtml(p)}</span>
            </div>
            <div class="carte-actions">
              <button type="button" class="bouton bouton-petit" data-action="ajouter" data-id="${p.id}">${actionLabel}</button>
              ${boutonEbook}
            </div>
          </div>
        </div>
      </article>`;
  }).join("");
}

// =====================================
// 6. PANIER & COMMANDE
// =====================================
function calculerTotal() {
  return panier.reduce(function (somme, l) { return somme + trouverProduit(l.id).prix * l.quantite; }, 0);
}

function ajouterAuPanier(id) {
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
  if (!boutonCommanderMail) return;
  if (panier.length === 0) {
    boutonCommanderMail.href = "#catalogue-section";
    return;
  }
  const lignes = panier.map(function (l) {
    const p = trouverProduit(l.id);
    return "- [" + p.labelType + "] " + p.nom + " x" + l.quantite + " (" + formaterPrix(p.prix * l.quantite) + ")";
  }).join("\n");

  const nomClient = (clientNom && clientNom.value.trim()) || "Non renseigné";
  const emailClient = (clientEmail && clientEmail.value.trim()) || "Non renseigné";
  const noteClient = (clientNote && clientNote.value.trim()) || "Aucune précision";

  const sujet = encodeURIComponent("Commande " + MARCHAND_TCO.nomEntreprise + " (" + MARCHAND_TCO.signature + ")");
  const corps = encodeURIComponent(
    "Bonjour " + MARCHAND_TCO.editeur + " (" + MARCHAND_TCO.signature + "),\n\n" +
    "Client : " + nomClient + " (" + emailClient + ")\n" +
    "Précision : " + noteClient + "\n\n" +
    "Articles / Réservations :\n" + lignes + "\n" +
    "Total : " + formaterPrix(calculerTotal()) + "\n" +
    "Compte PayPal : " + MARCHAND_TCO.paypalMerchantId + " (" + MARCHAND_TCO.paypalEmail + ")"
  );
  boutonCommanderMail.href = "mailto:" + MARCHAND_TCO.contactEmail + "?subject=" + sujet + "&body=" + corps;
}

function mettreAJourPanier() {
  ecrire(CLES.panier, panier);
  messageCommande.textContent = "";
  afficherPanier();
  mettreAJourLienCommande();
}

function afficherPanier() {
  let total = 0;
  let qteTotale = 0;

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

  nombrePanier.textContent = qteTotale;
  totalPanier.textContent = formaterPrix(total);
  boutonVider.disabled = panier.length === 0;
  if (boutonValiderCommande) boutonValiderCommande.disabled = panier.length === 0;
  zonePaypal.hidden = panier.length === 0;
}

// =====================================
// 7. LECTEUR EBOOK, DÉTAILS, PAYPAL & ACCÈS
// =====================================
function basculerFavori(id) {
  if (favoris.includes(id)) favoris = favoris.filter(function (f) { return f !== id; });
  else favoris.push(id);
  ecrire(CLES.favoris, favoris);
  afficherProduits();
}

function appliquerTheme(theme) {
  document.documentElement.dataset.theme = theme;
  boutonTheme.textContent = theme === "sombre" ? "☀️" : "🌙";
  boutonTheme.setAttribute("aria-label", theme === "sombre" ? "Activer le mode clair" : "Activer le mode sombre");
}

function ouvrirDetails(id, focusEbook) {
  const p = trouverProduit(id);
  if (!p) return;
  const blocEbook = p.contenuEbook
    ? `
      <div class="ebook-extrait">
        <h4>Contenu de l'eBook — ${MARCHAND_TCO.nomEntreprise}</h4>
        <p>${p.contenuEbook}</p>
      </div>
      <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px;">
        <button type="button" class="bouton" data-action="telecharger-ebook" data-id="${p.id}">Télécharger l'eBook (.txt)</button>
        <button type="button" class="bouton bouton-contour" data-action="ajouter-details" data-id="${p.id}">Ajouter au panier</button>
      </div>`
    : `<div style="margin-top:14px;"><button type="button" class="bouton" data-action="ajouter-details" data-id="${p.id}">Ajouter au panier</button></div>`;

  document.getElementById("details-contenu").innerHTML = `
    <div class="couverture cat-${p.categorie}"><span aria-hidden="true">${p.icone}</span></div>
    <span class="type-tag">${p.labelType}</span>
    <h3>${p.nom}</h3>
    <p>${p.details}</p>
    <p class="prix">${prixHtml(p)}</p>
    ${blocEbook}`;
  dialogue.showModal();
  if (focusEbook) dialogue.scrollTop = 140;
}

function chargerPayPal() {
  if (!PAYPAL_CLIENT_ID) {
    zonePaypal.innerHTML = `<p class="message-commande">Compte PayPal : <code>${MARCHAND_TCO.paypalMerchantId}</code> (<code>${MARCHAND_TCO.paypalEmail}</code>). Ajoute ton <code>PAYPAL_CLIENT_ID</code> dans <code>script.js</code> pour afficher les boutons SDK PayPal, ou utilise <strong>Valider la commande</strong> / <strong>Commander par email</strong>.</p>`;
    return;
  }
  const script = document.createElement("script");
  script.src = "https://www.paypal.com/sdk/js?client-id=" + encodeURIComponent(PAYPAL_CLIENT_ID) + "&currency=EUR";
  script.onload = afficherBoutonsPayPal;
  script.onerror = function () {
    messageCommande.textContent = "Impossible de charger PayPal. Contacte " + MARCHAND_TCO.contactEmail + ".";
  };
  document.head.appendChild(script);
}

function afficherBoutonsPayPal() {
  paypal.Buttons({
    createOrder: function (data, actions) {
      return actions.order.create({
        purchase_units: [{
          description: MARCHAND_TCO.nomEntreprise + " (" + MARCHAND_TCO.paypalMerchantId + ")",
          amount: { currency_code: "EUR", value: calculerTotal().toFixed(2) }
        }]
      });
    },
    onApprove: function (data, actions) {
      return actions.order.capture().then(terminerCommande);
    },
    onError: function () {
      messageCommande.textContent = "Erreur de paiement PayPal. Support : " + MARCHAND_TCO.contactEmail;
    }
  }).render("#paypal-boutons");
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
  messageCommande.textContent = "Commande enregistrée pour " + nomClient + (noteClient ? " (" + noteClient + ")" : "") + ". Tes accès / téléchargements sont disponibles ci-dessous.";
  afficherAchats();
}

function afficherAchats() {
  if (achetes.length === 0) {
    telechargements.innerHTML = "";
    return;
  }
  telechargements.innerHTML = `
    <h3>Mes téléchargements &amp; suivis</h3>
    <ul>${achetes.map(function (id) {
      const p = trouverProduit(id);
      if (!p) return "";
      if (p.contenuEbook) {
        return `<li><strong>${p.nom}</strong> — <button type="button" data-action="lire-ebook" data-id="${p.id}">Lire</button> • <button type="button" data-action="telecharger-ebook" data-id="${p.id}">Télécharger (.txt)</button></li>`;
      }
      return `<li><strong>${p.nom} (${p.labelType})</strong> — Suivi via ${MARCHAND_TCO.contactEmail} / ${MARCHAND_TCO.telephone}</li>`;
    }).join("")}</ul>`;
}

// =====================================
// 8. ÉVÉNEMENTS, PWA & DÉMARRAGE
// =====================================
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
  if (bouton.dataset.action === "lire-ebook") ouvrirDetails(id, true);
});

listePanier.addEventListener("click", function (e) {
  const bouton = e.target.closest("[data-action]");
  if (!bouton) return;
  const id = Number(bouton.dataset.id);

  if (bouton.dataset.action === "plus") changerQuantite(id, 1);
  if (bouton.dataset.action === "moins") changerQuantite(id, -1);
  if (bouton.dataset.action === "supprimer") supprimerDuPanier(id);
});

telechargements.addEventListener("click", function (e) {
  const bouton = e.target.closest("[data-action]");
  if (!bouton) return;
  const p = trouverProduit(Number(bouton.dataset.id));
  if (!p) return;
  if (bouton.dataset.action === "lire-ebook") ouvrirDetails(p.id, true);
  if (bouton.dataset.action === "telecharger-ebook") telechargerEbookFichier(p);
});

if (boutonValiderCommande) {
  boutonValiderCommande.addEventListener("click", function () {
    if (panier.length === 0) return;
    terminerCommande();
  });
}

[clientNom, clientEmail, clientNote].forEach(function (champ) {
  if (champ) champ.addEventListener("input", mettreAJourLienCommande);
});

boutonVider.addEventListener("click", function () {
  panier = [];
  mettreAJourPanier();
});

selectTri.addEventListener("change", function () {
  tri = selectTri.value;
  afficherProduits();
});

dialogue.addEventListener("click", function (e) {
  if (e.target === dialogue) dialogue.close();
  const btnAjouter = e.target.closest("[data-action='ajouter-details']");
  if (btnAjouter) {
    ajouterAuPanier(Number(btnAjouter.dataset.id));
    dialogue.close();
  }
  const btnDl = e.target.closest("[data-action='telecharger-ebook']");
  if (btnDl) {
    const p = trouverProduit(Number(btnDl.dataset.id));
    if (p) telechargerEbookFichier(p);
  }
});

champRecherche.addEventListener("input", function () {
  texteRecherche = champRecherche.value;
  afficherProduits();
});

zoneFiltres.addEventListener("click", function (e) {
  const bouton = e.target.closest("[data-filtre]");
  if (!bouton) return;
  filtreActif = bouton.dataset.filtre;
  zoneFiltres.querySelectorAll(".filtre").forEach(function (b) {
    b.classList.toggle("actif", b === bouton);
  });
  afficherProduits();
});

boutonTheme.addEventListener("click", function () {
  const nouveau = document.documentElement.dataset.theme === "sombre" ? "clair" : "sombre";
  appliquerTheme(nouveau);
  ecrire(CLES.theme, nouveau);
});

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
document.getElementById("annee").textContent = new Date().getFullYear();

afficherProduits();
afficherPanier();
mettreAJourLienCommande();
afficherAchats();
chargerPayPal();

const boutonHaut = document.getElementById("retour-haut");
window.addEventListener("scroll", function () {
  boutonHaut.classList.toggle("visible", window.scrollY > 600);
});
