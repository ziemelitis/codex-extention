export const api = globalThis.browser ?? globalThis.chrome;

const titre = document.getElementById("titre");
const domaine = document.getElementById("domaine");
const message = document.getElementById("message");

export function effacerFiche(texte = "") {
  titre.textContent = "—";
  domaine.textContent = "—";
  message.textContent = texte;
  message.hidden = !texte;
}

// Seul le nom d’hôte peut rejoindre la liste des sites précédents.
export function afficherFiche(onglet) {
  let adresse;
  try {
    adresse = new URL(onglet?.url);
  } catch {
    effacerFiche("Page inaccessible. Ouvrez un site HTTP ou HTTPS.");
    return null;
  }

  if (!["http:", "https:"].includes(adresse.protocol)) {
    effacerFiche("Ouvrez une page web HTTP ou HTTPS pour afficher sa fiche.");
    return null;
  }

  message.hidden = true;
  message.textContent = "";
  titre.textContent = onglet.title?.trim() || "Titre indisponible";
  domaine.textContent = adresse.hostname;
  return adresse.hostname;
}
