"use strict";

// =====================================
// 1. DONNÉES PRODUITS & LOCATIONS
// =====================================
const PRODUITS = [
  { id: 1, nom: "Entreprendre de Zéro à Client", unite: "", description: "Passer de l'idée au premier client avec méthode.", prix: 5, ancienPrix: 8, categorie: "ebooks", labelType: "eBook", icone: "📘", etiquette: "Populaire", details: "eBook pratique TCO Studio : valider une idée, structurer son offre, fixer ses prix et signer ses premiers clients.", lien: "#" },
  { id: 2, nom: "Fondamentaux Informatique & Réseaux", unite: "", description: "Comprendre systèmes, réseaux et logique numérique.", prix: 8, ancienPrix: null, categorie: "ebooks", labelType: "eBook", icone: "💻", etiquette: "Nouveau", details: "eBook clair pour maîtriser les bases de l'informatique, l'architecture réseau et les premiers réflexes techniques.", lien: "#" },
  { id: 3, nom: "Guide Pratique : Lancer & Structurer", unite: "", description: "Édition imprimée / complète pour bâtir un projet.", prix: 14, ancienPrix: 18, categorie: "livres", labelType: "Livre", icone: "📖", etiquette: "Livre", details: "Livre complet couvrant la planification, l'organisation opérationnelle et le développement d'activité.", lien: "#" },
  { id: 4, nom: "Manuel Organisation & Exécution", unite: "", description: "Méthodes concrètes pour piloter ses projets.", prix: 12, ancienPrix: null, categorie: "livres", labelType: "Livre", icone: "📚", etiquette: "Édition TCO", details: "Un ouvrage de référence pour structurer son agenda, ses objectifs et sa régularité.", lien: "#" },
  { id: 5, nom: "Calculatrice Pro & Convertisseur", unite: "", description: "Application rapide pour calculs et conversions.", prix: 5, ancienPrix: 7, categorie: "logiciels", labelType: "Application", icone: "🧮", etiquette: "Outil", details: "Application web légère et réactive pour tes calculs quotidiens et conversions rapides.", lien: "#" },
  { id: 6, nom: "Gestion Budget & Trésorerie", unite: "", description: "Pilote revenus, charges et prévisions mensuelles.", prix: 9, ancienPrix: null, categorie: "logiciels", labelType: "Logiciel", icone: "💰", etiquette: "Nouveau", details: "Logiciel de suivi budgétaire pour visualiser tes entrées, sorties et marges sur chaque période.", lien: "#" },
  { id: 7, nom: "Espace Travail & Réunion – Kigali", unite: "/ jour", description: "Location de poste ou salle équipée à Gisozi.", prix: 15, ancienPrix: null, categorie: "locations", labelType: "Location", icone: "🏢", etiquette: "Location", details: "Offre de location à la journée (style réservation/annonce) pour sessions de travail, réunions ou rendez-vous.", lien: "#" },
  { id: 8, nom: "Pack Équipement & Studio Créatif", unite: "/ session", description: "Location de matériel et créneau dédié projet.", prix: 25, ancienPrix: 30, categorie: "locations", labelType: "Location", icone: "🎛️", etiquette: "Dispo", details: "Réservation de créneau et matériel dédié à la création de contenu, présentations ou démonstrations.", lien: "#" }
];

// =====================================
// 2. IDENTITÉ MARCHANDE & PAYPAL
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
  releveBancaire: "TCODIGITALH"
};

// Colle ici ton Client ID REST PayPal (public) pour activer le bouton officiel PayPal Buttons.
// L'identifiant de compte marchand #CBWCJUQ5KN9TU est déjà enregistré dans MARCHAND_TCO.
const PAYPAL_CLIENT_ID = "";

const CLES = {
  panier: "tco-hub-panier",
  favoris: "tco-hub-favoris",
  theme: "tco-hub-theme",
  achats: "tco-hub-achats"
};

