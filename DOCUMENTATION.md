# Architecture et documentation du projet - Verbes irréguliers

## 📁 Structure des fichiers

```
/
├── src/                       # Sources à modifier
│   ├── index.html             # La page d'acceuil où on peut choisir la langue
│   ├── allemand.html          
│   ├── anglais.html           # Version avec verbes anglais à créer, pour l'instant affiche juste "en travaux - version anglais à venir"
│   ├── css/                   # Généré par SCSS, pour éditer les styles allez dans 📁scss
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

`DOCUMENTATION.md` contient une documentation de l'architecture du site pour le développement.

## 🔧 Modules JavaScript

### app.js
- Initialisation de la page
- Configuration des event listeners
- Variable de navigation et fonctions d'affichage des différents éléments
- **Événements** : `DOMContentLoaded` pour chargement du document

### data.js
- **Contenu** : Liste complète des verbes allemands (avec corrections) et quelques constantes de configurations
- **Export** : 
  - `VERBES[]` : "inf", "pres", "pret", "parf" et "sens"
  - `CONFIG`

### storage.js
- Gestion du `localStorage`
- Initialisation des stats (algorithme SM2)
- Import/export de données
- **Fonctions clés** :
  - `initCardStats()` : initialisation statistiques
  - `updateSM2()` : algorithme SM2
  - `updateStreak()` : mise à jour du streak
  - `getAllVerbes()`

### utils.js
- Normalization (accents, casse) et distance de Levenshtein pour tolérer les fautes de frappe
- Comparaison de réponses
- Gestion des groupe de verbes
- Utilitaires DOM
- **Fonctions clés** :
  - `normaliserAvancee()`,
  - `getUnlockedGroupIndex()`
  - `show()`
  - `hide()`

### quiz.js
- Logique principale du quiz
- Question types (classique, sens→inf, inf→sens)
- Gestion des réponses (scoring, audio)
- **Fonctions clés** :
  - `startQuiz()`
  - `nextQuestion()`
  - `checkAnswer()`
  - `updateGroupUI()`

### stats.js
- Affichage des statistiques
- Système d'achievements
- Affichage et filtrage des verbes
- Détails pour chaque verbes lorsqu'on clique dessus
- **Fonctions clés** :
  - `afficherStats()`
  - `verifierSucces()`
  - `reviserVerbesProblemes()` : Verbes problématiques uniquement 

### verbesPerso.js
- Création/suppression de listes personnalisées
- Ajout/suppression de verbes
- Autocomplétion intelligente
- Import/export de listes
- **Fonctions clés** :
  - `creerListe()`
  - `ajouterVerbePerso()`
  - `suggestionsInfinitif()`

### notifications.js
- Notifications du navigateur
- Vérification des révisions dues
- **Fonctions clés** :
  - `activerNotifications()`
  - `verifierRevisions()`
  - `initNotifications()`

### theme.js
- Choix du thème
- Persistance du choix
- **Fonctions clés** :
  - `toggleTheme()`
  - `initTheme()`

### pomodoro.js
- Timer pomodoro

### minigames.js
- Mini-jeux qui se débloquent quand on débloque un groupe de verbes

## 🎮 Fonctionnalités

### Système de progression par groupes
- Les verbes sont organisés par groupes de 10
- Déverrouillage progressif (maîtrise requise)
- Visualisation de notre progression dans Statistiques

### Algorithme SM2 (Répétitions espacées)
- Calcul intelligent du prochain rappel
- Facteur de facilité dynamique
- Intervalle optimisé

### Système d'achievements
- 11 succès débloquables
- Détection automatique des conditions
- Notification lors du déverrouillage

### Listes personnalisées
- Créer des listes thématiques
- Importer/exporter au format JSON
- Autocomplétîon avec dictionnaire complet

### Export/Import de progrès
- Export en JSON
- Restauration complète de la progression

### Pomodoro
- Timer avec temps de travail et de pause
- Continue de fonctionner lorsqu'on sort de la partie pomodoro du site

### Partie statistique
- Visualisation des erreurs et maîtrises, des groupes de verbes débloqués
- Affichage de la liste des verbes avec quand on clique sur un verbe la conjugaison

### Mini jeux
- Petit jeux et exercices pour réviser de façon amusante
- Déblocage progressif : Nouveau groupe de verbes débloqué = Nouveau mini jeu débloqué

### Notifications
- Si l'utilisateur n'a pas révisé aujourd'hui, affiche une notification
⚠️ Pour l'instant pas très utile : le site doit être chargé pour afficher la notification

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
  - [ ] Notifications fonctionnelles sans chargement du site
- [ ] Synchronisation cloud
- [-] Graphiques de progression