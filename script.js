"use strict";

// =====================================
// 1. DONNÉES : tous les produits sont ici, à un seul endroit
//    Pour ajouter un produit, copie une ligne et change les valeurs.
// =====================================
const PRODUITS = [
  { id: 1, nom: "Apprendre l'entrepreneuriat", description: "Apprends à créer ton propre business.",   prix: 5,  categorie: "business",     icone: "📘", etiquette: "Populaire", ancienPrix: 8, details: "Les bases pour passer de l'idée au premier client : trouver une idée, tester le marché et lancer une petite activité.", lien: "#" },
  { id: 2, nom: "Apprendre l'informatique",    description: "Découvre le monde de l'informatique.",     prix: 8,  categorie: "informatique", icone: "💻", etiquette: "Nouveau", details: "Un guide simple pour comprendre l'ordinateur, internet et les premiers pas en programmation.", lien: "#" },
  { id: 3, nom: "Créer son business",          description: "Apprends à développer ton entreprise.",    prix: 10, categorie: "business",     icone: "📈", etiquette: "", details: "Construire une offre, fixer ses prix et faire grandir son entreprise étape par étape.", lien: "#" },
  { id: 4, nom: "Calculatrice Pro",            description: "Une calculatrice simple et pratique.",     prix: 5,  categorie: "applications", icone: "🧮", etiquette: "", ancienPrix: 7, details: "Une calculatrice rapide pour tes calculs du quotidien, utilisable sur téléphone et ordinateur.", lien: "#" },
  { id: 5, nom: "Gestion Budget",              description: "Organise tes dépenses facilement.",        prix: 8,  categorie: "applications", icone: "💰", etiquette: "Nouveau", details: "Note tes revenus et tes dépenses pour voir où va ton argent chaque mois.", lien: "#" }
];

// Colle ici ton Client ID PayPal (il est public par nature). Ne mets JAMAIS ton "Secret" dans ce fichier.
const PAYPAL_CLIENT_ID = "";

const CLES = {
  panier: "digitalstore-panier",
  favoris: "digitalstore-favoris",
  theme: "digitalstore-theme"
};

// =====================================
// 2. OUTILS : lire / écrire dans le navigateur sans risque de plantage
// =====================================
function lire(cle, defaut) {
  try {
    const valeur = localStorage.getItem(cle);
    return valeur ? JSON.parse(valeur) : defaut;
  } catch (erreur) {
    return defaut;
  }
}

function ecrire(cle, valeur) {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur));
  } catch (erreur) {
    // Stockage indisponible : le site continue de fonctionner sans sauvegarde
  }
}

function trouverProduit(id) {
  return PRODUITS.find(function (p) { return p.id === id; });
}