// =====================================
// 3. STOCKAGE & FORMATAGE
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
const boutonCommanderMail = document.getElementById("bouton-commander-mail");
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
    const actionLabel = p.categorie === "locations" ? "Réserver / Ajouter" : "Ajouter au panier";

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

  const sujet = encodeURIComponent("Commande / Réservation " + MARCHAND_TCO.nomEntreprise + " (" + MARCHAND_TCO.signature + ")");
  const corps = encodeURIComponent(
    "Bonjour " + MARCHAND_TCO.editeur + " (" + MARCHAND_TCO.signature + "),\n\n" +
    "Voici ma sélection sur " + MARCHAND_TCO.nomEntreprise + " :\n" + lignes + "\n" +
    "Total estimé : " + formaterPrix(calculerTotal()) + "\n" +
    "Référence marchand PayPal : " + MARCHAND_TCO.paypalMerchantId + " (" + MARCHAND_TCO.paypalEmail + ")\n\n" +
    "Merci pour la confirmation."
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
  zonePaypal.hidden = panier.length === 0;
}

// =====================================
// 7. FAVORIS, THÈME, DÉTAILS & PAYPAL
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

function ouvrirDetails(id) {
  const p = trouverProduit(id);
  document.getElementById("details-contenu").innerHTML = `
    <div class="couverture cat-${p.categorie}"><span aria-hidden="true">${p.icone}</span></div>
    <span class="type-tag">${p.labelType}</span>
    <h3>${p.nom}</h3>
    <p>${p.details}</p>
    <p class="prix">${prixHtml(p)}</p>
    <button type="button" class="bouton" data-action="ajouter-details" data-id="${p.id}">Ajouter au panier</button>`;
  dialogue.showModal();
}

function chargerPayPal() {
  if (!PAYPAL_CLIENT_ID) {
    zonePaypal.innerHTML = `<p class="message-commande">Compte PayPal enregistré : <code>${MARCHAND_TCO.paypalMerchantId}</code> (<code>${MARCHAND_TCO.paypalEmail}</code>). Ajoute ton <code>PAYPAL_CLIENT_ID</code> dans <code>script.js</code> pour afficher le bouton PayPal interactif, ou clique sur <strong>Valider / Commander par email</strong>.</p>`;
    return;
  }
  const script = document.createElement("script");
  script.src = "https://www.paypal.com/sdk/js?client-id=" + encodeURIComponent(PAYPAL_CLIENT_ID) + "&currency=EUR";
  script.onload = afficherBoutonsPayPal;
  script.onerror = function () {
    messageCommande.textContent = "Impossible de charger le SDK PayPal. Contacte " + MARCHAND_TCO.contactEmail + ".";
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
  panier.forEach(function (l) {
    if (!achetes.includes(l.id)) achetes.push(l.id);
  });
  ecrire(CLES.achats, achetes);
  panier = [];
  mettreAJourPanier();
  messageCommande.textContent = "Commande enregistrée ! Retrouve ton récapitulatif / accès ci-dessous.";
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
      return p ? `<li><a href="${p.lien}" download>${p.nom} (${p.labelType})</a></li>` : "";
    }).join("")}</ul>`;
}

// =====================================
// 8. ÉVÉNEMENTS & DÉMARRAGE
// =====================================
catalogue.addEventListener("click", function (e) {
  const bouton = e.target.closest("[data-action]");
  if (!bouton) return;
  const id = Number(bouton.dataset.id);

  if (bouton.dataset.action === "ajouter") {
    ajouterAuPanier(id);
    const texteInit = bouton.textContent;
    bouton.textContent = "Ajouté ✓";
    setTimeout(function () { bouton.textContent = texteInit; }, 1200);
  }
  if (bouton.dataset.action === "favori") basculerFavori(id);
  if (bouton.dataset.action === "details") ouvrirDetails(id);
});

listePanier.addEventListener("click", function (e) {
  const bouton = e.target.closest("[data-action]");
  if (!bouton) return;
  const id = Number(bouton.dataset.id);

  if (bouton.dataset.action === "plus") changerQuantite(id, 1);
  if (bouton.dataset.action === "moins") changerQuantite(id, -1);
  if (bouton.dataset.action === "supprimer") supprimerDuPanier(id);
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
  const bouton = e.target.closest("[data-action='ajouter-details']");
  if (bouton) {
    ajouterAuPanier(Number(bouton.dataset.id));
    dialogue.close();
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

// =====================================
// 9. MODE APPLICATION (PWA & INSTALLATION)
// =====================================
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
