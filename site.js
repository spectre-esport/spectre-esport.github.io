// Affiche le contenu de donnees.js. Tout passe par textContent : aucun texte n'est interprété comme du HTML.
"use strict";

function lienDiscord(url) {
  return /^https:\/\/(discord\.gg|discord\.com\/invite)\/[\w-]+$/.test(url || "") ? url : null;
}

// Seul https est cliquable : un lien "javascript:" ou "data:" ne doit jamais atteindre la page.
function lienWeb(url) {
  return /^https:\/\/\S+$/.test(url || "") ? url : null;
}

function issue(match) {
  const ecart = Number(match.nous) - Number(match.eux);
  if (ecart > 0) return "Victoire";
  return ecart < 0 ? "Défaite" : "Égalité";
}

function bilan(matchs) {
  const compter = (type, mot) => {
    const total = matchs.filter((match) => issue(match) === type).length;
    return `${total} ${mot}${total > 1 ? "s" : ""}`;
  };
  return [compter("Victoire", "victoire"), compter("Défaite", "défaite"), compter("Égalité", "égalité")].join(", ");
}

function dateFrancaise(texte) {
  const date = new Date(`${texte}T00:00:00`);
  if (Number.isNaN(date.getTime())) return texte;
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

// Un match commencé depuis moins de trois heures reste affiché.
function prochains(matchs, maintenant) {
  return matchs.filter((match) => new Date(match.date).getTime() > maintenant - 3 * 3600 * 1000)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

function dateEtHeure(texte) {
  const date = new Date(texte);
  if (Number.isNaN(date.getTime())) return texte;
  return date.toLocaleString("fr-FR",
    { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
}

function element(balise, texte, classe) {
  const noeud = document.createElement(balise);
  noeud.textContent = texte ?? "";
  if (classe) noeud.className = classe;
  return noeud;
}

function fiche(titre, sousTitre, detail) {
  const ligne = document.createElement("li");
  ligne.append(element("strong", titre), element("span", sousTitre));
  if (detail) ligne.append(element("p", detail));
  return ligne;
}

function afficherCalendrier(matchs) {
  const liste = prochains(matchs, Date.now());
  for (const match of liste) {
    const presents = (match.presents || []).join(", ");
    const ligne = document.createElement("li");
    ligne.append(element("strong", `contre ${match.adversaire}`),
      element("span", [dateEtHeure(match.date), match.jeu, match.competition].filter(Boolean).join(", "), "infos"),
      element("span", presents ? `Joueurs présents : ${presents}` : "Aucun joueur inscrit pour le moment.", "infos"));
    document.getElementById("prochains").append(ligne);
  }
  document.getElementById("calendrier-vide").hidden = liste.length > 0;
}

function afficher(site) {
  const lien = lienDiscord(site.discord);
  if (lien) {
    for (const ancre of document.querySelectorAll("[data-discord]")) {
      ancre.href = lien;
      ancre.target = "_blank"; // le site reste ouvert dans son onglet
      ancre.rel = "noopener";
      ancre.hidden = false;
    }
  }

  const membres = site.membres || [];
  for (const membre of membres) {
    const details = [membre.role, membre.jeu].filter(Boolean).join(", ");
    document.getElementById("membres").append(fiche(membre.pseudo, details));
  }
  document.getElementById("equipe-vide").hidden = membres.length > 0;

  const matchs = [...(site.resultats || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  for (const match of matchs) {
    const resultat = issue(match);
    const classe = { Victoire: "victoire", "Défaite": "defaite" }[resultat];
    const infos = [dateFrancaise(match.date), match.competition, match.jeu].filter(Boolean).join(", ");
    const ligne = document.createElement("li");
    ligne.append(element("strong", `contre ${match.adversaire}`),
      element("span", `${match.nous} - ${match.eux}`, "score"), element("span", resultat, classe),
      element("span", infos, "infos"));
    document.getElementById("matchs").append(ligne);
  }
  if (matchs.length) {
    document.getElementById("bilan").textContent = bilan(matchs);
    document.getElementById("resultats-vide").hidden = true;
    document.getElementById("resultats-contenu").hidden = false;
  }

  const postes = site.postes || [];
  for (const poste of postes) {
    document.getElementById("postes").append(fiche(poste.titre, poste.jeu, poste.detail));
  }
  document.getElementById("postes-vide").hidden = postes.length > 0;

  const sponsors = site.sponsors || [];
  for (const sponsor of sponsors) {
    const ligne = fiche(sponsor.nom, sponsor.detail);
    const adresse = lienWeb(sponsor.lien);
    if (adresse) {
      const ancre = element("a", "Voir le site");
      ancre.href = adresse;
      ancre.target = "_blank";
      ancre.rel = "sponsored noopener";
      ligne.append(ancre);
    }
    document.getElementById("liste-sponsors").append(ligne);
  }
  document.getElementById("sponsors-vide").hidden = sponsors.length > 0;
}

if (typeof document !== "undefined") {
  // Si donnees.js contient une faute, SITE n'existe pas : la page garde ses messages par défaut.
  if (typeof SITE !== "undefined") afficher(SITE);
  if (typeof CALENDRIER !== "undefined") afficherCalendrier(CALENDRIER);
} else {
  module.exports = { lienDiscord, lienWeb, issue, bilan, prochains };
}
