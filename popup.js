"use strict";

const api = globalThis.browser ?? globalThis.chrome;

const titreElement = document.getElementById("titre");
const domaineElement = document.getElementById("domaine");
const messageElement = document.getElementById("message");

function afficherMessage(texte) {
  messageElement.textContent = texte;
  messageElement.hidden = false;
}

async function afficherFicheSource() {
  try {
    const [onglet] = await api.tabs.query({
      active: true,
      currentWindow: true
    });

    if (!onglet || !onglet.url) {
      afficherMessage(
        "Cette page est inaccessible à l’extension. " +
        "Ouvrez une page web HTTP ou HTTPS, puis cliquez à nouveau sur Fiche source."
      );
      return;
    }

    const url = new URL(onglet.url);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      afficherMessage(
        "Fiche source fonctionne uniquement sur les pages web HTTP ou HTTPS. " +
        "Ouvrez un site web, puis cliquez à nouveau sur l’extension."
      );
      return;
    }

    const titre = onglet.title?.trim() || "Titre indisponible";

    titreElement.textContent = titre;
    domaineElement.textContent = url.hostname;
  } catch {
    afficherMessage(
      "Impossible de lire cet onglet. " +
      "Ouvrez une page web HTTP ou HTTPS, puis réessayez."
    );
  }
}

afficherFicheSource();
