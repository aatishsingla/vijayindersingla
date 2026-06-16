/* =========================================================
   Vijay Inder Singla — flowing hero filmstrip
   Photos: assets/photos/p01.jpg … p27.jpg
   Continuous, seamless marquee · pauses on hover · zoom on hover.
   ========================================================= */
(function () {
  "use strict";

  var TOTAL = 27;
  var SECONDS_PER_PHOTO = 5;     // flow speed (higher = slower)

  var strip = document.getElementById("strip");
  var track = document.getElementById("track");
  if (!strip || !track) return;

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  // Build one set of photo tiles
  function buildSet(hidden) {
    var frag = document.createDocumentFragment();
    for (var i = 1; i <= TOTAL; i++) {
      var item = document.createElement("div");
      item.className = "strip__item";
      if (hidden) item.setAttribute("aria-hidden", "true");

      var img = document.createElement("img");
      img.src = "assets/photos/p" + pad(i) + ".jpg";
      img.alt = hidden ? "" : "Vijay Inder Singla — public interaction " + i;
      img.loading = "eager";   // marquee scrolls itself — fetch up front, not on viewport proximity
      img.decoding = "async";
      img.setAttribute("fetchpriority", hidden ? "low" : "high");
      img.draggable = false;

      item.appendChild(img);
      frag.appendChild(item);
    }
    return frag;
  }

  // Two identical copies → translateX(-50%) loops seamlessly
  track.appendChild(buildSet(false));
  track.appendChild(buildSet(true));

  // Pace scales with the number of photos so the flow stays even
  track.style.setProperty("--dur", (TOTAL * SECONDS_PER_PHOTO) + "s");

  // ---- pause control (single source of truth via a class) ----
  // Using a class — never inline styles — so hover works every time
  // and never conflicts with the tab-visibility pause.
  var hovering = false;
  function applyPause() {
    track.classList.toggle("is-paused", hovering || document.hidden);
  }
  strip.addEventListener("mouseenter", function () { hovering = true;  applyPause(); });
  strip.addEventListener("mouseleave", function () { hovering = false; applyPause(); });
  document.addEventListener("visibilitychange", applyPause);
})();
