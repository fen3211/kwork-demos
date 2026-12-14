(function () {
  try {
    var t = localStorage.getItem("zvukkadr_theme");
    var theme = t === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = "light";
  }
})();
