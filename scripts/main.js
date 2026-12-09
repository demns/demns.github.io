import { isSnowSeason, startSnow } from './snow.js';
import { initEasterEggs } from './easter-eggs.js';
import { AchievementSystem } from './achievements/achievement-system.js';
import { AchievementUI } from './achievements/achievement-ui.js';
import { AchievementTracker } from './achievements/achievement-tracker.js';

const els = {
  canvas: document.getElementById('particleCanvas'),
  name: document.getElementById('nameTitle'),
  role: document.getElementById('roleText'),
  footer: document.getElementById('footerText'),
  controller: document.getElementById('controllerBtn'),
  modal: document.getElementById('secretModal'),
  closeModal: document.getElementById('closeModalBtn')
};

// Validate all required elements exist
const requiredElements = ['canvas', 'name', 'role', 'footer', 'controller', 'modal', 'closeModal'];
for (const key of requiredElements) {
  if (!els[key]) {
    console.error(`Required element missing: ${key}`);
    throw new Error(`Portfolio initialization failed: ${key} element not found`);
  }
}

const state = {
  nameClicks: 0,
  roleClicks: 0,
  shakes: 0,
  konamiIdx: 0,
  shakeTimer: null,
  motion: { x: 0, y: 0, z: 0 },
  lastShake: 0,
  foundEggs: new Set()
};

if (isSnowSeason()) {
  startSnow(els.canvas);
}

initEasterEggs(els, state);

// Initialize achievement system
const achievementSystem = new AchievementSystem();
const achievementUI = new AchievementUI(achievementSystem);
const achievementTracker = new AchievementTracker(achievementSystem);

// Make achievement system globally available for game integrations
window.portfolioAchievements = achievementSystem;
