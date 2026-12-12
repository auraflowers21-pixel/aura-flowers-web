
/* =================== CONFIGURATION — edit here =================== */
const CONFIG = {
  whatsapp: "17865102198",                 // WhatsApp number, digits only (confirm)
  phone: "+13058575723",
  img: "/assets/img/",
  api: "/api/booking",                      // serverless endpoint (see /api/booking.js)
  turnstileSiteKey: "",                     // Cloudflare Turnstile PUBLIC site key (the secret lives only on the server)
  deposit: { type: "fixed", amount: 500 },  // or { type: "percent", amount: 30 }
  // Hosted checkout (Stripe Payment Link or Square checkout link). Leave "" to send guests to WhatsApp for a payment link.
  // The booking reference is appended as ?client_reference_id=GT-XXXX (Stripe reads it automatically).
  paymentUrl: "",
  paymentMethods: ["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay"],
  // Add-ons: set price to a number to add it to the total, or null to quote it on confirmation
  addons: [
    { id: "toys",  en: "Water toys package", es: "Pack de juguetes acuáticos", price: null },
    { id: "deco",  en: "Decorations",        es: "Decoración",                 price: null },
    { id: "food",  en: "Catering",           es: "Catering",                   price: null },
    { id: "photo", en: "Photographer",       es: "Fotógrafo",                  price: null }
  ]
};

/* =================== REAL FLEET =================== */
const BOATS = [
  {n:"Remedy",s:"remedy",ft:50,m:"Cruiser Sport Flybridge",mar:"Miami Beach Marina",g:13,h:1400,f:1800,i:"remedy-50ft-yacht-rental-miami.webp",p:1},
  {n:"The One",s:"theone",ft:68,m:"Azimut",mar:"Venetian Marina",g:13,h:3400,f:4400,i:"the-one-68ft-azimut-yacht-miami.webp",p:2},
  {n:"The Ark",s:"the-ark",ft:52,m:"Beneteau Flybridge",mar:"Miami",g:13,h:1700,f:2100,i:"the-ark-52ft-beneteau-yacht-miami.webp",p:3},
  {n:"Summer Girl",s:"summergirl",ft:55,m:"Cruiser Sport Flybridge",mar:"Miami",g:13,h:1600,f:2000,i:"summer-girl-55ft-yacht-miami.webp",p:4},
  {n:"Champagne Shower",s:"champagneshowers",ft:50,m:"Party Boat",mar:"Bayside Miami",g:40,h:1800,f:2400,i:"champagne-shower-party-boat-miami.webp",p:5,party:1},
  {n:"Day Dreamin'",s:"daydreamin",ft:90,m:"Azimut · Jacuzzi",mar:"Miami Beach Marina",g:13,h:4300,f:5300,i:"day-dreamin-90ft-azimut-jacuzzi-miami.webp",p:6,jac:1},
  {n:"2 Pink",s:"rodman-48",ft:48,m:"Rodman Flybridge",mar:"DKR Marina",g:13,h:1400,f:1800,i:"2-pink-48ft-rodman-yacht-miami.webp",p:7},
  {n:"Deon",s:"azimut-66-deon",ft:66,m:"Azimut Flybridge",mar:"Venetian Marina",g:13,h:2600,f:3100,i:"deon-66ft-azimut-yacht-miami.webp",p:8},
  {n:"Endless Summer",s:"sea-ray-60",ft:60,m:"Sea Ray Sundancer",mar:"Venetian Marina",g:13,h:1600,f:2100,i:"endless-summer-60ft-sea-ray-miami.webp",p:9},
  {n:"2 Tifany",s:"2tifany",ft:60,m:"Sunseeker Predator",mar:"DKR Marina",g:13,h:1700,f:2100,i:"2-tifany-60ft-sunseeker-miami.webp",p:10},
  {n:"AZ",s:"azimut-55",ft:55,m:"Azimut Flybridge",mar:"Miami",g:13,h:1800,f:2200,i:"az-55ft-azimut-yacht-miami.webp",p:11},
  {n:"Start Me Up",s:"startmeup",ft:80,m:"Sunseeker",mar:"Miami Beach Marina",g:13,h:4500,f:5500,i:"start-me-up-80ft-sunseeker-miami.webp",p:12},
  {n:"Mistral",s:"mistral",ft:90,m:"Sunseeker 90' · Jacuzzi",mar:"Venetian Marina",g:13,h:3100,f:4100,i:"mistral-90ft-sunseeker-jacuzzi-miami.webp",p:13,jac:1},
  {n:"Acqua",s:"acqua",ft:90,m:"Azimut · Jacuzzi",mar:"Miami River",g:13,h:3100,f:4100,i:"acqua-90ft-azimut-jacuzzi-miami.webp",p:14,jac:1},
  {n:"Deep Blue",s:"deep-blue-90",ft:90,m:"Sunseeker · Jacuzzi",mar:"Miami River",g:13,h:3100,f:4100,i:"deep-blue-90ft-sunseeker-miami.webp",p:15,jac:1},
  {n:"Bearpaw",s:"bearpaw",ft:105,m:"Azimut · Jacuzzi",mar:"Miami River",g:13,h:4500,f:6000,i:"bearpaw-105ft-azimut-superyacht-miami.webp",p:16,jac:1}
];

