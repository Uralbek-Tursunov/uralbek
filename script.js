
/* =================================
   1. ELEMENTS
================================= */

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

const desktopTheme = document.getElementById("desktopTheme");
const sidebarTheme = document.getElementById("sidebarTheme");

const themeButtons = [
  desktopTheme,
  sidebarTheme
];


/* =================================
   2. SIDEBAR
================================= */

function openSidebar() {
  sidebar.classList.add("open");
  overlay.classList.add("active");
  menuBtn.classList.add("active");

  menuBtn.setAttribute("aria-expanded", "true");
  menuBtn.setAttribute("aria-label", "Menyuni yopish");

  sidebar.setAttribute("aria-hidden", "false");
}

function closeSidebar() {
  sidebar.classList.remove("open");
  overlay.classList.remove("active");
  menuBtn.classList.remove("active");

  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "Menyuni ochish");

  sidebar.setAttribute("aria-hidden", "true");
}

function toggleSidebar() {
  if (sidebar.classList.contains("open")) {
    closeSidebar();
  } else {
    openSidebar();
  }
}

// Menu button
menuBtn.addEventListener("click", toggleSidebar);

// Outside click
overlay.addEventListener("click", closeSidebar);

// Escape key
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeSidebar();
  }
});

// Sidebar link click
sidebar.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", closeSidebar);
});


/* =================================
   3. DARK / LIGHT THEME
================================= */

const savedTheme = localStorage.getItem("uralbek-theme");

const systemDark = window.matchMedia(
  "(prefers-color-scheme: dark)"
).matches;

let currentTheme =
  savedTheme || (systemDark ? "dark" : "light");


function applyTheme(theme) {
  currentTheme = theme;

  document.body.classList.toggle(
    "dark",
    theme === "dark"
  );

  // Theme icons
  themeButtons.forEach(button => {
    const icon = button.querySelector(".theme-icon");

    if (icon) {
      icon.textContent =
        theme === "dark" ? "☀" : "☾";
    }
  });

  // Sidebar theme text
  const themeText =
    sidebarTheme.querySelector(".theme-text");

  if (themeText) {
    themeText.textContent =
      theme === "dark"
        ? "Kunduzgi rejim"
        : "Tungi rejim";
  }

  // Browser theme color
  document.querySelector(
    'meta[name="theme-color"]'
  ).setAttribute(
    "content",
    theme === "dark" ? "#101827" : "#ffffff"
  );

  // Save preference
  try {
    localStorage.setItem("uralbek-theme", theme);
  } catch (error) {
    console.warn("Theme saqlanmadi:", error);
  }
}


function toggleTheme() {
  const newTheme =
    currentTheme === "dark" ? "light" : "dark";

  applyTheme(newTheme);
}


// Both theme buttons
themeButtons.forEach(button => {
  button.addEventListener("click", toggleTheme);
});


/* =================================
   4. INITIALIZATION
================================= */

applyTheme(currentTheme);

