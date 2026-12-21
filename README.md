# 🇩🇪 Révision des Verbes Irréguliers Allemands

Système interactif et gamifié pour réviser les verbes irréguliers allemands.

Une version pour les verbes en anglais est bientôt prévue.

## Démarrage rapide

**Utiliser la version en ligne : [verbes-irreguliers.github.io/verbes-irreguliers/](URL "https://verbes-irreguliers.github.io/verbes-irreguliers/")**

**Utiliser le site hors ligne :** Téléchargez le dépôt puis ouvrez `index.html` dans un navigateur. Tout fonctionne hors ligne, aucune dépendance JavaScript ou CSS externe n'est requise.

**Générer le site :**

```sh
npm ci
npm run build
```

Le build génère `index.html`, `allemand.html` et `anglais.html` à la racine. Le CSS et le JavaScript sont compilés, minifiés et intégrés dans les pages. Les sources modifiables restent dans `src/`.

Ouvrez ensuite `index.html` dans un navigateur. Les fichiers audio sont copiés à la racine lors du build ; aucune dépendance JavaScript ou CSS externe n'est requise.

`DOCUMENTATION.md` contient une documentation de l'architecture du site pour le développement.