/* =================== SPANISH TEXT =================== */
const ES = {
 top:"<b>Precio todo incluido</b> · Capitán, combustible y bebidas incluidos · Reserva online en 2 minutos",
 n1:"Yates",n2:"Ocasiones",n3:"Destinos",n4:"Cómo funciona",n5:"Preguntas",book_now:"Reservar",
 pill:"Respuesta rápida por WhatsApp · Miami Beach Marina",
 h1:'Alquiler de yates en Miami Beach, <span class="it">todo incluido.</span>',
 sub:"Yates privados de 48 a 105 pies con capitán, marinero, combustible, hielo y bebidas incluidos. Elige tu fecha, reserva con un depósito y solo trae a tus amigos.",
 cta1:"Ver yates y precios",cta2:"Preguntar por WhatsApp",
 s_t:"Planea tu salida",s_s:"Te mostramos los yates para tu grupo y presupuesto.",l_date:"Fecha",l_guests:"Personas",l_budget:"Presupuesto (4 h)",l_occ:"Ocasión",
 b_all:"Cualquiera",b1:"Menos de $2,000",b2:"Hasta $3,500",b3:"Superyate",o1:"Cumpleaños",o2:"Despedida",o3:"Atardecer",o4:"Día en el sandbar",o5:"Empresa",o6:"Solo diversión",
 s_btn:"Ver yates disponibles",m1:"✓ Sin cargos ocultos",m2:"✓ Depósito seguro",
 st1:"99 reseñas en Boatwork",st2:"yates de 48 a 105 pies",st3:"seguidores en Instagram",st4:"navegando Miami desde",
 inc_k:"Precios claros",inc_t:'El precio que ves es <span class="it">el que pagas</span>',inc_l:"Todo lo necesario para un gran día en el agua viene con cada yate. Sin recargo de combustible, sin tasa de tripulación, sin sorpresas en el muelle.",
 inc_c:"Lo único extra el día de la salida: una retención reembolsable en tarjeta y la propina opcional a la tripulación (10–15%).",
 i1:"Capitán con licencia",i1s:"Navega y planea tu ruta",i2:"Marinero / azafata",i2s:"Atiende a tu grupo",i3:"Combustible",i3s:"Incluido en cualquier ruta",i4:"Hielo y neveras",i4s:"Trae tus bebidas",i5:"Agua y refrescos",i5s:"A bordo",i6:"Seguro de alquiler",i6s:"De principio a fin",
 fl_k:"La flota",fl_t:"Elige tu yate",fl_l:"Precios reales por 4 o 6 horas, todo incluido. Reserva online en dos minutos.",
 c1:"Todos",c2:"Menos de $2,000",c3:"60–80 pies",c4:"Con jacuzzi",c5:"Hasta 40 personas",so1:"Más populares",so2:"Precio: menor a mayor",so3:"Precio: mayor a menor",so4:"Más grandes primero",
 fl_n:"Precios en USD. Hasta 13 personas por yate (40 en el party boat).",
 oc_k:"Pensado para tu plan",oc_t:'¿Qué <span class="it">celebramos?</span>',oc_l:"Cuéntanos la ocasión y te recomendamos yate, ruta y extras.",
 t1:"Cumpleaños en yate",t1p:"Decoración, tu música y el momento de la tarta en la bahía de Biscayne. Nuestra experiencia más reservada.",t2:"Despedida en barco",t2p:"Sandbar, flotadores y decoración lista para fotos.",t3:"Paseo al atardecer",t3p:"La hora dorada pasando por Star Island y el skyline.",t4:"Eventos de empresa",t4p:"Clientes y equipos a bordo de un superyate.",t5:"Grupos de hasta 40",t5p:"Nuestro party boat de 50 pies o varios yates juntos.",go:"Organizarlo →",
 de_k:"A dónde vamos",de_t:"Los mejores rincones de Miami en barco",de_l:"Tu capitán diseña la ruta para tu grupo. Estos son los favoritos de nuestros clientes.",
 d1:"Agua cristalina y poco profunda, y el ambiente más animado de los fines de semana.",d2:"Pasa junto a las mansiones de famosos en la bahía de Biscayne.",d3:"Un sandbar más tranquilo cerca de Key Biscayne para nadar y hacer paddle.",d4:"La icónica costa de Indian Creek y Collins Avenue.",d5t:"Skyline de Downtown",d5:"Brickell y el centro de Miami iluminados en la hora dorada.",d6:"Casas históricas sobre pilotes en medio de la bahía.",
 ad_k:"Hazlo inolvidable",ad_t:"Extras que organizamos por ti",ad_l:"Añádelos al reservar. Todo estará listo antes de embarcar.",
 a1:"Juguetes acuáticos",a1s:"Paddleboards, sea scooter, islas hinchables",a2:"Decoración",a2s:"Cumpleaños, despedidas, pedidas",a3:"Catering",a3s:"Bandejas, sushi y más servido a bordo",a4:"Fotógrafo",a4s:"Fotos y reels profesionales de tu día",
 ho_k:"Tranquilidad",ho_t:"Reserva en 4 pasos",p1:"Elige yate y fecha",p1p:"Escoge yate, hora de salida y duración. Añade extras.",p2:"Paga el depósito",p2p:"Asegura tu fecha con un depósito online seguro. Confirmación al instante.",p3:"Firma y prepárate",p3p:"Unos días antes firmas el contrato y recibes las instrucciones de embarque.",p4:"Embarca y disfruta",p4p:"Pagas el resto en el muelle y zarpas. Asegurado de principio a fin.",
 pb1:"Pagos online seguros.",pb2:"Los datos de tu tarjeta los gestiona nuestro proveedor de pagos y nunca se guardan en esta web.",
 ga_k:"En el agua",ga_t:"La vida a bordo",re_k:"Nuestros clientes confían en nosotros",re_t:"Clientes reales, buenos momentos reales",re_bw:"99 en Boatwork",re_g:"Reseñas en Google",
 rg1:"Reseña de Google · sept. 2025",rg2:"Reseña de Google · sept. 2025",rg3:"Reseña de Google · ago. 2025",re_n:"Reseñas mostradas en su idioma original (inglés).",
 fq_k:"Bueno saberlo",fq_t:"Alquilar un yate en Miami: tus dudas",fq_l:"¿Aún tienes dudas? Escríbenos y una persona real te responde en minutos.",
 q1:"¿Cómo reservo y pago?",a1q:"Elige yate, fecha, hora y duración, y paga el depósito online para asegurar la fecha. El resto se paga el día de la salida. También puedes solicitar la reserva por WhatsApp y pagar después con un enlace de pago seguro.",
 q2:"¿Qué incluye el precio?",a2q:"Todos los alquileres incluyen capitán y marinero, combustible, hielo y refrescos. No se añaden cargos ocultos al final.",
 q3:"¿Pagaré algo más el día de la salida?",a3q:"El resto del alquiler. La mayoría de propietarios hacen además una retención reembolsable en tarjeta según el tamaño del barco, indicada en el contrato. Se sugiere una propina del 10–15% para la tripulación, pero no es obligatoria.",
 q4:"¿Mi alquiler está asegurado?",a4q:"Sí. Todos los barcos tienen seguro de alquiler de principio a fin.",q5:"¿Necesito experiencia navegando?",a5q:"No. Todos los alquileres incluyen capitán y marinero profesionales.",
 q6:"¿Cuántas personas pueden venir?",a6q:"La mayoría de yates admiten hasta 13 personas, el límite de la Guardia Costera de EE. UU. Para grupos más grandes hay un party boat de 50 pies para 40 personas o varios yates juntos.",
 fi_t:"Los fines de semana se llenan rápido",fi_p:"Asegura tu fecha hoy con un depósito, o cuéntanos tu plan y recibe opciones en minutos.",fi_b:"Reservar mi fecha",
 cta1:"Reserva tu yate",cta1b:"Ver yates y precios",ck:"Configurar cookies",
 fo:"Alquiler de yates boutique en Miami Beach. Precio todo incluido, barcos y tripulaciones verificados.",fh1:"Alquileres",fh2:"Destinos",fh3:"Empresa",fl1:"Todos los yates",fl3:"Términos y condiciones",fl4:"Política de privacidad",rights:"Todos los derechos reservados.",lg:"Alquiler de yates · Miami Beach · Bahía de Biscayne · Key Biscayne",mb1:"Llamar",
 bk_t:"Reserva tu yate",l_time:"Hora de salida",dh:"Media jornada · 4 h",df:"Jornada completa · 6 h",l_add:"Extras",l_name:"Nombre completo",l_phone:"Teléfono / WhatsApp",l_notes:"¿Algo que debamos saber? (opcional)",
 terms:'Acepto los <a href="https://chartergoodtimes.com/terms-and-conditions/" target="_blank" rel="noopener">términos y condiciones</a> y entiendo que el resto se paga el día de la salida.',
 next:"Continuar",req:"Solicitar por WhatsApp · pagar después",back:"← Volver",sec:"Pago seguro · los datos de tu tarjeta nunca pasan por esta web"
};
const UI = {
 en:{half:"4 h",full:"6 h",from:"from",guests:"guests",reserve:"Reserve",details:"Details",ft:"ft",top:"Most booked",jac:"Jacuzzi",party:"Up to 40",
   quote:"quoted on confirmation",charter:"Charter",addons:"Add-ons",total:"Total",due:"Due today (deposit)",bal:"Balance at boarding",
   addq:"Add-ons are priced when we confirm your booking.",hold:"Plus a refundable security hold on the day.",pay:"Pay {x} deposit securely",payWa:"Get my secure payment link",
   e_date:"Please choose a date.",e_form:"Please fill in your name, phone, a valid email and accept the terms.",
   wa_hi:"Hi Good Times Charters! I'd like to book",wa_gen:"Hi Good Times Charters! I'd like to check availability.",ref:"Booking ref",
   none:"No yachts match these filters.",title:"Yacht Rental Miami Beach from $1,400 | Good Times Charters"},
 es:{half:"4 h",full:"6 h",from:"desde",guests:"personas",reserve:"Reservar",details:"Detalles",ft:"pies",top:"Más reservado",jac:"Jacuzzi",party:"Hasta 40",
   quote:"se presupuesta al confirmar",charter:"Alquiler",addons:"Extras",total:"Total",due:"A pagar hoy (depósito)",bal:"Resto al embarcar",
   addq:"Los extras se presupuestan al confirmar tu reserva.",hold:"Más una retención reembolsable el día de la salida.",pay:"Pagar depósito de {x}",payWa:"Recibir mi enlace de pago seguro",
   e_date:"Elige una fecha.",e_form:"Rellena nombre, teléfono, un email válido y acepta los términos.",
   wa_hi:"¡Hola Good Times Charters! Quiero reservar",wa_gen:"¡Hola Good Times Charters! Quiero consultar disponibilidad.",ref:"Ref. reserva",
   none:"Ningún yate coincide con estos filtros.",title:"Alquiler de Yates en Miami Beach | Good Times Charters"}
};

