import { api, afficherFiche, effacerFiche } from "./fiche.js";

const droit = { permissions: ["tabs"] };
const limite = 10;
const invitation = document.getElementById("invitation");
const suivi = document.getElementById("suivi");
const etat = document.getElementById("etat");
const activer = document.getElementById("activer");
const arreter = document.getElementById("arreter");
const effacer = document.getElementById("effacer");
const sites = document.getElementById("sites");
const vide = document.getElementById("vide");
const erreur = document.getElementById("erreur");

let fenetre;
let actif = false;
let requete = 0;
let session = 0;
let domaineCourant = null;
let precedents = [];

function signaler(texte = "") {
  erreur.textContent = texte;
  erreur.hidden = !texte;
}

function afficherListe() {
  sites.replaceChildren(...precedents.map(domaine => {
    const ligne = document.createElement("li");
    ligne.textContent = domaine;
    return ligne;
  }));
  vide.hidden = precedents.length > 0;
  effacer.disabled = !precedents.length;
}

function changerDomaine(domaine) {
  if (domaine === domaineCourant) return;
  precedents = precedents.filter(site => site !== domaine);
  if (domaineCourant) precedents.unshift(domaineCourant);
  precedents = precedents.slice(0, limite);
  domaineCourant = domaine;
  afficherListe();
}

async function actualiser() {
  if (!actif) return;
  const numero = ++requete;
  try {
    const [onglet] = await api.tabs.query({ active: true, windowId: fenetre });
    // Une ancienne réponse ne doit jamais remplacer un onglet plus récent.
    if (numero !== requete) return;
    changerDomaine(afficherFiche(onglet));
  } catch {
    if (numero === requete) {
      effacerFiche("Lecture impossible. Changez d’onglet ou rechargez la page.");
    }
  }
}

function activation(info) {
  if (info.windowId !== fenetre) return;
  effacerFiche();
  actualiser();
}

function miseAJour(id, changements, onglet) {
  if (!onglet.active || onglet.windowId !== fenetre) return;
  if ("url" in changements || "title" in changements || "status" in changements) {
    actualiser();
  }
}

function definirSuivi(autorise) {
  invitation.hidden = autorise;
  suivi.hidden = !autorise;
  etat.hidden = !autorise;
  if (actif === autorise) return;
  actif = autorise;
  if (actif) {
    api.tabs.onActivated.addListener(activation);
    api.tabs.onUpdated.addListener(miseAJour);
    actualiser();
  } else {
    ++requete;
    api.tabs.onActivated.removeListener(activation);
    api.tabs.onUpdated.removeListener(miseAJour);
    domaineCourant = null;
    precedents = [];
    afficherListe();
    effacerFiche();
  }
}

effacer.addEventListener("click", () => {
  precedents = [];
  afficherListe();
});

activer.addEventListener("click", async () => {
  const numero = session;
  activer.disabled = true;
  signaler();
  try {
    const accord = await api.permissions.request(droit);
    if (numero !== session) return;
    definirSuivi(accord);
    if (!accord) signaler("Suivi désactivé. Vous pouvez toujours consulter une page en cliquant sur le Z.");
  } catch {
    signaler("Impossible d’obtenir l’autorisation. Vous pouvez toujours cliquer sur le Z.");
  } finally {
    activer.disabled = false;
  }
});

arreter.addEventListener("click", async () => {
  arreter.disabled = true;
  signaler();
  definirSuivi(false);
  activer.disabled = true;
  try {
    await api.permissions.remove(droit);
    if (await api.permissions.contains(droit)) {
      signaler("Suivi arrêté. Retirez aussi l’autorisation dans les paramètres de l’extension.");
    }
  } catch {
    signaler("Suivi arrêté ici. Vérifiez l’autorisation dans les paramètres de l’extension.");
  } finally {
    activer.disabled = false;
    arreter.disabled = false;
  }
});

function suspendre() {
  ++session;
  definirSuivi(false);
  signaler();
}

async function initialiser() {
  if (document.hidden) return;
  const numero = ++session;
  try {
    const [courante, accord] = await Promise.all([
      api.windows.getCurrent(), api.permissions.contains(droit)
    ]);
    if (numero !== session) return;
    fenetre = courante.id;
    definirSuivi(accord);
  } catch {
    signaler("Panneau indisponible. Fermez-le et ouvrez-le à nouveau depuis le Z.");
  }
}

// Une révocation depuis un autre panneau doit aussi vider celui-ci.
api.permissions.onRemoved.addListener(({ permissions }) => {
  if (permissions?.includes("tabs")) suspendre();
});

// Un navigateur peut garder le document du panneau en mémoire quand il le masque.
document.addEventListener("visibilitychange", () => {
  if (document.hidden) suspendre();
  else initialiser();
});
window.addEventListener("pagehide", suspendre);
window.addEventListener("pageshow", evenement => {
  if (evenement.persisted) initialiser();
});
initialiser();
