(function () {
  var root = document.documentElement;
  root.classList.remove("no-js");
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-resolved", dark ? "dark" : "light");
})();
