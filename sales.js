/* Buchangebot und interne Sprunglinks */
(function () {
  "use strict";
  function url() {
    var u = (window.ES_CONFIG && window.ES_CONFIG.GUMROAD_URL) || "";
    u = String(u).trim();
    return /^https:\/\//i.test(u) ? u : "";
  }
  function update() {
    var u = url(), en = document.documentElement.lang === "en";
    document.querySelectorAll("[data-buy]").forEach(function (a) {
      a.hidden = !u;
      if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer"; }
      else { a.href = "#"; }
    });
    document.querySelectorAll("[data-buy-soon]").forEach(function (b) { b.hidden = !!u; });
    document.querySelectorAll("[data-publisher]").forEach(function (a) {
      a.textContent = en
        ? "Publishers: If you are interested, we can create an expanded version of the book together – write to me."
        : "Verlage: Bei Interesse entsteht gemeinsam eine erweiterte Version des Buchs – schreib mir.";
      a.href = "mailto:brandtrobin1007@gmail.com?subject=" + encodeURIComponent(en ? "WORK 2030 – Publisher enquiry" : "WORK 2030 – Anfrage Verlag");
    });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href="#hero-book"],a[href="#result-book-title"]');
    if (!a) return;
    e.preventDefault();
    var el = document.getElementById(a.getAttribute("href").slice(1));
    if (el) {
      var still = document.body.classList.contains("motion-off") || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    }
  });
  new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  window.ES_SALES = { update: update };
  update();
})();
