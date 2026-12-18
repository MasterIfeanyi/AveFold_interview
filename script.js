const root = document.documentElement;
const themeButton = document.getElementById("themeToggle");
const avatar = document.getElementById("avatar");
const revealStatus = document.getElementById("revealStatus");
const themeStorageKey = "hero-profile-theme";

const savedTheme = localStorage.getItem(themeStorageKey);
if (savedTheme === "light") {
  root.classList.add("light");
}

const isLightMode = () => root.classList.contains("light");

const updateThemeButton = () => {
  const lightModeEnabled = isLightMode();

  themeButton.textContent = lightModeEnabled
    ? "🌙 Dark mode"
    : "☀️ Light mode";
  themeButton.setAttribute("aria-pressed", String(lightModeEnabled));
};

const toggleTheme = () => {
  root.classList.toggle("light");

  const selectedTheme = isLightMode() ? "light" : "dark";
  localStorage.setItem(themeStorageKey, selectedTheme);

  updateThemeButton();
};

const toggleDoomReveal = () => {
  const isRevealed = avatar.classList.toggle("revealed");
  revealStatus.textContent = isRevealed
    ? "Doctor Doom revealed"
    : "Hero emblem";
};

let lastTapTime = 0;
const handleDoubleTap = (event) => {
  const currentTapTime = Date.now();
  const doubleTapDelay = 360;

  if (currentTapTime - lastTapTime < doubleTapDelay) {
    event.preventDefault();
    toggleDoomReveal();
  }

  lastTapTime = currentTapTime;
};

updateThemeButton();
themeButton.addEventListener("click", toggleTheme);
avatar.addEventListener("dblclick", toggleDoomReveal);
avatar.addEventListener("touchend", handleDoubleTap, { passive: false });


