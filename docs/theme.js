/* Apply the saved theme, or the system theme, before the page paints. */
(function () {
  var saved = null;
  try { saved = localStorage.getItem("infobim-theme"); } catch (err) { saved = null; }
  var theme = saved === "light" || saved === "dark"
    ? saved
    : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#101820" : "#f3f0e8");
})();
