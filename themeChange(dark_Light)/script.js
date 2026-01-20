const toggleBtn = document.querySelector("#themeToggle");
const body = document.body;

// localStorage key
const THEME_KEY = "theme";

// 1️⃣ Load theme on page load
const savedTheme = localStorage.getItem(THEME_KEY);

if (savedTheme) {
  body.classList.add(savedTheme);
  toggleBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";
} else {
  // system preference detect
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  toggleBtn.textContent = systemDark ? "☀️" : "🌙";
}

// 2️⃣ Toggle theme manually
toggleBtn.addEventListener("click", () => {
  const isDark = body.classList.contains("dark");

  body.classList.remove("dark", "light");

  if (isDark) {
    body.classList.add("light");
    localStorage.setItem(THEME_KEY, "light");
    toggleBtn.textContent = "🌙";
  } else {
    body.classList.add("dark");
    localStorage.setItem(THEME_KEY, "dark");
    toggleBtn.textContent = "☀️";
  }
});
