// Language and theme selectors.
// The theme is applied before the page paints by the small script in each page's <head>.
(function () {
  var root = document.documentElement;

  function store(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch (e) { /* storage blocked: the choice lasts for this page only */ }
  }

  // Theme: light, dark or system (the default, which follows the device).
  var buttons = document.querySelectorAll("[data-theme-choice]");
  function showTheme(choice) {
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-theme-choice") === choice));
    });
  }
  showTheme(root.getAttribute("data-theme") || "system");
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var choice = b.getAttribute("data-theme-choice");
      if (choice === "system") {
        root.removeAttribute("data-theme");
        store("gremio-theme", null);
      } else {
        root.setAttribute("data-theme", choice);
        store("gremio-theme", choice);
      }
      showTheme(choice);
    });
  });

  // Language: remember the choice and keep the section the reader is on.
  document.querySelectorAll("[data-lang-choice]").forEach(function (a) {
    a.addEventListener("click", function (event) {
      store("gremio-lang", a.getAttribute("data-lang-choice"));
      if (location.hash) {
        event.preventDefault();
        location.href = a.getAttribute("href") + location.hash;
      }
    });
  });
})();