function formaterPrix(nombre) {
  return nombre.toLocaleString("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 0 });
}

// =====================================
// 3. ÉTAT : ce que le site "retient"
// =====================================
let panier = lire(CLES.panier, []);
let favoris = lire(CLES.favoris, []);
let filtreActif = "tous";
let texteRecherche = "";
let tri = "defaut";
let premierAffichage = true;

// On nettoie les anciennes données invalides
if (!Array.isArray(panier)) panier = [];
if (!Array.isArray(favoris)) favoris = [];
panier = panier.filter(function (ligne) { return trouverProduit(ligne.id) && ligne.quantite > 0; });

// =====================================
// 4. ÉLÉMENTS DE LA PAGE
// =====================================
const catalogue = document.getElementById("catalogue");
const aucunResultat = document.getElementById("aucun-resultat");
const champRecherche = document.getElementById("recherche-produit");
const zoneFiltres = document.getElementById("filtres");
const listePanier = document.getElementById("liste-panier");
const nombrePanier = document.getElementById("nombre-panier");
const totalPanier = document.getElementById("total-panier");
const boutonVider = document.getElementById("bouton-vider");
const selectTri = document.getElementById("tri-produits");
const dialogue = document.getElementById("fenetre-produit");
const zonePaypal = document.getElementById("zone-paypal");
const telechargements = document.getElementById("telechargements");
const messageCommande = document.getElementById("message-commande");
const boutonTheme = document.getElementById("bouton-theme");
const burger = document.getElementById("burger");
const liensMenu = document.getElementById("liens-menu");

// =====================================
// 5. AFFICHER LES PRODUITS (recherche + filtre en même temps)
// =====================================
function afficherProduits() {
  const recherche = texteRecherche.trim().toLowerCase();

  const resultats = PRODUITS.filter(function (p) {
    let bonneCategorie;
    if (filtreActif === "tous") bonneCategorie = true;
    else if (filtreActif === "favoris") bonneCategorie = favoris.includes(p.id);
    else bonneCategorie = p.categorie === filtreActif;

    const bonTexte = (p.nom + " " + p.description).toLowerCase().includes(recherche);
    return bonneCategorie && bonTexte;
  });

  if (tri === "prix-asc") resultats.sort(function (a, b) { return a.prix - b.prix; });
  if (tri === "prix-desc") resultats.sort(function (a, b) { return b.prix - a.prix; });

  aucunResultat.hidden = resultats.length > 0;

  catalogue.innerHTML = resultats.map(function (p, i) {
    const estFavori = favoris.includes(p.id);
    const etiquette = p.ancienPrix ? "-" + Math.round(100 - (p.prix / p.ancienPrix) * 100) + " %" : p.etiquette;
    return `
      <article class="carte ${premierAffichage ? "entree" : ""}" style="--i:${i}">
        <div class="couverture cat-${p.categorie}">
          <span aria-hidden="true">${p.icone}</span>
          ${etiquette ? `<span class="etiquette">${etiquette}</span>` : ""}
          <button type="button" class="favori ${estFavori ? "actif" : ""}"
                  data-action="favori" data-id="${p.id}" aria-pressed="${estFavori}"
                  aria-label="${estFavori ? "Retirer des favoris" : "Ajouter aux favoris"} : ${p.nom}">
            ${estFavori ? "★" : "☆"}
          </button>
        </div>
        <div class="carte-corps">
          <h3><button type="button" class="lien-titre" data-action="details" data-id="${p.id}">${p.nom}</button></h3>
          <p class="description">${p.description}</p>
          <div class="carte-bas">
            <span class="prix">${prixHtml(p)}</span>
            <button type="button" class="bouton" data-action="ajouter" data-id="${p.id}">Ajouter au panier</button>
          </div>
        </div>
      </article>`;
  }).join("");

  premierAffichage = false;
}

// =====================================
// 6. PANIER
// =====================================
function ajouterAuPanier(id) {
  const ligne = panier.find(function (l) { return l.id === id; });
  if (ligne) ligne.quantite += 1;
  else panier.push({ id: id, quantite: 1 });
  mettreAJourPanier();
}

function changerQuantite(id, difference) {
  const ligne = panier.find(function (l) { return l.id === id; });
  if (!ligne) return;
  ligne.quantite += difference;
  panier = panier.filter(function (l) { return l.quantite > 0; });
  mettreAJourPanier();
}

function supprimerDuPanier(id) {
  panier = panier.filter(function (l) { return l.id !== id; });
  mettreAJourPanier();
}

function mettreAJourPanier() {
  ecrire(CLES.panier, panier);
  messageCommande.textContent = "";
  afficherPanier();
}

function afficherPanier() {
  let total = 0;
  let quantiteTotale = 0;

  if (panier.length === 0) {
    listePanier.innerHTML = `<p class="panier-vide">Ton panier est vide. <a href="#boutique">Parcourir la boutique</a></p>`;
  } else {
    listePanier.innerHTML = panier.map(function (ligne) {
      const p = trouverProduit(ligne.id);
      total += p.prix * ligne.quantite;
      quantiteTotale += ligne.quantite;
      return `
        <div class="ligne">
          <div>
            <strong>${p.nom}</strong>
            <small>${formaterPrix(p.prix)} × ${ligne.quantite}</small>
          </div>
          <div class="ligne-actions">
            <button type="button" data-action="moins" data-id="${p.id}" aria-label="Retirer un exemplaire : ${p.nom}">−</button>
            <span>${ligne.quantite}</span>
            <button type="button" data-action="plus" data-id="${p.id}" aria-label="Ajouter un exemplaire : ${p.nom}">+</button>
            <button type="button" class="supprimer" data-action="supprimer" data-id="${p.id}">Supprimer</button>
          </div>
        </div>`;
    }).join("");
  }

  nombrePanier.textContent = quantiteTotale;
  totalPanier.textContent = formaterPrix(total);
  boutonVider.disabled = panier.length === 0;
  zonePaypal.hidden = panier.length === 0;
}

// =====================================
// 7. FAVORIS
// =====================================
function basculerFavori(id) {
  if (favoris.includes(id)) favoris = favoris.filter(function (f) { return f !== id; });
  else favoris.push(id);
  ecrire(CLES.favoris, favoris);
  afficherProduits();
}

// =====================================
// 8. MODE SOMBRE
// =====================================
function appliquerTheme(theme) {
  document.documentElement.dataset.theme = theme;
  boutonTheme.textContent = theme === "sombre" ? "☀️" : "🌙";
  boutonTheme.setAttribute("aria-label", theme === "sombre" ? "Activer le mode clair" : "Activer le mode sombre");
}

// =====================================
// 9. ÉVÉNEMENTS : réagir aux clics et à la frappe
// =====================================
catalogue.addEventListener("click", function (e) {
  const bouton = e.target.closest("[data-action]");
  if (!bouton) return;
  const id = Number(bouton.dataset.id);

  if (bouton.dataset.action === "ajouter") {
    ajouterAuPanier(id);
    bouton.textContent = "Ajouté ✓";
    setTimeout(function () { bouton.textContent = "Ajouter au panier"; }, 1200);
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

// =====================================
// 10. PAGE DÉTAILS (fenêtre qui s'ouvre au clic sur le nom)
// =====================================
function prixHtml(p) {
  if (!p.ancienPrix) return formaterPrix(p.prix);
  return `<s class="ancien-prix">${formaterPrix(p.ancienPrix)}</s> ${formaterPrix(p.prix)}`;
}

function ouvrirDetails(id) {
  const p = trouverProduit(id);
  document.getElementById("details-contenu").innerHTML = `
    <div class="couverture cat-${p.categorie}"><span aria-hidden="true">${p.icone}</span></div>
    <h3>${p.nom}</h3>
    <p>${p.details}</p>
    <p class="prix">${prixHtml(p)}</p>
    <button type="button" class="bouton" data-action="ajouter-details" data-id="${p.id}">Ajouter au panier</button>`;
  dialogue.showModal();
}

// =====================================
// 11. PAYPAL
// =====================================
function calculerTotal() {
  return panier.reduce(function (somme, l) { return somme + trouverProduit(l.id).prix * l.quantite; }, 0);
}

function chargerPayPal() {
  if (!PAYPAL_CLIENT_ID) {
    zonePaypal.innerHTML = `<p class="message-commande">Le paiement n'est pas encore activé : ajoute ton Client ID PayPal en haut de script.js.</p>`;
    return;
  }
  const script = document.createElement("script");
  script.src = "https://www.paypal.com/sdk/js?client-id=" + encodeURIComponent(PAYPAL_CLIENT_ID) + "&currency=EUR";
  script.onload = afficherBoutonsPayPal;
  script.onerror = function () {
    messageCommande.textContent = "PayPal n'a pas pu se charger. Vérifie ta connexion et recharge la page.";
  };
  document.head.appendChild(script);
}

function afficherBoutonsPayPal() {
  paypal.Buttons({
    createOrder: function (data, actions) {
      return actions.order.create({
        purchase_units: [{
          description: "Commande DigitalStore",
          amount: { currency_code: "EUR", value: calculerTotal().toFixed(2) }
        }]
      });
    },
    onApprove: function (data, actions) {
      return actions.order.capture().then(terminerCommande);
    },
    onError: function () {
      messageCommande.textContent = "Le paiement n'a pas abouti. Réessaie ou écris-nous : cholsen62@gmail.com";
    }
  }).render("#paypal-boutons");
}

function terminerCommande() {
  const achats = panier.map(function (l) { return trouverProduit(l.id); });
  panier = [];
  mettreAJourPanier();
  telechargements.innerHTML = `
    <h3>Merci pour ton achat !</h3>
    <ul>${achats.map(function (p) { return `<li><a href="${p.lien}" download>${p.nom}</a></li>`; }).join("")}</ul>`;
}

// =====================================
// 12. DÉMARRAGE
// =====================================
const themeEnregistre = lire(CLES.theme, null);
const themeSysteme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "sombre" : "clair";
appliquerTheme(themeEnregistre || themeSysteme);

document.getElementById("annee").textContent = new Date().getFullYear();

afficherProduits();
afficherPanier();
chargerPayPal();
