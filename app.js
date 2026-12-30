/* Engpass-Scanner – läuft komplett im Browser. Keine Netzwerkaufrufe, kein Tracking. */
(function () {
  "use strict";
  var D = window.ES_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var T = {
    de: {
      heroEyebrow: "WORK 2030 · MISSION 01", heroTitle: "Finde deine Nische.",
      heroSub: "Deine Interessen + deine Erfahrung = dein Engpass, den du lösen kannst.",
      heroLead: "Jedes Business hat einen Engpass. Wer ihn löst, schafft Wert. Der Scanner verbindet, was du gern machst, mit dem, was du schon kannst, und zeigt dir 3 bis 5 konkrete Ideen, wie du mit KI Probleme für andere löst.",
      start: "Scan starten", fact1: "3 Schritte · ca. 2 Minuten", fact2: "Läuft komplett in deinem Browser", fact3: "Keine Anmeldung, kein Tracking",
      step: "SCHRITT", s1Title: "Was interessiert dich?", s1Hint: "Tippe alles an, was dir Spaß macht. Mehrfachauswahl ist möglich.",
      s1Free: "Oder beschreib es selbst", s1Ph: "z. B. Oldtimer schrauben, Brettspiele, Camping …",
      back: "Zurück", next: "Weiter", warn1: "Wähle mindestens ein Interesse oder schreib etwas dazu.",
      s2Title: "Was kannst du schon?", s2Hint: "Deine Stärken aus Job, Ausbildung und Alltag. Auch das, wofür andere dich um Hilfe bitten.",
      s2Free: "Dein Hintergrund", s2Ph: "z. B. 8 Jahre Pflege, Ausbildung im Büro, organisiere gern …",
      s2Posts: "Worüber postest du, wem folgst du?", s2PostsPh: "z. B. poste Golfvideos, folge Fitness-Coaches und KI-Kanälen …",
      s2Social: "Social-Media-Link (optional)", s2SocialNote: "Der Scanner kann Profile nicht auslesen. Dein Link wird nur in den Analyse-Prompt für Grok übernommen, damit eine KI dort tiefer schauen kann, falls das Profil öffentlich ist.",
      s3Title: "Wie willst du arbeiten?", pFace: "Gesicht vor der Kamera?", pFaceYes: "Ja, gern", pFaceNo: "Lieber ohne Gesicht", pAny: "Egal",
      pPlace: "Wo möchtest du arbeiten?", pLocal: "Lokal vor Ort", pOnline: "Online",
      pOffer: "Was möchtest du anbieten?", pService: "Dienstleistung", pProduct: "Produkt / digital",
      pTime: "Wie viel Zeit hast du pro Woche?", pTimeLow: "Bis 5 Stunden", pTimeMid: "5 bis 15 Stunden", pTimeHigh: "Mehr als 15 Stunden",
      pBudget: "Startbudget?", pBudgetLow: "Möglichst ohne Kosten", pBudgetMid: "Kleines Budget ist okay", scan: "Jetzt scannen",
      resEyebrow: "SCAN ABGESCHLOSSEN", resTitle: "Deine Nischen-Treffer",
      kCustomer: "Kunde", kBottle: "Engpass", kSolution: "Ultimate Solution", kFlow: "KI-Workflow", kTest: "Erster 7-Tage-Test",
      match: "PASSUNG", why: "Warum das passt:", exLabel: "Beispiel aus der Recherche:", exClaim: "laut Post von",
      comboTag: "NEU DEFINIEREN", comboTitle: "Deine Kombi-Idee",
      promptTitle: "Tiefer gehen mit Grok", promptHint: "Dieser Prompt enthält deine Angaben. Kopiere ihn und füge ihn bei Grok ein, um eine persönliche Tiefenanalyse zu bekommen.",
      copy: "Prompt kopieren", copied: "Kopiert. Jetzt bei Grok einfügen.", copyFail: "Kopieren hat nicht geklappt. Markiere den Text und kopiere ihn selbst.", openGrok: "Grok öffnen",
      disclaimer: "Ehrlich gesagt: Das sind Ideen zum Testen, keine Garantie für Einkommen. Ob eine Nische trägt, zeigt sich erst in echten Gesprächen mit möglichen Kunden. Beispiele aus Posts sind Selbstaussagen der Autoren und wurden nicht unabhängig geprüft.",
      edit: "Angaben ändern", restart: "Neu starten",
      footerBook: "Aus dem Buch WORK 2030 von Robin Brandt", footerLink: "Galaxy-Handbuch", legalTitle: "Hinweis zu Daten",
      legalText: "Dieses Tool läuft vollständig in deinem Browser. Deine Eingaben werden nicht an einen Server gesendet, nicht gespeichert und nicht ausgewertet. Es gibt keine Cookies, kein Tracking und keine externen Schriftarten oder Skripte. Wenn du den Analyse-Prompt bei Grok einfügst, gelten dort die Bedingungen des jeweiligen Anbieters.",
      stReady: "BEREIT", stScan: "SCANNT", stDone: "ERGEBNIS",
      scanSteps: ["SCANNE INTERESSEN …", "GLEICHE ERFAHRUNG AB …", "SUCHE ENGPÄSSE …", "BAUE ULTIMATE SOLUTIONS …", "PRÜFE BEISPIELE …"],
      profInterests: "Interessen", profSkills: "Stärken", profPrefs: "Rahmen", none: "keine Angabe",
      layers: ["", "Aufmerksamkeit", "Nachfrage", "Angebot", "Lieferung", "Bindung"]
    },
    en: {
      heroEyebrow: "WORK 2030 · MISSION 01", heroTitle: "Find your niche.",
      heroSub: "Your interests + your experience = the bottleneck you can solve.",
      heroLead: "Every business has a bottleneck. Whoever solves it creates value. The scanner connects what you enjoy with what you already know and shows you 3 to 5 concrete ideas for solving other people's problems with AI.",
      start: "Start scan", fact1: "3 steps · about 2 minutes", fact2: "Runs entirely in your browser", fact3: "No sign-up, no tracking",
      step: "STEP", s1Title: "What are you interested in?", s1Hint: "Tap everything you enjoy. You can pick several.",
      s1Free: "Or describe it yourself", s1Ph: "e.g. restoring classic cars, board games, camping …",
      back: "Back", next: "Next", warn1: "Pick at least one interest or write something.",
      s2Title: "What can you already do?", s2Hint: "Your strengths from work, training and everyday life. Also what others ask you for help with.",
      s2Free: "Your background", s2Ph: "e.g. 8 years in nursing, office training, good at organising …",
      s2Posts: "What do you post about, whom do you follow?", s2PostsPh: "e.g. post golf videos, follow fitness coaches and AI channels …",
      s2Social: "Social media link (optional)", s2SocialNote: "The scanner cannot read profiles. Your link is only added to the analysis prompt for Grok, so an AI can look deeper there if the profile is public.",
      s3Title: "How do you want to work?", pFace: "Face on camera?", pFaceYes: "Yes, happy to", pFaceNo: "Prefer no face", pAny: "No preference",
      pPlace: "Where do you want to work?", pLocal: "Local, on site", pOnline: "Online",
      pOffer: "What do you want to offer?", pService: "Service", pProduct: "Product / digital",
      pTime: "How much time per week?", pTimeLow: "Up to 5 hours", pTimeMid: "5 to 15 hours", pTimeHigh: "More than 15 hours",
      pBudget: "Starting budget?", pBudgetLow: "As close to zero cost as possible", pBudgetMid: "Small budget is fine", scan: "Scan now",
      resEyebrow: "SCAN COMPLETE", resTitle: "Your niche matches",
      kCustomer: "Customer", kBottle: "Bottleneck", kSolution: "Ultimate Solution", kFlow: "AI workflow", kTest: "First 7-day test",
      match: "MATCH", why: "Why it fits:", exLabel: "Example from research:", exClaim: "according to post by",
      comboTag: "REDEFINE", comboTitle: "Your combo idea",
      promptTitle: "Go deeper with Grok", promptHint: "This prompt contains your inputs. Copy it and paste it into Grok for a personal deep analysis.",
      copy: "Copy prompt", copied: "Copied. Now paste it into Grok.", copyFail: "Copying failed. Select the text and copy it yourself.", openGrok: "Open Grok",
      disclaimer: "To be honest: these are ideas to test, not a guarantee of income. Whether a niche works only shows in real conversations with potential customers. Examples from posts are the authors' own claims and were not independently verified.",
      edit: "Change inputs", restart: "Start over",
      footerBook: "From the book WORK 2030 by Robin Brandt", footerLink: "Galaxy handbook", legalTitle: "Note on data",
      legalText: "This tool runs entirely in your browser. Your inputs are not sent to a server, not stored and not analysed. There are no cookies, no tracking and no external fonts or scripts. If you paste the analysis prompt into Grok, that provider's terms apply there.",
      stReady: "READY", stScan: "SCANNING", stDone: "RESULT",
      scanSteps: ["SCANNING INTERESTS …", "MATCHING EXPERIENCE …", "LOOKING FOR BOTTLENECKS …", "BUILDING ULTIMATE SOLUTIONS …", "CHECKING EXAMPLES …"],
      profInterests: "Interests", profSkills: "Strengths", profPrefs: "Setup", none: "not specified",
      layers: ["", "Attention", "Demand", "Offer", "Delivery", "Retention"]
    }
  };

  var state = {
    lang: "de", interests: {}, skills: {},
    interestText: "", skillText: "", postsText: "", social: "",
    prefs: { face: "any", place: "any", offer: "any", time: "any", budget: "any" },
    result: null
  };

  function t(k) { return T[state.lang][k]; }
  function lab(o) { return o[state.lang] || o.de; }

  /* ---------- language ---------- */
  function applyLang() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(function (el) { var v = t(el.getAttribute("data-i18n")); if (typeof v === "string") el.textContent = v; });
    $$("[data-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-ph")); });
    $("#langBtn").textContent = state.lang === "de" ? "EN" : "DE";
    renderChips();
    if (state.result && !$("#screen-result").hidden) renderResults();
  }

  /* ---------- chips ---------- */
  function renderChips() {
    fillChips("#interestChips", D.interests, state.interests);
    fillChips("#skillChips", D.skills, state.skills);
  }
  function fillChips(sel, list, set) {
    var box = $(sel); box.innerHTML = "";
    list.forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = lab(it);
      b.setAttribute("aria-pressed", set[it.id] ? "true" : "false");
      b.addEventListener("click", function () {
        set[it.id] = !set[it.id];
        b.setAttribute("aria-pressed", set[it.id] ? "true" : "false");
        if (sel === "#interestChips") $("#warn1").hidden = true;
      });
      box.appendChild(b);
    });
  }
  $$(".chips[data-pref]").forEach(function (g) {
    var key = g.getAttribute("data-pref");
    $$(".chip", g).forEach(function (b) {
      b.addEventListener("click", function () {
        state.prefs[key] = b.getAttribute("data-v");
        $$(".chip", g).forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
      });
    });
  });

  /* ---------- screens ---------- */
  var status = "ready";
  function setStatus(s) { status = s; $("#statusLabel").textContent = t(s === "ready" ? "stReady" : s === "scan" ? "stScan" : "stDone"); }
  function show(id) {
    ["start", "1", "2", "3", "scan", "result"].forEach(function (s) { $("#screen-" + s).hidden = s !== id; });
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  function readText() {
    state.interestText = $("#interestText").value.trim();
    state.skillText = $("#skillText").value.trim();
    state.postsText = $("#postsText").value.trim();
    state.social = $("#socialLink").value.trim();
  }
  $("#startBtn").addEventListener("click", function () { show("1"); });
  $$("[data-next]").forEach(function (b) {
    b.addEventListener("click", function () {
      readText();
      if (b.getAttribute("data-next") === "2" && !Object.keys(state.interests).some(function (k) { return state.interests[k]; }) && !state.interestText) {
        $("#warn1").hidden = false; return;
      }
      show(b.getAttribute("data-next"));
    });
  });
  $$("[data-back]").forEach(function (b) { b.addEventListener("click", function () { readText(); show(b.getAttribute("data-back")); }); });
  $("#scanBtn").addEventListener("click", function () { readText(); runScan(); });
  $("#editBtn").addEventListener("click", function () { setStatus("ready"); show("1"); });
  $("#restartBtn").addEventListener("click", function () {
    state.interests = {}; state.skills = {}; state.result = null;
    ["interestText", "skillText", "postsText", "socialLink"].forEach(function (id) { $("#" + id).value = ""; });
    state.prefs = { face: "any", place: "any", offer: "any", time: "any", budget: "any" };
    $$(".chips[data-pref] .chip").forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-v") === "any" ? "true" : "false"); });
    renderChips(); setStatus("ready"); show("start");
  });
  $("#langBtn").addEventListener("click", function () { state.lang = state.lang === "de" ? "en" : "de"; applyLang(); setStatus(status); });

  /* ---------- engine ---------- */
  function norm(s) { return (s || "").toLowerCase().replace(/ß/g, "ss"); }
  function detect(text, list) {
    var s = norm(text), found = [];
    if (!s) return found;
    list.forEach(function (it) {
      var kws = (it.kw || []).concat([norm(it.de), norm(it.en)]);
      for (var i = 0; i < kws.length; i++) {
        var k = norm(kws[i]);
        if (k.length >= 3 && s.indexOf(k) !== -1) { found.push(it.id); break; }
      }
    });
    return found;
  }
  // Extra background keywords -> interests / skills (professions, topics)
  var BG = [
    { kw: ["pflege", "pfleger", "krankenschwester", "krankenpfleger", "nurse", "nursing", "altenpflege", "klinik", "arzt", "praxis", "medizin", "physio", "therap"], interests: ["gesundheit"], skills: ["zuhoeren"] },
    { kw: ["lehrer", "lehrerin", "teacher", "pädagog", "erzieher", "dozent"], interests: ["bildung"], skills: ["erklaeren"] },
    { kw: ["büro", "office", "assistenz", "sekret", "verwaltung", "sachbearbeit"], skills: ["orga"] },
    { kw: ["vertrieb", "sales", "verkäufer", "einzelhandel"], skills: ["verkauf"] },
    { kw: ["buchhalt", "steuer", "controlling", "accountant"], interests: ["finanzen"], skills: ["zahlen"] },
    { kw: ["programmier", "entwickler", "developer", "informatik", "it-"], interests: ["tech"], skills: ["technik"] },
    { kw: ["social media", "instagram", "tiktok", "content", "influencer", "reels"], skills: ["social"] },
    { kw: ["youtube", "video", "schnitt", "film"], interests: ["foto"], skills: ["video"] },
    { kw: ["streamer", "stream", "twitch", "esport", "e-sport"], interests: ["gaming"] },
    { kw: ["koch", "küche", "gastro", "restaurant", "bäcker"], interests: ["kochen"] },
    { kw: ["handwerk", "elektriker", "schreiner", "tischler", "maler", "mechaniker", "kfz"], interests: ["handwerk"], skills: ["haende"] },
    { kw: ["makler", "immobil"], interests: ["immobilien"] },
    { kw: ["überset", "dolmetsch", "translat"], interests: ["sprachen"], skills: ["sprachen"] },
    { kw: ["mama", "papa", "mutter", "vater", "eltern", "kinder"], interests: ["eltern"] },
    { kw: ["hund", "katze", "pferd", "tier"], interests: ["tiere"] },
    { kw: ["yoga", "meditation", "buddhis", "achtsamkeit"], interests: ["spirit"] },
    { kw: ["reinigung", "putz", "cleaning"], interests: ["handwerk"], skills: ["orga"] },
    { kw: ["friseur", "kosmetik", "nagel"], interests: ["beauty"] }
  ];
  function detectBg(text) {
    var s = norm(text), r = { interests: [], skills: [] };
    BG.forEach(function (b) {
      if (b.kw.some(function (k) { return s.indexOf(k) !== -1; })) {
        (b.interests || []).forEach(function (i) { r.interests.push(i); });
        (b.skills || []).forEach(function (i) { r.skills.push(i); });
      }
    });
    return r;
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  function buildProfile() {
    var selI = Object.keys(state.interests).filter(function (k) { return state.interests[k]; });
    var selS = Object.keys(state.skills).filter(function (k) { return state.skills[k]; });
    var txtI = detect(state.interestText + " " + state.postsText, D.interests);
    var txtS = detect(state.skillText + " " + state.postsText, D.skills);
    var bg1 = detectBg(state.skillText), bg2 = detectBg(state.interestText + " " + state.postsText);
    return {
      selI: selI, selS: selS,
      textI: uniq(txtI.concat(bg1.interests, bg2.interests)).filter(function (i) { return selI.indexOf(i) === -1; }),
      textS: uniq(txtS.concat(bg1.skills, bg2.skills)).filter(function (i) { return selS.indexOf(i) === -1; }),
      free: norm([state.interestText, state.skillText, state.postsText].join(" "))
    };
  }

  function scoreModel(m, p) {
    var s = 0, hits = { selI: [], textI: [], selS: [], textS: [], words: [] };
    m.interests.forEach(function (i) {
      if (p.selI.indexOf(i) !== -1) { s += 10; hits.selI.push(i); }
      else if (p.textI.indexOf(i) !== -1) { s += 6; hits.textI.push(i); }
    });
    // primary interest of a model weighs a bit more
    if (m.interests.length && (p.selI.indexOf(m.interests[0]) !== -1)) s += 3;
    m.skills.forEach(function (k) {
      if (p.selS.indexOf(k) !== -1) { s += 4; hits.selS.push(k); }
      else if (p.textS.indexOf(k) !== -1) { s += 2.5; hits.textS.push(k); }
    });
    // free-text word overlap with title/customer
    var hay = norm(m.title.de + " " + m.title.en + " " + m.customer.de);
    p.free.split(/[^a-zäöü0-9]+/).forEach(function (w) {
      if (w.length >= 5 && hay.indexOf(w) !== -1 && hits.words.indexOf(w) === -1) { s += 2; hits.words.push(w); }
    });
    var pr = state.prefs;
    if (pr.face === "no") { if (m.face === "y") s -= 7; else if (m.face === "n") s += 2; }
    if (pr.face === "yes" && m.face === "y") s += 2;
    if (pr.place === "local") { if (m.place === "l") s += 3; else if (m.place === "o") s -= 3; }
    if (pr.place === "online") { if (m.place === "o") s += 3; else if (m.place === "l") s -= 3; }
    if (pr.offer === "service") { if (m.offer === "s") s += 2.5; else s -= 2; }
    if (pr.offer === "product") { if (m.offer === "p") s += 2.5; else s -= 2; }
    if (pr.time === "low" && m.effort >= 3) s -= 4;
    if (pr.time === "low" && m.effort === 1) s += 1.5;
    if (pr.budget === "low" && m.budget >= 2) s -= 3;
    var interestHit = hits.selI.length + hits.textI.length;
    return { m: m, score: s, hits: hits, interestHit: interestHit };
  }

  function compute() {
    var p = buildProfile();
    var scored = D.models.map(function (m) { return scoreModel(m, p); }).sort(function (a, b) { return b.score - a.score; });
    var withInterest = scored.filter(function (x) { return x.interestHit > 0; });
    var pool = withInterest.length >= 3 ? withInterest : scored;
    // diversity: at most 2 per category, prefer covering different primary interests
    var picked = [], catCount = {}, primCount = {};
    function tryPick(x, maxCat, maxPrim) {
      var c = x.m.cat, pi = x.m.interests[0];
      if ((catCount[c] || 0) >= maxCat) return false;
      if ((primCount[pi] || 0) >= maxPrim) return false;
      picked.push(x); catCount[c] = (catCount[c] || 0) + 1; primCount[pi] = (primCount[pi] || 0) + 1; return true;
    }
    // spread across the user's interests: each interest gets a fair share of the slots
    var ui = p.selI.length ? p.selI.slice() : p.textI.slice();
    var maxPrim = Math.max(2, Math.ceil(5 / Math.max(ui.length, 1)));
    function cover(x) { return ui.filter(function (i) { return x.m.interests.indexOf(i) !== -1; }); }
    // pass 1: best model for each user interest
    ui.forEach(function (i) {
      if (picked.length >= 5) return;
      var best = pool.filter(function (x) { return picked.indexOf(x) === -1 && x.m.interests.indexOf(i) !== -1; })[0];
      if (best) tryPick(best, 2, maxPrim);
    });
    // pass 2: fill by score with diversity limits
    pool.forEach(function (x) { if (picked.length < 5 && picked.indexOf(x) === -1) tryPick(x, 2, maxPrim); });
    pool.forEach(function (x) { if (picked.length < 4 && picked.indexOf(x) === -1) tryPick(x, 3, maxPrim + 1); });
    picked.sort(function (a, b) { return b.score - a.score; });
    var top = picked[0] ? picked[0].score : 1;
    picked.forEach(function (x) { x.match = Math.max(35, Math.min(98, Math.round(55 + 43 * (x.score / Math.max(top, 1))))); });
    return { profile: p, picks: picked, combo: buildCombo(p, picked) };
  }

  /* ---------- combo "Neu definieren" ---------- */
  var DELIVERY = {
    video: { de: "kurze KI-Videos", en: "short AI videos" },
    content: { de: "einen Content-Service mit KI-Unterstützung", en: "an AI-assisted content service" },
    coaching: { de: "Coaching mit KI-Begleiter", en: "coaching with an AI companion" },
    product: { de: "ein digitales Produkt", en: "a digital product" },
    automation: { de: "eine kleine KI-Automatisierung", en: "a small AI automation" },
    service: { de: "einen persönlichen Service mit KI-Unterstützung", en: "a personal AI-assisted service" }
  };
  var AUDIENCE = {
    golf: { de: "Golfer und Golfclubs", en: "golfers and golf clubs" }, fitness: { de: "Fitness-Studios und Trainierende", en: "gyms and people who train" },
    kochen: { de: "Restaurants und Hobbyköche", en: "restaurants and home cooks" }, musik: { de: "Musiker und Musikschulen", en: "musicians and music schools" },
    gaming: { de: "Gamer, Streamer und Gaming-Communities", en: "gamers, streamers and gaming communities" }, reisen: { de: "Reisende und Gastgeber", en: "travellers and hosts" },
    mode: { de: "kleine Modelabels und Modefans", en: "small fashion labels and fashion fans" }, handwerk: { de: "Handwerksbetriebe und Heimwerker", en: "trade businesses and DIYers" },
    autos: { de: "Autohäuser, Werkstätten und Autofans", en: "car dealers, garages and car fans" }, tiere: { de: "Tierhalter und Tierdienstleister", en: "pet owners and pet service providers" },
    finanzen: { de: "Selbstständige und Kleinunternehmer", en: "freelancers and small businesses" }, spirit: { de: "Menschen, die Ruhe und Achtsamkeit suchen", en: "people looking for calm and mindfulness" },
    eltern: { de: "Eltern und Familien", en: "parents and families" }, immobilien: { de: "Makler und Vermieter", en: "agents and landlords" },
    sprachen: { de: "Sprachlernende und mehrsprachige Kunden", en: "language learners and multilingual customers" }, foto: { de: "Fotografen und Creator", en: "photographers and creators" },
    natur: { de: "Gartenbesitzer und Naturfreunde", en: "garden owners and nature lovers" }, kunst: { de: "Kreative und kleine Marken", en: "creatives and small brands" },
    tech: { de: "kleine Unternehmen, die KI nutzen wollen", en: "small businesses that want to use AI" }, gesundheit: { de: "Praxen, Pflegeeinrichtungen und Gesundheitsbewusste", en: "practices, care facilities and health-conscious people" },
    bildung: { de: "Lernende, Lehrkräfte und Eltern", en: "learners, teachers and parents" }, beauty: { de: "Beauty-Studios und ihre Kundschaft", en: "beauty studios and their clients" },
    sport: { de: "Sportvereine und Sportler", en: "sports clubs and athletes" }, events: { de: "Gastgeber und Veranstalter", en: "hosts and event organisers" }
  };
  function nameOf(id, list) { var f = list.filter(function (x) { return x.id === id; })[0]; return f ? lab(f) : id; }
  function buildCombo(p, picks) {
    var all = uniq(p.selI.concat(p.textI));
    if (all.length < 2) {
      // fall back to a skill-based cross
      var sk = p.selS.concat(p.textS)[0];
      if (!all.length || !sk) return null;
      var base = picks[0];
      return { a: all[0], skill: sk, base: base };
    }
    // choose two interests that are not already combined in one picked model, prefer the top two
    var a = all[0], b = all[1];
    for (var i = 0; i < all.length; i++) for (var j = i + 1; j < all.length; j++) {
      var x = all[i], y = all[j];
      var exists = picks.some(function (pk) { return pk.m.interests.indexOf(x) !== -1 && pk.m.interests.indexOf(y) !== -1; });
      if (!exists) { a = x; b = y; i = all.length; break; }
    }
    var carrier = picks.filter(function (pk) { return pk.m.interests.indexOf(a) !== -1; })[0] || picks[0];
    return { a: a, b: b, carrier: carrier };
  }

  /* ---------- rendering ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function prefLabel(k, v) {
    var map = { face: { yes: "pFaceYes", no: "pFaceNo" }, place: { local: "pLocal", online: "pOnline" }, offer: { service: "pService", product: "pProduct" }, time: { low: "pTimeLow", mid: "pTimeMid", high: "pTimeHigh" }, budget: { low: "pBudgetLow", mid: "pBudgetMid" } };
    return v === "any" ? t("pAny") : t(map[k][v]);
  }
  function whyText(x) {
    var h = x.hits, parts = [];
    var ints = h.selI.concat(h.textI).map(function (i) { return nameOf(i, D.interests); });
    var sks = h.selS.concat(h.textS).map(function (i) { return nameOf(i, D.skills); });
    if (ints.length) parts.push((state.lang === "de" ? "Interesse " : "interest ") + uniq(ints).join(", "));
    if (sks.length) parts.push((state.lang === "de" ? "Stärke " : "strength ") + uniq(sks).join(", "));
    return parts.join(" · ");
  }
  function exampleHtml(key) {
    if (!key || !D.examples[key]) return "";
    var e = D.examples[key];
    var claim = e.claim ? ' <em>(' + esc(t("exClaim")) + ' @' + esc(e.handle) + ': ' + esc(lab(e.claim)) + ')</em>' : "";
    return '<div class="example"><strong>' + esc(t("exLabel")) + '</strong> ' + esc(lab(e)) + claim + ' <a href="' + esc(e.url) + '" target="_blank" rel="noopener">@' + esc(e.handle) + ' ↗</a></div>';
  }
  function row(k, v) { return '<div class="row"><div class="k">' + esc(k) + '</div><div class="v">' + esc(v) + '</div></div>'; }

  function renderResults() {
    var r = state.result, p = r.profile, L = state.lang;
    var ints = p.selI.concat(p.textI).map(function (i) { return nameOf(i, D.interests); });
    var sks = p.selS.concat(p.textS).map(function (i) { return nameOf(i, D.skills); });
    $("#profileBox").innerHTML = "<strong>" + esc(t("profInterests")) + ":</strong> " + esc(ints.join(", ") || t("none")) +
      " &nbsp;·&nbsp; <strong>" + esc(t("profSkills")) + ":</strong> " + esc(sks.join(", ") || t("none")) +
      " &nbsp;·&nbsp; <strong>" + esc(t("profPrefs")) + ":</strong> " + esc([prefLabel("face", state.prefs.face), prefLabel("place", state.prefs.place), prefLabel("offer", state.prefs.offer)].join(" / "));
    $("#cards").innerHTML = r.picks.map(function (x, i) {
      var m = x.m;
      var why = whyText(x);
      return '<article class="panel card"><div class="rank"><span class="no mono">' + (L === "de" ? "TREFFER" : "MATCH") + " 0" + (i + 1) + '</span><span class="match mono">' + esc(t("match")) + " " + x.match + '%</span></div>' +
        "<h3>" + esc(lab(m.title)) + "</h3>" +
        row(t("kCustomer"), lab(m.customer)) +
        row(t("kBottle"), lab(m.bottleneck)) +
        row(t("kSolution"), lab(m.solution)) +
        row(t("kFlow"), lab(m.workflow)) +
        row(t("kTest"), lab(m.test)) +
        exampleHtml(m.example) +
        (why ? '<p class="why">' + esc(t("why")) + " " + esc(why) + "</p>" : "") +
        "</article>";
    }).join("");
    renderCombo(r.combo);
    $("#promptOut").value = buildPrompt();
    $("#copyNote").textContent = "";
  }

  function comboText(c) {
    var L = state.lang;
    if (!c) return null;
    if (c.b) {
      var A = nameOf(c.a, D.interests), B = nameOf(c.b, D.interests);
      var del = DELIVERY[c.carrier.m.cat] || DELIVERY.service;
      var aud = AUDIENCE[c.b] || { de: B, en: B };
      if (L === "de") return {
        title: A + " × " + B,
        text: "Verbinde deine Leidenschaft für " + A + " mit " + B + ": Biete " + lab(del) + " rund um " + A + " speziell für " + lab(aud) + " an. Diese Kreuzung ist seltener besetzt als jede der beiden Nischen allein, und du sprichst die Sprache beider Welten.",
        test: "Skizziere ein Beispiel für diese Kombi, zeig es 5 Menschen aus einer der beiden Gruppen und frag, welches Problem es ihnen abnehmen würde."
      };
      return {
        title: A + " × " + B,
        text: "Combine your passion for " + A + " with " + B + ": offer " + lab(del) + " around " + A + " specifically for " + lab(aud) + ". This cross is less crowded than either niche alone, and you speak the language of both worlds.",
        test: "Sketch one example of this combo, show it to 5 people from one of the two groups and ask which problem it would take off their plate."
      };
    }
    var A2 = nameOf(c.a, D.interests), S2 = nameOf(c.skill, D.skills);
    return L === "de"
      ? { title: A2 + " × " + S2, text: "Verbinde " + A2 + " mit deiner Stärke „" + S2 + "“. Genau diese Kombination aus Interesse und Können macht dein Angebot schwer kopierbar.", test: "Überlege, wer in der Welt von " + A2 + " genau diese Stärke braucht, und sprich mit 3 dieser Menschen." }
      : { title: A2 + " × " + S2, text: "Combine " + A2 + " with your strength “" + S2 + "”. This mix of interest and skill is what makes your offer hard to copy.", test: "Think about who in the world of " + A2 + " needs exactly this strength, and talk to 3 of them." };
  }
  function renderCombo(c) {
    var ct = comboText(c), box = $("#comboBox");
    if (!ct) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = '<span class="tag mono">' + esc(t("comboTag")) + "</span><h3>" + esc(t("comboTitle")) + ": " + esc(ct.title) + '</h3><p style="margin-top:8px">' + esc(ct.text) + '</p><p class="why">' + esc(ct.test) + "</p>";
  }

  function buildPrompt() {
    var r = state.result, p = r.profile, L = state.lang;
    var ints = p.selI.concat(p.textI).map(function (i) { return nameOf(i, D.interests); }).join(", ");
    var sks = p.selS.concat(p.textS).map(function (i) { return nameOf(i, D.skills); }).join(", ");
    var ideas = r.picks.map(function (x, i) { return (i + 1) + ". " + lab(x.m.title); }).join("\n");
    var ct = comboText(r.combo);
    if (L === "de") {
      return "Du bist mein Nischen- und Engpass-Coach nach dem Buch WORK 2030 von Robin Brandt. Grundsatz: Jedes Business hat einen Engpass. Wer ihn löst, schafft Wert.\n\n" +
        "Meine Angaben:\n- Interessen: " + (ints || "-") + (state.interestText ? " (" + state.interestText + ")" : "") +
        "\n- Stärken/Erfahrung: " + (sks || "-") + (state.skillText ? " (" + state.skillText + ")" : "") +
        "\n- Was ich poste / wem ich folge: " + (state.postsText || "-") +
        "\n- Social-Media-Profil: " + (state.social || "-") + (state.social ? " (falls öffentlich, analysiere Themen, Stil und Zielgruppe)" : "") +
        "\n- Gesicht vor der Kamera: " + prefLabel("face", state.prefs.face) +
        "\n- Lokal oder online: " + prefLabel("place", state.prefs.place) +
        "\n- Dienstleistung oder Produkt: " + prefLabel("offer", state.prefs.offer) +
        "\n- Zeit pro Woche: " + prefLabel("time", state.prefs.time) +
        "\n- Startbudget: " + prefLabel("budget", state.prefs.budget) +
        "\n\nVorschläge des Engpass-Scanners:\n" + ideas + (ct ? "\nKombi-Idee: " + ct.title : "") +
        "\n\nAufgabe:\n1. Analysiere, welche Probleme ich aufgrund meiner Interessen und Erfahrung glaubwürdig lösen kann.\n2. Bewerte die Vorschläge oben und ergänze 3 neue, möglichst konkrete Nischenideen.\n3. Beschreibe pro Idee: Zielkunde, dessen größter Engpass (Aufmerksamkeit, Nachfrage, Angebot, Lieferung oder Bindung), meine Ultimate Solution, KI-Workflow mit Tool-Arten, erster zahlender Kunde und ein 7-Tage-Test.\n4. Sag mir ehrlich, welche Idee am besten zu mir passt und warum.\n5. Stelle mir am Ende 3 Fragen, um die Auswahl zu schärfen.\nBitte realistisch, ohne Einkommensversprechen.";
    }
    return "You are my niche and bottleneck coach based on the book WORK 2030 by Robin Brandt. Principle: every business has a bottleneck. Whoever solves it creates value.\n\n" +
      "My inputs:\n- Interests: " + (ints || "-") + (state.interestText ? " (" + state.interestText + ")" : "") +
      "\n- Strengths/experience: " + (sks || "-") + (state.skillText ? " (" + state.skillText + ")" : "") +
      "\n- What I post / whom I follow: " + (state.postsText || "-") +
      "\n- Social media profile: " + (state.social || "-") + (state.social ? " (if public, analyse topics, style and audience)" : "") +
      "\n- Face on camera: " + prefLabel("face", state.prefs.face) +
      "\n- Local or online: " + prefLabel("place", state.prefs.place) +
      "\n- Service or product: " + prefLabel("offer", state.prefs.offer) +
      "\n- Time per week: " + prefLabel("time", state.prefs.time) +
      "\n- Starting budget: " + prefLabel("budget", state.prefs.budget) +
      "\n\nSuggestions from the bottleneck scanner:\n" + ideas + (ct ? "\nCombo idea: " + ct.title : "") +
      "\n\nTask:\n1. Analyse which problems I can credibly solve based on my interests and experience.\n2. Evaluate the suggestions above and add 3 new, concrete niche ideas.\n3. For each idea describe: target customer, their biggest bottleneck (attention, demand, offer, delivery or retention), my Ultimate Solution, AI workflow with types of tools, first paying customer and a 7-day test.\n4. Tell me honestly which idea fits me best and why.\n5. End with 3 questions to sharpen the choice.\nPlease be realistic, without income promises.";
  }

  $("#copyBtn").addEventListener("click", function () {
    var txt = $("#promptOut").value;
    function ok() { $("#copyNote").textContent = t("copied"); }
    function fail() { $("#promptOut").select(); $("#copyNote").textContent = t("copyFail"); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () { legacy() ? ok() : fail(); });
    else legacy() ? ok() : fail();
    function legacy() { try { $("#promptOut").select(); return document.execCommand("copy"); } catch (e) { return false; } }
  });

  /* ---------- scan animation ---------- */
  function runScan() {
    setStatus("scan"); show("scan");
    state.result = compute();
    var steps = t("scanSteps"), i = 0, bar = $("#scanBar");
    $("#scanText").textContent = steps[0]; bar.style.width = "8%";
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var iv = setInterval(function () {
      i++;
      if (i < steps.length) { $("#scanText").textContent = steps[i]; bar.style.width = (8 + i * 20) + "%"; }
      else { clearInterval(iv); bar.style.width = "100%"; setTimeout(function () { renderResults(); setStatus("done"); show("result"); }, 250); }
    }, reduce ? 80 : 480);
  }

  /* ---------- background stars (DPR <= 1.5, pauses when hidden) ---------- */
  (function stars() {
    var c = $("#stars"), ctx = c.getContext("2d"), pts = [], raf = null, w = 0, h = 0;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth; h = window.innerHeight;
      c.width = Math.floor(w * dpr); c.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(140, Math.floor(w * h / 9000));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + 0.3, a: Math.random(), s: Math.random() * 0.02 + 0.004, v: Math.random() * 0.08 + 0.02 });
      draw();
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      pts.forEach(function (p) {
        ctx.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(p.a));
        ctx.fillStyle = p.r > 1.2 ? "#ffe2a6" : "#bfefff";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }
    function tick() {
      pts.forEach(function (p) { p.a += p.s; p.y += p.v; if (p.y > h) p.y = 0; });
      draw(); raf = requestAnimationFrame(tick);
    }
    function start() { if (!raf && !reduce && !document.hidden) raf = requestAnimationFrame(tick); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", function () {
      document.body.classList.toggle("paused", document.hidden);
      if (document.hidden) stop(); else start();
    });
    resize(); start();
  })();

  applyLang();
  window.ES = { state: state, compute: compute }; // for testing
})();
