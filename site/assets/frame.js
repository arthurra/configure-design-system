// Runs in each live example. A link or a form in an example does not leave the page, and the
// filter drawer opens and closes as it does in the apps.
document.addEventListener("click", function (e) {
  if (e.target.closest("a[href]")) e.preventDefault();
  var layout = e.target.closest(".filter-layout--drawer"); if (!layout) return;
  var toggle = layout.querySelector(".filter-layout__toggle");
  if (e.target.closest(".filter-layout__toggle")) {
    layout.classList.add("filter-layout--open"); toggle.setAttribute("aria-expanded", "true");
    requestAnimationFrame(function () { requestAnimationFrame(function () { var b = layout.querySelector(".filter-layout__drawer-header button"); if (b) b.focus(); }); });
  } else if (e.target.closest(".filter-layout__overlay, .filter-layout__drawer-header button, .filter-layout__drawer-footer button")) {
    layout.classList.remove("filter-layout--open"); if (toggle) { toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
  }
});
document.addEventListener("submit", function (e) { e.preventDefault(); });
