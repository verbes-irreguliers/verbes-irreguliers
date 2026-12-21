/**
 * storage.js - Gestion du stockage local (localStorage)
 */

// ============ INITIALISATION ============
let stats = JSON.parse(localStorage.getItem("stats")) || {};
let streak = JSON.parse(localStorage.getItem("streak")) || { count: 0, lastDate: null };
let listesPerso = JSON.parse(localStorage.getItem("listesPerso")) || {};
let succesState = JSON.parse(localStorage.getItem("succes")) || { debloques: [], perfectStreak: 0 };

// ============ INITIALISATION DES STATISTIQUES DU PANIER ============
const DEFAULT_CARD_STATS = {
  repetitions: 0,
  interval: 0,
  easeFactor: 2.5,
  nextReview: 0,
  lapses: 0,
  propositions: 0,
  erreurs: 0,
  maitrise: 0
};

function initCardStats(inf) {
  stats[inf] = { ...DEFAULT_CARD_STATS, ...stats[inf] };
}

VERBES.forEach(v => initCardStats(v.inf));
Object.values(listesPerso).forEach(liste => {
  liste.forEach(v => initCardStats(v.inf));
});
saveStats();

// ============ FONCTIONS DE SAUVEGARDE ============
function saveStats() {
  localStorage.setItem("stats", JSON.stringify(stats));
}

function saveStreak() {
  localStorage.setItem("streak", JSON.stringify(streak));
}

function saveListesPerso() {
  localStorage.setItem("listesPerso", JSON.stringify(listesPerso));
}

function saveSucces() {
  localStorage.setItem("succes", JSON.stringify(succesState));
}

// ============ GESTION DES NOTIFICATIONS ============
function notificationsEnabled() {
  return localStorage.getItem("notificationsActivees") === "true";
}

function setNotificationsEnabled(enabled) {
  localStorage.setItem("notificationsActivees", enabled ? "true" : "false");
}

function getLastNotificationDate() {
  return localStorage.getItem("derniereNotification");
}

function setLastNotificationDate(date) {
  localStorage.setItem("derniereNotification", date);
}

// ============ ÉTAT DE VÉRIFICATION ============
let listePersoActive = null;
let verbesActifs = [...VERBES];

// ============ ALGORITHME SM2 ============
function updateSM2(card, quality) {
  if (quality < 3) {
    card.repetitions = 0;
    card.interval = 1;
    card.lapses++;
  } else {
    if (card.repetitions === 0) {
      card.interval = 1;
    } else if (card.repetitions === 1) {
      card.interval = 6;
    } else {
      card.interval = Math.round(card.interval * card.easeFactor);
    }
    card.repetitions++;
    card.maitrise++;
  }

  card.easeFactor =
    card.easeFactor +
    (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));

  if (card.easeFactor < 1.3) {
    card.easeFactor = 1.3;
  }

  card.nextReview = Date.now() + card.interval * 24 * 60 * 60 * 1000;
}

// ============ GESTION DE LA SÉRIE ============
function updateStreak() {
  const today = new Date().toISOString().slice(0, 10);

  if (streak.lastDate === today) return;

  if (!streak.lastDate) {
    streak.count = 1;
  } else {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yestStr = yesterday.toISOString().slice(0, 10);

    if (streak.lastDate === yestStr) {
      streak.count++;
    } else {
      streak.count = 1;
    }
  }

  streak.lastDate = today;
  saveStreak();
}

// ============ EXPORTATION / IMPORTATION ============
function exportStats() {
  const data = {
    stats: stats,
    progression: {},
    streak: streak,
    notificationsActivees: notificationsEnabled(),
    derniereNotification: getLastNotificationDate(),
    dateExport: new Date().toISOString()
  };

  return data;
}

function importStats(data) {
  if (!data.stats) throw new Error("Stats invalides");

  stats = data.stats;
  streak = data.streak || { count: 0, lastDate: null };

  saveStats();
  saveStreak();

  if (data.notificationsActivees !== undefined) {
    setNotificationsEnabled(data.notificationsActivees);
  }

  if (data.derniereNotification) {
    setLastNotificationDate(data.derniereNotification);
  }

  // Initialiser les statistiques manquantes
  VERBES.forEach(v => initCardStats(v.inf));
  Object.values(listesPerso).forEach(liste => {
    liste.forEach(v => initCardStats(v.inf));
  });
}

// ============ OBTENIR TOUS LES VERBES ============
function getAllVerbes() {
  const all = new Map(VERBES.map(verbe => [verbe.inf, verbe]));

  Object.values(listesPerso).forEach(liste => {
    liste.forEach(v => {
      if (!all.has(v.inf)) all.set(v.inf, v);
    });
  });

  return [...all.values()];
}

// ============ OBTENIR LE DICTIONNAIRE ============
function getDictionnaireVerbes() {
  const dict = {};

  VERBES.forEach(v => {
    dict[v.inf.toLowerCase()] = v;
  });

  Object.values(listesPerso).forEach(liste => {
    liste.forEach(v => {
      dict[v.inf.toLowerCase()] = v;
    });
  });

  return dict;
}
