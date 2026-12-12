/* Cookie consent + analytics (Google Consent Mode v2).
   Nothing that sets cookies loads until the visitor accepts. Vercel Web Analytics is cookieless and always on. */
(function () {
  var GA_ID = "";            // ← your GA4 Measurement ID, e.g. "G-ABC123XYZ" (public ID, not a secret)
  var KEY = "gtc_consent_v1";
  var es = (document.documentElement.lang || "en").indexOf("es") === 0;
  var T = es ? {
    t: "Usamos cookies", p: "Usamos cookies de analítica para saber qué funciona en la web y mejorarla. Puedes aceptarlas, rechazarlas o elegir.",
    a: "Aceptar", r: "Rechazar", s: "Elegir", save: "Guardar", n: "Necesarias (siempre activas)", an: "Analítica (Google Analytics)", ad: "Publicidad (Google Ads, Meta)",
    more: "Más información", href: "/es/privacidad/#cookies"
  } : {
    t: "We use cookies", p: "We use analytics cookies to understand what works on this site and improve it. Accept, reject or choose.",
    a: "Accept", r: "Reject", s: "Choose", save: "Save", n: "Necessary (always on)", an: "Analytics (Google Analytics)", ad: "Advertising (Google Ads, Meta)",
    more: "Learn more", href: "/privacy/#cookies"
  };

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", wait_for_update: 500 });
  gtag("js", new Date());

  function read() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function loadGA() {
    if (!GA_ID || window.__ga) return; window.__ga = 1;
    var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID; document.head.appendChild(s);
    gtag("config", GA_ID, { anonymize_ip: true });
  }
  function apply(c) {
    gtag("consent", "update", {
      analytics_storage: c.analytics ? "granted" : "denied",
      ad_storage: c.ads ? "granted" : "denied", ad_user_data: c.ads ? "granted" : "denied", ad_personalization: c.ads ? "granted" : "denied"
    });
    if (c.analytics || c.ads) loadGA();
  }
  function save(c) { c.ts = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} apply(c); close(); }
  var box;
  function close() { if (box) { box.remove(); box = null; } }
  function open(prefs) {
    close(); prefs = prefs || {};
    box = document.createElement("div"); box.className = "ck"; box.setAttribute("role", "dialog"); box.setAttribute("aria-live", "polite"); box.setAttribute("aria-label", T.t);
    box.innerHTML = '<b>' + T.t + '</b><p>' + T.p + ' <a href="' + T.href + '">' + T.more + '</a></p>' +
      '<div class="opts"><label><input type="checkbox" checked disabled> ' + T.n + '</label>' +
      '<label><input type="checkbox" id="ckA"' + (prefs.analytics ? " checked" : "") + '> ' + T.an + '</label>' +
      '<label><input type="checkbox" id="ckM"' + (prefs.ads ? " checked" : "") + '> ' + T.ad + '</label></div>' +
      '<div class="row"><button type="button" data-k="r">' + T.r + '</button><button type="button" data-k="s">' + T.s + '</button><button type="button" data-k="a">' + T.a + '</button></div>';
    box.addEventListener("click", function (e) {
      var k = e.target.getAttribute && e.target.getAttribute("data-k"); if (!k) return;
      if (k === "a") save({ analytics: true, ads: true });
      else if (k === "r") save({ analytics: false, ads: false });
      else if (k === "s") {
        if (!box.classList.contains("more")) { box.classList.add("more"); e.target.textContent = T.save; }
        else save({ analytics: box.querySelector("#ckA").checked, ads: box.querySelector("#ckM").checked });
      }
    });
    document.body.appendChild(box);
  }
  var c = read();
  if (c) apply(c);
  document.addEventListener("DOMContentLoaded", function () {
    if (!read()) open();
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest(".js-cookie-settings")) { e.preventDefault(); open(read() || {}); var b = box.querySelector('[data-k="s"]'); b.click(); }
    });
  });
})();
