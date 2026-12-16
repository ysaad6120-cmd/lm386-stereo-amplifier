// =========================================
// Dark / Light Mode Toggle
// =========================================
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    themeToggle.textContent = "🌙 Dark Mode";
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀️ Light Mode";
  }
});

// =========================================
// Active Navigation Pill Highlight on Scroll
// =========================================
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll("#navbar a");

window.addEventListener("scroll", () => {
  let currentId = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) {
      currentId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentId}`) {
      link.classList.add("active");
    }
  });
});

// =========================================
// 18-Second Visual Principle Demo Timer
// =========================================
const demoTimer = document.getElementById("demoTimer");
const demoProgress = document.getElementById("demoProgress");
const demoStageText = document.getElementById("demoStageText");
const demoPlayBtn = document.getElementById("demoPlayBtn");
const demoRestartBtn = document.getElementById("demoRestartBtn");

let seconds = 0;
let isRunning = true;

function updateDemoUI() {
  const padded = String(seconds).padStart(2, "0");
  demoTimer.textContent = `${padded}s / 18s`;
  demoProgress.style.width = `${(seconds / 18) * 100}%`;

  if (seconds < 6) {
    demoStageText.textContent =
      "Stage 1 (0–6s): Weak AC audio enters Pin 3 through 47μF capacitor; 9V DC powers Pin 6.";
  } else if (seconds < 12) {
    demoStageText.textContent =
      "Stage 2 (6–12s): LM386 amplifies AC signal 20x with a +4.5V DC offset at Pin 5.";
  } else {
    demoStageText.textContent =
      "Stage 3 (12–18s): 470μF capacitor blocks DC offset; pure amplified AC drives the 8Ω speaker.";
  }
}

setInterval(() => {
  if (!isRunning) return;
  seconds = seconds >= 18 ? 0 : seconds + 1;
  updateDemoUI();
}, 1000);

demoPlayBtn.addEventListener("click", () => {
  isRunning = !isRunning;
  demoPlayBtn.textContent = isRunning ? "Pause" : "Play";
});

demoRestartBtn.addEventListener("click", () => {
  seconds = 0;
  isRunning = true;
  demoPlayBtn.textContent = "Pause";
  updateDemoUI();
});

// Initialize on load
updateDemoUI();