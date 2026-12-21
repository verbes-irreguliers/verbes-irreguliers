/**
 * theme.js - Gestion des thèmes
 */

const AVAILABLE_THEMES = ["light", "dark", "dracula", "nord", "colorful", "highcontrast", "everforestdark", "everforestlight"];

// ============ CHANGER DE THÈME ============
function changeTheme(theme) {
  // Retirer toutes les classes de thème
  AVAILABLE_THEMES.forEach(t => document.body.classList.remove(t));
  
  // Appliquer le nouveau thème
  if (theme !== "light") {
    document.body.classList.add(theme);
  }
  
  // Enregistrer la préférence
  localStorage.setItem("selectedTheme", theme);
  playSound("themeSwitch");
}

// ============ INITIALISATION DU THÈME ============
function initTheme() {
  // Charger le thème enregistré
  const savedTheme = localStorage.getItem("selectedTheme") || "light";
  changeTheme(savedTheme);
}
