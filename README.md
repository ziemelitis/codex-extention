# <img src="icons/z-128.png" width="48" height="48" alt="Z — Souffle du vent"> Fiche source

**Version 0.1.0 · Manifest V3 · Chrome et Firefox**

Cliquez sur l’extension pour lire le titre et le nom d’hôte de la page HTTP ou HTTPS active. Le domaine conserve les sous-domaines et exclut le protocole, le port, le chemin, les paramètres et le fragment.

## Confidentialité et permission

L’unique permission `activeTab` donne temporairement accès au titre et à l’adresse de l’onglet actif lorsque vous cliquez sur l’extension. L’adresse sert à extraire le nom d’hôte. L’extension affiche le résultat en texte brut avec `textContent`. Elle ne sauvegarde aucune donnée et ne fait aucun appel réseau.

## Télécharger et décompresser le ZIP

1. Ouvrez [le dépôt GitHub](https://github.com/ziemelitis/codex-extention).
2. Cliquez sur **Code → Download ZIP**.
3. Décompressez l’archive avec **Extraire tout** sous Windows ou un double-clic sous macOS.
4. Ouvrez le dossier décompressé dans l’Explorateur de fichiers ou le Finder. Si un autre dossier `codex-extention-main` se trouve à l’intérieur, ouvrez-le aussi.
5. Vérifiez que vous voyez **le dossier `icons` et le fichier `manifest.json` côte à côte**, avec `popup.html`, `popup.js` et `README.md`. Conservez cet ensemble pendant l’utilisation.

## Google Chrome

1. Saisissez `chrome://extensions` dans la barre d’adresse.
2. Activez le **Mode développeur**.
3. Cliquez sur **Charger l’extension non empaquetée**.
4. Sélectionnez le **dossier** qui contient directement `manifest.json` et `icons`. Chrome peut masquer les fichiers dans cette fenêtre. Si vous voyez `icons`, restez à ce niveau et cliquez sur **Sélectionner un dossier**.
5. Ouvrez une page web, puis cliquez sur le bouton des extensions et choisissez **Fiche source**. Cliquez sur l’épingle à côté de son nom pour garder le **Z blanc au souffle turquoise** dans la barre d’outils.

Pour mettre à jour une copie déjà chargée, remplacez les fichiers dans le dossier d’origine, ajoutez le dossier `icons`, puis cliquez sur **Recharger** (flèche circulaire) dans la fiche de l’extension sur `chrome://extensions`.

Pour la retirer, ouvrez `chrome://extensions`, repérez **Fiche source**, cliquez sur **Supprimer** et confirmez.

## Mozilla Firefox

1. Saisissez `about:debugging` dans la barre d’adresse.
2. Cliquez sur **Ce Firefox**, puis **Charger un module complémentaire temporaire…**.
3. Sélectionnez le **fichier** `manifest.json` dans le dossier décompressé.
4. Ouvrez une page web, puis cliquez sur le bouton des extensions et choisissez **Fiche source**.

Pour retirer le module, ouvrez `about:debugging`, cliquez sur **Ce Firefox**, puis sur **Supprimer** dans la fiche du module temporaire **Fiche source**. Firefox le retire aussi au redémarrage. Pour le réutiliser, répétez le chargement.

## Quatre essais dans chaque navigateur

1. **Page classique** — Ouvrez [Example Domain](https://example.com/) puis cliquez sur Fiche source. Vérifiez que le titre correspond à celui de l’onglet et que le domaine est `example.com`.
2. **Adresse complexe** — Ouvrez [France sur Wikipédia](https://fr.wikipedia.org/wiki/France?test=1#Histoire). Vérifiez que seul `fr.wikipedia.org` apparaît dans le champ Domaine.
3. **Titre vide** — Sur example.com, saisissez `document.title = "   ";` dans la console de développement de la page. Cliquez sur Fiche source. Si le navigateur fournit un titre vide ou composé d’espaces, vous devez voir « Titre indisponible » et `example.com`. Certains navigateurs fournissent l’adresse comme titre de remplacement. Actualisez la page pour rétablir son titre.
4. **Page interne** — Essayez `chrome://extensions` ou `about:debugging`. Si le navigateur autorise l’ouverture de la fenêtre, elle doit inviter à ouvrir une page HTTP ou HTTPS et laisser les deux champs sur « — ». Le navigateur peut aussi bloquer l’ouverture sur une page protégée.
