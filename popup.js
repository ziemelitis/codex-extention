import { api, afficherFiche, effacerFiche } from "./fiche.js";

const ouvrir = document.getElementById("ouvrir");
const aide = document.getElementById("aide");

async function initialiser() {
  const [onglet] = await api.tabs.query({ active: true, currentWindow: true });
  afficherFiche(onglet);

  // L’ouverture doit se faire dans le clic, sans attendre une requête d’onglet.
  const firefox = typeof api.sidebarAction?.open === "function";
  if (!firefox && (!api.sidePanel?.open || onglet?.windowId == null)) {
    ouvrir.hidden = true;
    aide.textContent = "Le panneau nécessite Chrome 116 ou plus récent, ou Firefox récent.";
    return;
  }

  ouvrir.disabled = false;
  ouvrir.addEventListener("click", async () => {
    try {
      if (firefox) {
        await api.sidebarAction.open();
      } else {
        // Un panneau attaché à la fenêtre reste ouvert entre les onglets.
        await api.sidePanel.open({ windowId: onglet.windowId });
      }
      window.close();
    } catch {
      aide.textContent = "Ouverture impossible. Choisissez Fiche source dans le menu des panneaux latéraux du navigateur.";
    }
  });
}

initialiser().catch(() => {
  effacerFiche("Impossible de lire cet onglet. Réessayez depuis un site HTTP ou HTTPS.");
  ouvrir.hidden = true;
  aide.hidden = true;
});
