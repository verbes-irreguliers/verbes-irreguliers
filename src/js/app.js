/**
 * app.js - Initialisation et gestion de l'application
 */

// ============ GESTION DU RETOUR / DES GESTES ============
let isOnMainMenu = true;

function setupBackButtonHandling() {
  // Ajouter l'état initial pour le menu principal
  history.pushState({ screen: "menu" }, "", window.location.href);
  
  // Gérer le bouton de retour et les gestes
  window.addEventListener("popstate", function (event) {
    // Si l'utilisateur n'est pas sur le menu principal, revenir au menu principal au lieu de quitter
    if (!isOnMainMenu) {
      goToGermanMenu();
      // Ajouter un état pour empêcher le retour à la page précédente
      history.pushState({ screen: "menu" }, "", window.location.href);
    }
  });
}

function updateMenuState() {
  const menuElement = document.getElementById("menu");
  isOnMainMenu = menuElement && !menuElement.classList.contains("hidden");
  
  if (!isOnMainMenu) {
    // Ajouter un état pour intercepter le geste de retour
    history.pushState({ screen: "panel" }, "", window.location.href);
  }
}

// ============ INITIALISATION DE LA PAGE ============
function initializeApp() {
  audioElements.youpi = document.getElementById("youpiAudio");
  audioElements.eOh = document.getElementById("eOhAudio");
  audioElements.notif = document.getElementById("notifSound");
  audioElements.themeSwitch = document.getElementById("themeSwitchSound");
  audioElements.quack = document.getElementById("quackSound");

  initTheme();
  initNotifications();
  initKeyboardNavigation();
  initAutocompletKeyboard();
  setupBackButtonHandling();

  setupEventListeners();

  // Mettre à jour l'interface
  updateStreak();
  majBoutonsNotifications();
  majEtatNotifications();

  const streakMenu = document.getElementById("streakMenu");
  if (streakMenu) {
    streakMenu.textContent = streak.count;
  }
}

// ============ EVENT LISTENERS ============
function setupEventListeners() {
  // Listeners d'importation des statistiques
  const importFile = document.getElementById("importFile");
  if (importFile) {
    importFile.addEventListener("change", function () {
      const file = this.files[0];
      if (file) {
        handleImportStats(file);
      }
    });
  }

  const quizForm = document.getElementById("quizForm");
  if (quizForm) {
    quizForm.addEventListener("submit", event => {
      event.preventDefault();
      checkAnswer();
    });
  }

  document.querySelectorAll("[data-special-char]").forEach(button => {
    button.addEventListener("mousedown", event => {
      insertSpecialChar(button.dataset.specialChar, event);
    });
  });

  // Listeners d'importation des listes personnalisées
  const importListeInput = document.getElementById("importListeInput");
  if (importListeInput) {
    importListeInput.addEventListener("change", importerListe);
  }
}

// ============ NAVIGATION DU MENU PRINCIPAL ============
function startQuizMode() {
  if (typeof startQuiz === "function") {
    startQuiz("random");
    updateMenuState();
  }
}

function openStats() {
  if (typeof afficherStats === "function") {
    afficherStats();
    updateMenuState();
  }
}

function openCustomLists() {
  if (typeof ouvrirVerbesPerso === "function") {
    ouvrirVerbesPerso();
    updateMenuState();
  }
}

function closeStats() {
  if (typeof fermerStats === "function") {
    fermerStats();
  }
}

function closeCustomLists() {
  hide("verbesPerso");
  show("menu");
  const gestionListe = document.getElementById("gestionListe");
  if (gestionListe) gestionListe.classList.add("hidden");
  updateMenuState();
}

// ============ PANNEAU DES PARAMÈTRES ============
function openSettings() {
  hide("menu");
  show("settingsPanel");
  updateMenuState();
}

function closeSettings() {
  hide("settingsPanel");
  show("menu");
  updateMenuState();
}

function openHelp() {
  hide("menu");
  show("helpPanel");
  updateMenuState();
}

function closeHelp() {
  hide("helpPanel");
  show("menu");
  updateMenuState();
}

// ============ NAVIGATION D'ACCUEIL ============
function goToGermanMenu() {
  hide("settingsPanel");
  hide("pomodoroPanel");
  hide("quiz");
  hide("verbesPerso");
  hide("statsPanel");
  hide("miniJeuxPanel");
  hide("penduPanel");
  hide("memoirePanel");
  hide("helpPanel");
  hide("vraiFauxPanel");
  hide("traductionPanel");
  hide("relierPanel");
  hide("maitrisePanel");
  hide("defiVitessePanel");
  
  show("menu");
  
  // Réinitialiser l'affichage du streak
  const streakMenu = document.getElementById("streakMenu");
  if (streakMenu) {
    streakMenu.textContent = streak.count;
  }
  
  updateMenuState();
}

// ============ CHARGEMENT DU DOCUMENT ============
document.addEventListener("DOMContentLoaded", initializeApp);