/* =================== APP =================== */
window.gtcTs = () => window.turnstile.render("#turnstile", { sitekey: CONFIG.turnstileSiteKey, size: "flexible" });
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const money = n => "$" + Number(n).toLocaleString("en-US");
const EN = {}; $$("[data-i18n]").forEach(el => EN[el.dataset.i18n] ??= el.innerHTML);
let lang = "en", filter = "all", sortBy = "pop", maxBudget = null;
window.dataLayer = window.dataLayer || [];
const track = (event, data) => { window.dataLayer.push(Object.assign({event}, data || {})); if (window.gtag) window.gtag("event", event, data || {}); };
const t = k => UI[lang][k];
const wa = msg => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);

function cardHTML(b){
  const badge = b.p <= 2 ? `<span class="tag r">${t("top")}</span>` : b.party ? `<span class="tag r">${t("party")}</span>` : b.jac ? `<span class="tag r">${t("jac")}</span>` : "";
  const nm = b.n.replace(/'/g,"&#39;");
  return `<article class="card">
    <div class="media"><img src="${CONFIG.img+b.i}" alt="${nm}, ${b.ft} ft ${b.m.replace(" · Jacuzzi"," with jacuzzi")} yacht for rent in Miami" loading="lazy" decoding="async" width="800" height="550">
      <span class="tag">${b.ft} ${t("ft")}</span>${badge}</div>
    <div class="bd"><h3>${nm}</h3><div class="mdl">${b.m}</div>
      <div class="facts"><span>👥 ${b.g} ${t("guests")}</span><span>⚓ ${b.mar}</span></div>
      <div class="price"><span>${t("from")}</span><b>${money(b.h)}</b><span>/ ${t("half")}</span><small>${money(b.f)} / ${t("full")}</small></div>
      <div class="act"><button class="btn b-sec js-book" data-boat="${b.s}">${t("reserve")}</button>
        <a class="btn b-line wa-ico" href="${wa(t("wa_gen")+" "+b.n+" ("+b.ft+" ft)")}" target="_blank" rel="noopener" aria-label="WhatsApp ${nm}" data-track="wa_card">💬</a></div>
    </div></article>`;
}
function renderFleet(){
  let L = BOATS.filter(b => filter==="all" || (filter==="budget"&&b.h<2000) || (filter==="mid"&&b.ft>=60&&b.ft<=80) || (filter==="jac"&&b.jac) || (filter==="party"&&b.party));
  if (maxBudget) L = L.filter(b => maxBudget===9999 ? b.h>=3000 : b.h<=maxBudget);
  const S = {pop:(a,b)=>a.p-b.p, low:(a,b)=>a.h-b.h, high:(a,b)=>b.h-a.h, size:(a,b)=>b.ft-a.ft};
  L.sort(S[sortBy]);
  $("#grid").innerHTML = L.length ? L.map(cardHTML).join("") : `<p class="fnote" style="grid-column:1/-1">${t("none")}</p>`;
}
function updateWa(){ $$(".js-wa").forEach(a => { a.href = wa(t("wa_gen") + (a.dataset.occ ? " (" + a.dataset.occ + ")" : "")); a.target="_blank"; a.rel="noopener"; }); }
function setLang(l){
  lang = l; const D = l==="es" ? ES : EN;
  $$("[data-i18n]").forEach(el => { const v = D[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
  document.documentElement.lang = l; document.title = t("title");
  try{ localStorage.setItem("gtc_lang", l); }catch(e){}
  renderFleet(); updateWa(); fillAddons(); updateBooking();
}

/* ---------- Booking ---------- */
const bk = { boat: BOATS[0], dur: "h", guests: 8, adds: new Set(), ref: "" };
const today = (() => { const d = new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); })();
$("#bkBoat").innerHTML = BOATS.slice().sort((a,b)=>a.h-b.h).map(b => `<option value="${b.s}">${b.n} · ${b.ft} ft</option>`).join("");
function fillAddons(){
  $("#bkAdds").innerHTML = CONFIG.addons.map(a => `<label><input type="checkbox" value="${a.id}" ${bk.adds.has(a.id)?"checked":""}> ${a[lang]} <em>${a.price!=null ? "+"+money(a.price) : t("quote")}</em></label>`).join("");
}
function totals(){
  const charter = bk.dur==="h" ? bk.boat.h : bk.boat.f;
  const addSum = CONFIG.addons.filter(a => bk.adds.has(a.id) && a.price!=null).reduce((s,a)=>s+a.price,0);
  const total = charter + addSum;
  const dep = Math.min(total, CONFIG.deposit.type==="percent" ? Math.round(total*CONFIG.deposit.amount/100) : CONFIG.deposit.amount);
  const quoted = CONFIG.addons.some(a => bk.adds.has(a.id) && a.price==null);
  return {charter, addSum, total, dep, bal: total-dep, quoted};
}
function updateBooking(){
  const b = bk.boat, T = totals();
  $("#bkBoat").value = b.s;
  $("#bkImg").src = CONFIG.img + b.i; $("#bkImg").style.display = "";
  $("#bkMeta").textContent = `${b.m} · ${b.mar} · ${b.g} ${t("guests")}`;
  $("#phH").textContent = money(b.h); $("#phF").textContent = money(b.f);
  bk.guests = Math.min(bk.guests, b.g); $("#gOut").textContent = bk.guests;
  $("#f1Total").textContent = money(T.total);
  $("#sum").innerHTML = `
    <div class="ln"><span>${t("charter")} · ${b.n} · ${bk.dur==="h"?"4 h":"6 h"}</span><span>${money(T.charter)}</span></div>
    ${T.addSum ? `<div class="ln"><span>${t("addons")}</span><span>${money(T.addSum)}</span></div>` : ""}
    <div class="ln t"><span>${t("total")}</span><span>${money(T.total)}</span></div>
    <div class="ln due"><span>${t("due")}</span><span>${money(T.dep)}</span></div>
    <div class="ln"><span>${t("bal")}</span><span>${money(T.bal)}</span></div>
    <small>${T.quoted ? t("addq")+" " : ""}${t("hold")}</small>`;
  $("#payBtn").textContent = CONFIG.paymentUrl ? t("pay").replace("{x}", money(T.dep)) : t("payWa");
}
function openBooking(slug){
  if (slug) bk.boat = BOATS.find(b => b.s===slug) || bk.boat;
  if (!$("#bkDate").value) $("#bkDate").value = $("#sDate").value || "";
  bk.ref = "GT-" + Math.random().toString(36).slice(2,7).toUpperCase();
  showStep(1); updateBooking(); openedAt.t = Date.now();
  if (CONFIG.turnstileSiteKey && !window.__ts) { window.__ts = 1; const s = document.createElement("script"); s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=gtcTs"; s.async = true; document.head.appendChild(s); }
  $("#drawer").classList.add("on"); $("#ov").classList.add("on"); $("#drawer").setAttribute("aria-hidden","false");
  document.body.classList.add("lock"); setTimeout(()=>$("#bkDate").focus(),300);
  track("begin_checkout",{boat:bk.boat.n});
}
function closeBooking(){ $("#drawer").classList.remove("on"); $("#ov").classList.remove("on"); $("#drawer").setAttribute("aria-hidden","true"); document.body.classList.remove("lock"); }
function showStep(n){
  $("#step1").classList.toggle("hide", n!==1); $("#step2").classList.toggle("hide", n!==2);
  $("#f1").classList.toggle("hide", n!==1); $("#f2").classList.toggle("hide", n!==2);
  $("#pg2").classList.toggle("on", n===2);
}
function summaryText(){
  const T = totals(), adds = CONFIG.addons.filter(a=>bk.adds.has(a.id)).map(a=>a.en).join(", ") || "-";
  return [`${t("wa_hi")}:`, `${t("ref")}: ${bk.ref}`, `Yacht: ${bk.boat.n} (${bk.boat.ft} ft)`, `Date: ${$("#bkDate").value} · ${$("#bkTime").value}`,
    `Duration: ${bk.dur==="h"?"4 hours":"6 hours"}`, `Guests: ${bk.guests}`, `Add-ons: ${adds}`, `Total: ${money(T.total)} · Deposit: ${money(T.dep)}`,
    `Name: ${$("#bkName").value}`, `Phone: ${$("#bkPhone").value}`, `Email: ${$("#bkEmail").value}`, $("#bkNotes").value ? `Notes: ${$("#bkNotes").value}` : ""].filter(Boolean).join("\n");
}
const MSG = {
  en:{req:"This field is required.",name:"Please enter your full name.",phone:"Enter a valid phone number with country code.",email:"Enter a valid email address.",date:"Choose a date from today onwards.",terms:"Please accept the terms to continue.",spam:"Something went wrong. Please try again or message us on WhatsApp."},
  es:{req:"Este campo es obligatorio.",name:"Escribe tu nombre completo.",phone:"Escribe un teléfono válido con prefijo.",email:"Escribe un email válido.",date:"Elige una fecha a partir de hoy.",terms:"Acepta los términos para continuar.",spam:"Algo ha fallado. Inténtalo de nuevo o escríbenos por WhatsApp."}
};
const m = k => MSG[lang][k];
function setErr(id, msg){
  const el = $("#"+id), out = $("#e-"+id);
  if (el) el.setAttribute("aria-invalid", msg ? "true" : "false");
  if (out) out.textContent = msg || "";
  return !msg;
}
function checkDate(){ const v = $("#bkDate").value; return setErr("bkDate", !v || v < today ? m("date") : ""); }
function checkFields(){
  const name = $("#bkName").value.trim(), phone = $("#bkPhone").value.replace(/[\s().-]/g,""), email = $("#bkEmail").value.trim();
  const ok = [
    setErr("bkName", name.length < 2 || !/\p{L}/u.test(name) ? m("name") : ""),
    setErr("bkPhone", !/^\+?\d{7,15}$/.test(phone) ? m("phone") : ""),
    setErr("bkEmail", !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email) ? m("email") : "")
  ].every(Boolean);
  const terms = $("#bkTerms").checked;
  $("#err2").textContent = !terms ? m("terms") : "";
  if (!ok) { const first = $('#step2 [aria-invalid="true"]'); first && first.focus(); }
  return ok && terms;
}
["bkName","bkPhone","bkEmail"].forEach(id => $("#"+id).addEventListener("blur", () => { if ($("#"+id).value) checkFields(); }));
$("#bkDate").addEventListener("change", checkDate);
const openedAt = { t: 0 };
/* Sends the booking to our server: it re-validates, checks the honeypot, timing and Turnstile, and notifies the team.
   Secrets (email API key, Turnstile secret) live only in server environment variables, never in this file. */
async function sendBooking(kind){
  if (!checkFields()) return false;
  if ($("#bkCompany").value) return false;                       // honeypot filled: silently drop (bot)
  if (Date.now() - openedAt.t < 4000) { $("#err2").textContent = m("spam"); return false; }  // too fast for a human
  const T = totals();
  const payload = { kind, ref: bk.ref, boat: bk.boat.s, date: $("#bkDate").value, time: $("#bkTime").value, duration: bk.dur==="h"?4:6,
    guests: bk.guests, addons: [...bk.adds], name: $("#bkName").value.trim(), phone: $("#bkPhone").value.trim(), email: $("#bkEmail").value.trim(),
    notes: $("#bkNotes").value.trim(), lang, company: $("#bkCompany").value, elapsed: Date.now() - openedAt.t,
    turnstile: (window.turnstile && CONFIG.turnstileSiteKey) ? window.turnstile.getResponse() : "" };
  try {
    const r = await fetch(CONFIG.api, { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(payload) });
    if (r.status === 400 || r.status === 429 || r.status === 403) { $("#err2").textContent = m("spam"); return false; }
  } catch(e) { /* no server (e.g. local preview): continue to WhatsApp so the lead is not lost */ }
  return true;
}
/* events */
document.addEventListener("click", e => {
  const b = e.target.closest(".js-book"); if (b){ e.preventDefault(); openBooking(b.dataset.boat); }
  const tr = e.target.closest("[data-track]"); if (tr) track(tr.dataset.track.startsWith("call")?"call_click":"wa_click",{place:tr.dataset.track});
});
$("#dClose").onclick = closeBooking; $("#ov").onclick = closeBooking;
document.addEventListener("keydown", e => { if (e.key==="Escape") closeBooking(); });
$("#bkBoat").onchange = e => { bk.boat = BOATS.find(b=>b.s===e.target.value); updateBooking(); };
$$('#bkDur input').forEach(r => r.onchange = () => { bk.dur = r.value; updateBooking(); });
$("#gMinus").onclick = () => { bk.guests = Math.max(1, bk.guests-1); updateBooking(); };
$("#gPlus").onclick = () => { bk.guests = Math.min(bk.boat.g, bk.guests+1); updateBooking(); };
$("#bkAdds").onchange = e => { const v=e.target.value; e.target.checked ? bk.adds.add(v) : bk.adds.delete(v); updateBooking(); };
$("#toStep2").onclick = () => {
  if (!checkDate()){ $("#bkDate").focus(); return; }
  $("#recap").textContent = `${bk.boat.n} · ${$("#bkDate").value} · ${$("#bkTime").value} · ${bk.dur==="h"?"4 h":"6 h"} · ${bk.guests} ${t("guests")}`;
  showStep(2); track("add_shipping_info",{boat:bk.boat.n});
};
$("#back").onclick = () => showStep(1);
$("#payBtn").onclick = async () => {
  if (!(await sendBooking("deposit"))) return;
  const T = totals(); track("add_payment_info",{boat:bk.boat.n,value:T.dep,currency:"USD",ref:bk.ref});
  if (CONFIG.paymentUrl){
    const u = new URL(CONFIG.paymentUrl); u.searchParams.set("client_reference_id", bk.ref); u.searchParams.set("prefilled_email", $("#bkEmail").value);
    window.open(wa(summaryText()), "_blank", "noopener");   // booking details to the team
    location.href = u.toString();                            // then to secure checkout
  } else {
    window.open(wa(summaryText() + "\n\nPlease send me the secure payment link for the deposit."), "_blank", "noopener");
  }
};
$("#reqBtn").onclick = async () => { if (!(await sendBooking("request"))) return; track("generate_lead",{boat:bk.boat.n,ref:bk.ref}); window.open(wa(summaryText()), "_blank", "noopener"); };

$$(".chip").forEach(c => c.onclick = () => { filter = c.dataset.f; maxBudget = null; $$(".chip").forEach(x=>x.setAttribute("aria-pressed", x===c)); renderFleet(); track("fleet_filter",{filter}); });
$("#sort").onchange = e => { sortBy = e.target.value; renderFleet(); };
$("#search").onsubmit = e => {
  e.preventDefault();
  const g = $("#sGuests").value, bud = $("#sBudget").value;
  filter = g==="40" ? "party" : "all"; maxBudget = bud==="all" ? null : Number(bud);
  $$(".chip").forEach(x=>x.setAttribute("aria-pressed", x.dataset.f===filter));
  if ($("#sDate").value) $("#bkDate").value = $("#sDate").value;
  renderFleet(); $("#fleet").scrollIntoView({behavior:"smooth"}); track("search",{guests:g,budget:bud});
};
$(".burger").onclick = e => { const o = $("#nav").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); };
$$("#nav a").forEach(a => a.onclick = () => $("#nav").classList.remove("open"));

$("#methods").innerHTML = CONFIG.paymentMethods.map(m => `<span>${m}</span>`).join("");
$("#sDate").min = today; $("#bkDate").min = today; $("#yr").textContent = new Date().getFullYear();

const PAGE_LANG = document.documentElement.dataset.pageLang || "en";
let init = PAGE_LANG;
try { if (location.protocol === "file:" || location.hostname === "localhost") init = new URLSearchParams(location.search).get("lang") || PAGE_LANG; } catch(e){}
setLang(init);
try { const qb = new URLSearchParams(location.search).get("book"); if (qb) openBooking(qb); } catch(e){}
