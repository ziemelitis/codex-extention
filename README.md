# <img src="icons/z-128.png" width="48" height="48" alt="Z — Souffle du vent"> Fiche source

**Version 0.2.0 · Manifest V3 · Chrome et Firefox sur ordinateur**

Cliquez sur le **Z** pour lire le titre et le domaine de la page active. Pour les garder à l’écran quand vous changez d’onglet, choisissez **Ouvrir le panneau**, puis **Activer le suivi**. Acceptez la demande du navigateur si vous souhaitez cette mise à jour automatique.

## Retrouver les sites précédents

- La fiche suit l’onglet actif de la fenêtre où le panneau est ouvert. Seules les pages HTTP et HTTPS figurent dans la liste.
- **Sites précédents** affiche les 10 derniers domaines distincts que vous avez quittés pendant le suivi, du plus récent au plus ancien. Le domaine actuel est exclu. Deux pages de `fr.wikipedia.org` comptent pour un seul site.
- **Effacer** vide la liste sans interrompre le suivi. Le domaine actuel y apparaîtra quand vous le quitterez.
- Fermer ou masquer le panneau interrompt le suivi et vide sa liste. À la réouverture, le suivi reprend avec une liste vide si l’autorisation est toujours accordée.
- **Arrêter le suivi** retire l’autorisation facultative pour toute l’extension et vide les listes dans les autres fenêtres aussi. Le Z reste utilisable au clic.

## Confidentialité et permissions

La liste existe uniquement dans la mémoire du panneau. Elle ne contient ni titres, ni adresses complètes, ni paramètres de recherche. Fiche source ne consulte pas l’historique du navigateur, n’enregistre rien sur disque et ne transmet aucune donnée. Elle ne retrouve donc pas les sites visités avant le début du suivi.

| Permission | Utilisation |
| --- | --- |
| `activeTab` | Lire temporairement la page active quand vous cliquez sur le Z. |
| `sidePanel` | Ouvrir le panneau latéral dans Chrome. Firefox utilise sa barre latérale native. |
| `tabs` (facultative) | Accéder aux titres et adresses des onglets pour suivre automatiquement celui qui est actif. Le navigateur peut afficher un avertissement relatif à l’historique. Vous pouvez refuser et garder la consultation au clic. |

Le navigateur conserve l’autorisation `tabs` jusqu’à son retrait. Aucun script ne tourne en arrière-plan pour constituer la liste. Les informations s’affichent en texte brut. Le nom d’hôte conserve les sous-domaines et exclut le protocole, le port, le chemin, les paramètres et le fragment.

## Télécharger et décompresser le ZIP

1. [Téléchargez la dernière version](https://github.com/ziemelitis/codex-extention/archive/refs/heads/main.zip) ou utilisez **Code → Download ZIP** sur GitHub.
2. Choisissez **Extraire tout** sous Windows ou double-cliquez sur l’archive sous macOS.
3. Ouvrez le dossier décompressé. Si vous voyez un autre dossier `codex-extention-main`, ouvrez-le aussi.
4. Repérez le dossier qui contient **à la fois `manifest.json` et le dossier `icons`**, ainsi que les fichiers `popup.html`, `popup.js`, `panneau.html`, `panneau.js`, `fiche.css` et `fiche.js`. Conservez l’ensemble pendant l’utilisation.

## Google Chrome

Utilisez Chrome 116 ou plus récent pour ouvrir le panneau depuis l’extension.

1. Saisissez `chrome://extensions` dans la barre d’adresse.
2. Activez le **Mode développeur** et cliquez sur **Charger l’extension non empaquetée**.
3. Sélectionnez le **dossier** qui contient directement `manifest.json`. Chrome peut masquer les fichiers. Si vous voyez `icons`, restez à ce niveau et cliquez sur **Sélectionner un dossier**.
4. Ouvrez une page web puis le menu des extensions. Épinglez **Fiche source** pour accéder au Z dans la barre d’outils.

**Mise à jour** — Copiez tout le contenu du nouveau dossier, y compris les nouveaux fichiers et `icons`, dans le dossier déjà chargé. Acceptez le remplacement des anciens fichiers. Ouvrez `chrome://extensions`, cliquez sur la flèche circulaire **Recharger** de Fiche source et vérifiez que la version est **0.2.0**.

**Retrait** — Ouvrez `chrome://extensions`, repérez **Fiche source**, cliquez sur **Supprimer** et confirmez.

## Mozilla Firefox

1. Saisissez `about:debugging` dans la barre d’adresse.
2. Cliquez sur **Ce Firefox**, puis **Charger un module complémentaire temporaire…**.
3. Sélectionnez le **fichier** `manifest.json` dans le dossier décompressé.
4. Ouvrez une page web, puis cliquez sur le bouton des extensions et choisissez **Fiche source**.

Pour tester une mise à jour, remplacez les fichiers dans le dossier chargé et cliquez sur **Recharger** dans `about:debugging` → **Ce Firefox**. **Supprimer** retire le module temporaire. Firefox le retire aussi au redémarrage.

Le manifeste commun déclare le panneau de Chrome et la barre latérale de Firefox. Chaque navigateur peut signaler les clés de l’autre navigateur comme inconnues.

## Quatre essais dans chaque navigateur

1. **Consultation au clic** — Sur [Example Domain](https://example.com/), cliquez sur le Z. Vérifiez le titre et le domaine `example.com`. Ouvrez le panneau et refusez la demande de suivi. Vérifiez que le Z fonctionne toujours.
2. **Changement de site** — Activez le suivi sur Example Domain. Ouvrez [France sur Wikipédia](https://fr.wikipedia.org/wiki/France?test=1#Histoire) dans un autre onglet de la même fenêtre. Le domaine devient `fr.wikipedia.org` et `example.com` apparaît sous **Sites précédents**. Revenez au premier onglet et vérifiez que les domaines échangent leur place.
3. **Navigation et pages internes** — Dans le même onglet, changez d’article sur Wikipédia. Le titre doit évoluer sans dupliquer le domaine. Essayez ensuite `chrome://extensions` ou `about:debugging`. La fiche doit afficher une aide et des tirets, sans ajouter la page interne à la liste. Un titre vide ou composé d’espaces donne « Titre indisponible » si le navigateur ne lui substitue pas l’adresse.
4. **Effacement** — Utilisez **Effacer** et vérifiez que la fiche courante reste affichée. Changez de domaine, fermez le panneau puis rouvrez-le. La liste doit être vide. Cliquez sur **Arrêter le suivi** et vérifiez que le panneau propose de nouveau une activation.
