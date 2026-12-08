// A part name (<span class="part">) shows its photo while the pointer or the
// keyboard focus rests on it. The card floats in <body>, not inside the name:
// tables scroll sideways in their own box, and a card inside one was cut off
// at its edge.
(function () {
  var GAP_PX = 8;     // between the name and the card
  var MARGIN_PX = 12; // between the card and the window edge

  // Material writes the path from this page to the site root into #__config;
  // the part photos live there, the same for every language and page depth.
  function siteRoot() {
    var cfg = document.getElementById("__config");
    try { return JSON.parse(cfg.textContent).base || "."; } catch (e) { return "."; }
  }

  function init() {
    var pop = document.createElement("div");
    pop.className = "part-pop";
    pop.setAttribute("aria-hidden", "true");
    document.body.appendChild(pop);

    function place(name) {
      var r = name.getBoundingClientRect();
      var w = pop.offsetWidth, h = pop.offsetHeight;
      var left = Math.min(Math.max(r.left, MARGIN_PX), window.innerWidth - w - MARGIN_PX);
      var below = r.bottom + GAP_PX;
      var top = below + h <= window.innerHeight - MARGIN_PX ? below : r.top - GAP_PX - h;
      pop.style.left = Math.max(left, MARGIN_PX) + "px";
      pop.style.top = Math.max(top, MARGIN_PX) + "px";
    }

    function show(name) {
      var card = name.querySelector(".part-card");
      if (!card) return;
      pop.innerHTML = "";
      if (name.dataset.img) {
        var img = document.createElement("img");
        img.alt = "";
        img.src = siteRoot() + "/assets/images/parts/" + name.dataset.img + ".png";
        img.addEventListener("load", function () { place(name); });
        pop.appendChild(img);
      }
      pop.appendChild(document.createTextNode(card.textContent));
      pop.classList.add("shown");
      place(name);
    }

    function hide() { pop.classList.remove("shown"); }

    document.querySelectorAll(".md-typeset .part").forEach(function (name) {
      name.addEventListener("mouseenter", function () { show(name); });
      name.addEventListener("focus", function () { show(name); });
      name.addEventListener("mouseleave", hide);
      name.addEventListener("blur", hide);
    });
    window.addEventListener("scroll", hide, { passive: true });
  }

  if (document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init);
})();
