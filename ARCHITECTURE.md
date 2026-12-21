# Architecture du projet - Verbes irréguliers

## 📁 Structure des fichiers

```
/
├── src/                       # Sources lisibles à modifier
│   ├── index.html             # La page d'acceuil où on peut choisir la langue
│   ├── allemand.html          
│   ├── anglais.html           # Version avec verbes anglais à créer, pour l'instant affiche juste "en travaux - version anglais à venir"
│   ├── css/                   # Généré par SCSS, pour éditer les styles aller dans dossier scss
│   ├── js/
│   ├── scss/                  # Style
│   └── *.mp3, *.ogg
├── scripts/build.mjs          # Build/minification
├── index.html                 # Page générée, prête à publier
├── allemand.html              # Page générée, prête à publier
├── anglais.html               # Page générée, prête à publier
└── package.json
```

## Générer le site :

```sh
npm ci
npm run build
```

Le build génère `index.html`, `allemand.html` et `anglais.html` à la racine. Le CSS et le JavaScript sont compilés, minifiés et intégrés dans les pages. Les sources modifiables restent dans `src/`.

Ouvrez ensuite `index.html` dans un navigateur. Les fichiers audio sont copiés à la racine lors du build ; aucune dépendance JavaScript ou CSS externe n'est requise.

`ARCHITECTURE.md` contient une documentation de l'architecture du site pour le développement.

## 🔧 Modules JavaScript

### data.js
- **Contenu** : Liste complète des verbes allemands (avec corrections)
- **Export** : `VERBES[]`, `CONFIG`

### storage.js
- Gestion du `localStorage`
- Initialisation des stats (algorithme SM2)
- Import/export de données
- **Fonctions clés** : `initCardStats()`, `updateSM2()`, `updateStreak()`, `getAllVerbes()`

### utils.js
- Normalization (accents, casse)
- Comparaison de réponses
- Gestion de groupe (unlock system)
- Utilitaires DOM
- **Fonctions clés** : `normaliserAvancee()`, `getUnlockedGroupIndex()`, `show()`, `hide()`

### quiz.js
- Logique principale du quiz
- Question types (classique, sens→inf, inf→sens)
- Gestion des réponses (scoring, audio)
- **Fonctions clés** : `startQuiz()`, `nextQuestion()`, `checkAnswer()`, `updateGroupUI()`

### stats.js
- Affichage des statistiques
- Système d'achievements (11 succès)
- Export PDF (avec jsPDF)
- Filtrage des verbes
- **Fonctions clés** : `afficherStats()`, `verifierSucces()`, `exporterPDF()`, `reviserVerbesProblemes()`

### verbesPerso.js
- Création/suppression de listes personnalisées
- Ajout/suppression de verbes
- Autocomplétion intelligente
- Import/export de listes
- **Fonctions clés** : `creerListe()`, `ajouterVerbePerso()`, `suggestionsInfinitif()`

### notifications.js
- Notifications du navigateur
- Vérification des révisions dues
- **Fonctions clés** : `activerNotifications()`, `verifierRevisions()`, `initNotifications()`

### theme.js
- Toggle thème sombre/clair
- Persistance du choix
- **Fonctions clés** : `toggleTheme()`, `initTheme()`

### app.js
- Point d'entrée principal
- Initialisation de tous les modules
- Configuration des event listeners
- **Événements** : `DOMContentLoaded`

## 🎮 Fonctionnalités

### 1. Système de progression par groupes
- Les verbes sont organisés par groupes de 10
- Déverrouillage progressif (maîtrise requise)
- Barre de progression interactive

### 2. Algorithme SM2 (Spaced Repetition)
- Calcul intelligent du prochain rappel
- Facteur de facilité dynamique
- Intervalle optimisé

### 3. Système d'achievements
- 11 succès débloquables
- Détection automatique des conditions
- Notification lors du déverrouillage

### 4. Listes personnalisées
- Créer des listes thématiques
- Importer/exporter au format JSON
- Autocomplétîon avec dictionnaire complet

### 5. Export/Import de progrès
- Export en JSON
- PDF avec statistiques détaillées
- Restauration complète du progression

## 📊 Structure des données

### Stats par verbe
```javascript
stats[infinitif] = {
  repetitions: 0,      // SM2
  interval: 0,         // SM2
  easeFactor: 2.5,     // SM2
  nextReview: 0,       // Timestamp
  lapses: 0,           // SM2
  propositions: 0,     // Nombre de fois présenté
  erreurs: 0,          // Nombre d'erreurs
  maitrise: 0          // Compteur de maîtrise
}
```

### Streak
```javascript
streak = {
  count: 0,            // Nombre de jours consécutifs
  lastDate: "YYYY-MM-DD"
}
```

## 🔮 Améliorations futures

- [ ] Support de l'anglais
- [x] Mode sombre
- [ ] Web app (PWA)
- [ ] Synchronisation cloud
- [ ] Graphiques de progression

## 📝 Informations supplémentaires

- Tous les fichiers utilisent `const` et `let` (ES6+)
- Code organisé par en plusieurs fichiers pour chaque responsabilité
- Pas de dépendances externes obligatoires
- localStorage pour le stockage local des données et des progrès
- Normalisation avancée (accents et casse, détection faute de frappe avec score de similarité)