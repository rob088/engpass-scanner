/* V2: Weiterarbeit an einem Treffer, KI-Links, Übersetzungen, Installation */
(function () {
  "use strict";
  var $=function(s,r){return (r||document).querySelector(s);};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
  var L=function(de,en){return document.documentElement.lang==="en"?en:de;};
  var dialog=$("#workDialog"), area=$("#workPrompt"), note=$("#workNote");
  var target=null, opener=null, drafts={};
  var MAX_URL=6000;

  function bridge(){return window.ES && window.ES.bridge;}
  function key(){return (target===null?"":target)+"|"+document.documentElement.lang;}

  function build(idx){
    var B=bridge(), st=B.state, r=st.result, p=r.profile, en=st.lang==="en";
    var D=window.ES_DATA, m, title;
    var n=function(ids,list){return ids.map(function(id){return B.nameOf(id,list);}).join(", ");};
    var none=en?"not specified":"keine Angabe";
    var ints=n(p.selI.concat(p.textI),D.interests)||none;
    var sks=n(p.selS.concat(p.textS),D.skills)||none;
    var idea;
    if(idx==="combo"){
      var ct=B.comboText(r.combo), c=r.combo;
      var base=(c.carrier||c.base||r.picks[0]).m;
      title=ct.title;
      idea={customer:base.customer,bottleneck:base.bottleneck,solution:{de:ct.text,en:ct.text},workflow:base.workflow,test:{de:ct.test,en:ct.test},offer:base.offer,example:null};
      if(c.b){
        var aud=B.audience[c.b];
        if(aud)idea.customer={de:aud.de,en:aud.en};
      }
    }else{idea=r.picks[idx].m;title=B.lab(idea.title);}
    var v=function(o){return idx==="combo"?(o[st.lang]||o.de):B.lab(o);};
    var pr=st.prefs;
    var prefs=[
      [L("Gesicht vor der Kamera","Face on camera"),B.prefLabel("face",pr.face)],
      [L("Ort","Location"),B.prefLabel("place",pr.place)],
      [L("Angebotsart","Offer type"),B.prefLabel("offer",pr.offer)],
      [L("Zeit pro Woche","Time per week"),B.prefLabel("time",pr.time)],
      [L("Startbudget","Starting budget"),B.prefLabel("budget",pr.budget)]
    ].map(function(x){return "- "+x[0]+": "+x[1];}).join("\n");
    var personal=[
      "- "+L("Interessen","Interests")+": "+ints,
      st.interestText?"- "+L("Weitere Interessen in meinen Worten","Other interests in my own words")+": "+st.interestText:"",
      "- "+L("Stärken","Strengths")+": "+sks,
      st.skillText?"- "+L("Mein Hintergrund","My background")+": "+st.skillText:"",
      st.postsText?"- "+L("Ich poste über / folge","I post about / follow")+": "+st.postsText:"",
      st.social?"- "+L("Social-Media-Profil","Social media profile")+": "+st.social:""
    ].filter(Boolean).join("\n");
    var ex=idea.example&&D.examples[idea.example];
    var product=idea.offer==="p";
    var where=pr.place==="local"?L("vor Ort in meiner Umgebung","locally in my area"):pr.place==="online"?L("online","online"):L("vor Ort oder online","locally or online");
    var face=pr.face==="no"?L("Bitte zeige Wege, bei denen ich nicht mit meinem Gesicht vor der Kamera auftreten muss.","Please suggest ways that don't require me to show my face on camera."):pr.face==="yes"?L("Ich zeige mich gern selbst vor der Kamera; nutze das für Vertrauen und Sichtbarkeit.","I'm happy to appear on camera; use that to build trust and visibility."):"";
    var text;
    if(!en){
      text="ROLLE\nDu bist mein Umsetzungs-Coach für Selbstständigkeit nach dem Buch WORK 2030 von Robin Brandt: Jedes Business hat einen Engpass. Wer genau diesen löst, schafft Wert.\n\n"+
      "DIESE IDEE\nIch möchte ausschließlich an dieser Idee weiterarbeiten: „"+title+"“.\nZielkunde: "+v(idea.customer)+"\n\n"+
      "ENGPASS\n"+v(idea.bottleneck)+"\n\n"+
      "ULTIMATE SOLUTION\n"+v(idea.solution)+"\n\n"+
      (ex?"Recherchebeispiel: "+ex.de+" ("+ex.url+")\n\n":"")+
      "MEIN KONTEXT\n"+personal+"\n"+prefs+"\n"+ (face?face+"\n":"")+
      "\nAUFGABEN\n"+
      "1. Nachfrage prüfen: Formuliere 5 Gesprächsfragen, mit denen ich bei diesen Kunden herausfinde, wie stark dieser Engpass sie wirklich belastet. Nenne, woran ich echte Nachfrage erkenne.\n"+
      "2. Angebot definieren: Formuliere das Angebot in 1–2 Sätzen. Beschreibe ein kleines Einstiegspaket und ein Folgepaket mit Lieferumfang, Dauer und Grenzen. Erkläre, wie ich einen fairen Aufwand bzw. Preis ermittle.\n"+
      "3. Erste 3 Kunden: Zeige konkret, wo ich "+where+" die ersten geeigneten Menschen oder Betriebe für dieses Angebot finde und wie ich "+(product?"die ersten 3 Tester bzw. Käufer gewinne":"die ersten 3 Pilotkunden gewinne")+".\n"+
      "4. KI-Workflow einrichten: Baue aus diesem Vorschlag einen Ablauf mit einzelnen Schritten: "+v(idea.workflow)+" Schreibe für jeden Schritt einen konkreten Arbeits-Prompt und markiere, was ich selbst kontrolliere.\n"+
      "5. 7-Tage-Testplan: Plane Tag 1 bis 7 passend zu meiner verfügbaren Zeit. Ausgangspunkt: "+v(idea.test)+" Lege fest, wann ich weitermache, anpasse oder aufhöre.\n"+
      "6. Ansprache: Schreibe 3 kurze Nachrichtentexte (Direktnachricht, E-Mail mit Betreff, freundliches Nachfassen) und eine passende Kurzvorstellung zum Teilen.\n\n"+
      "AUSGABEFORMAT\nAntworte auf Deutsch, einfach und konkret. Verwende Überschriften für die 6 Aufgaben, kurze Stichpunkte, für Tag 1–7 eine Tabelle und für die Nachrichten kopierfertige Textblöcke. Am Ende: mein erster Schritt für heute in 15 Minuten und 2 Rückfragen an mich.\n"+
      "Erfinde keine Markt- oder Einkommenszahlen. Kennzeichne Annahmen und beachte Datenschutz, besonders bei persönlichen Daten.";
    }else{
      text="ROLE\nYou are my implementation coach for self-employment based on the book WORK 2030 by Robin Brandt: every business has a bottleneck. Whoever solves that exact bottleneck creates value.\n\n"+
      "THIS IDEA\nI want to work exclusively on this idea: \""+title+"\".\nTarget customer: "+v(idea.customer)+"\n\n"+
      "BOTTLENECK\n"+v(idea.bottleneck)+"\n\n"+
      "ULTIMATE SOLUTION\n"+v(idea.solution)+"\n\n"+
      (ex?"Research example: "+ex.en+" ("+ex.url+")\n\n":"")+
      "MY CONTEXT\n"+personal+"\n"+prefs+"\n"+(face?face+"\n":"")+
      "\nTASKS\n"+
      "1. Validate demand: Write 5 interview questions to find out how much this bottleneck really affects these customers. Explain how I can recognise genuine demand.\n"+
      "2. Define the offer: Describe the offer in 1–2 sentences. Outline a small starter package and a follow-up package with deliverables, duration and limits. Explain how to determine a fair price or effort.\n"+
      "3. First 3 customers: Show specifically where "+where+" I can find suitable people or businesses for this offer and how to win "+(product?"my first 3 testers or buyers":"my first 3 pilot customers")+".\n"+
      "4. Set up the AI workflow: Turn this proposal into a step-by-step process: "+v(idea.workflow)+" Write a specific working prompt for each step and mark what I should check myself.\n"+
      "5. 7-day test plan: Plan days 1 to 7 to fit my available time. Starting point: "+v(idea.test)+" Define when to continue, adapt or stop.\n"+
      "6. Outreach: Write 3 short message drafts (direct message, email with subject line, friendly follow-up) and a short description I can share.\n\n"+
      "OUTPUT FORMAT\nAnswer in English, simply and specifically. Use headings for the 6 tasks, short bullet points, a table for days 1–7 and ready-to-copy blocks for the messages. End with my first 15-minute step for today and 2 follow-up questions for me.\n"+
      "Don't invent market or income figures. Mark assumptions and respect privacy, especially with personal data.";
    }
    return {title:title,text:text};
  }

  function link(provider,txt){
    var base=provider==="grok"?"https://grok.com/":provider==="chatgpt"?"https://chatgpt.com/":"https://gemini.google.com/app";
    if(provider==="gemini")return {url:base,prefilled:false};
    var full=base+"?q="+encodeURIComponent(txt);
    return full.length<=MAX_URL?{url:full,prefilled:true}:{url:base,prefilled:false};
  }
  function copy(txt,field){
    function legacy(){
      var active=document.activeElement, ok=false;
      var tmp=document.createElement("textarea");
      tmp.value=txt;tmp.setAttribute("readonly","");tmp.style.position="fixed";tmp.style.opacity="0";
      (dialog.open?dialog:document.body).appendChild(tmp);
      tmp.select();
      try{ok=document.execCommand("copy");}catch(e){ok=false;}
      tmp.remove();
      if(active&&active.focus)active.focus({preventScroll:true});
      if(!ok&&field){field.focus();field.select();}
      return ok;
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      try{return navigator.clipboard.writeText(txt).then(function(){return true;},function(){return legacy();});}
      catch(e){return Promise.resolve(legacy());}
    }
    return Promise.resolve(legacy());
  }
  function refreshLinks(){
    $$("[data-ai]").forEach(function(a){
      var f=document.getElementById(a.getAttribute("data-source"));
      a.href=link(a.getAttribute("data-ai"),f.value).url;
    });
  }
  function aiClick(e){
    var a=e.currentTarget, f=document.getElementById(a.getAttribute("data-source"));
    var provider=a.getAttribute("data-ai"), txt=f.value, info=link(provider,txt);
    a.href=info.url;
    var out=document.getElementById(a.getAttribute("data-note"));
    copy(txt,f).then(function(ok){
      if(!ok){out.textContent=L("Kopieren hat nicht geklappt. Markiere den Prompt und kopiere ihn selbst.","Copying failed. Select the prompt and copy it yourself.");return;}
      if(info.prefilled)out.textContent=L("Prompt ist kopiert. Falls das Eingabefeld leer ist, füge ihn einfach ein.","Prompt copied. If the input field is empty, just paste it.");
      else if(provider!=="gemini")out.textContent=L("Der Prompt ist zu lang für einen Link. Prompt ist kopiert, einfach einfügen.","The prompt is too long for a link. Prompt copied, just paste it.");
      else out.textContent=L("Prompt ist kopiert, einfach einfügen.","Prompt copied, just paste it.");
    });
  }
  $$("[data-ai]").forEach(function(a){
    a.addEventListener("click",aiClick);
    a.addEventListener("auxclick",aiClick);
  });

  function load(){
    if(target===null)return;
    var b=build(target);
    $("#workTitle").textContent=b.title;
    area.value=Object.prototype.hasOwnProperty.call(drafts,key())?drafts[key()]:b.text;
    note.textContent="";refreshLinks();
  }
  function open(idx,btn){
    target=idx;opener=btn;translate();load();
    if(dialog.showModal)dialog.showModal();else dialog.setAttribute("open","");
    document.body.classList.add("dialog-open");
    dialog.scrollTop=0;
    $("#workClose").focus({preventScroll:true});
  }
  function close(){
    if(!dialog.open)return;
    if(dialog.close)dialog.close();else{dialog.removeAttribute("open");}
    document.body.classList.remove("dialog-open");
  }
  dialog.addEventListener("close",function(){
    document.body.classList.remove("dialog-open");
    if(opener&&document.contains(opener))opener.focus({preventScroll:true});
  });
  dialog.addEventListener("click",function(e){if(e.target===dialog)close();});
  $("#workClose").addEventListener("click",close);
  $("#workBack").addEventListener("click",close);
  document.addEventListener("click",function(e){
    var b=e.target.closest("[data-work]");
    if(!b)return;
    var v=b.getAttribute("data-work");
    open(v==="combo"?v:Number(v),b);
  });
  area.addEventListener("input",function(){drafts[key()]=area.value;refreshLinks();});
  $("#promptOut").addEventListener("input",refreshLinks);
  $("#workReset").addEventListener("click",function(){delete drafts[key()];load();});
  $("#workCopy").addEventListener("click",function(){
    copy(area.value,area).then(function(ok){
      note.textContent=ok?L("Prompt ist kopiert, einfach einfügen.","Prompt copied, just paste it."):L("Kopieren hat nicht geklappt. Markiere den Text und kopiere ihn selbst.","Copying failed. Select the text and copy it yourself.");
    });
  });

  var deferred=null;
  var standalone=function(){return (window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone===true;};
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;translate();});
  window.addEventListener("appinstalled",function(){deferred=null;$("#installBox").hidden=true;});
  $("#installBtn").addEventListener("click",function(){
    if(!deferred)return;
    deferred.prompt();
    deferred.userChoice.then(function(){deferred=null;translate();}).catch(function(){});
  });
  if("serviceWorker" in navigator){
    window.addEventListener("load",function(){
      navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(function(){});
    });
  }

  function translate(){
    $$("[data-de]").forEach(function(el){el.textContent=L(el.getAttribute("data-de"),el.getAttribute("data-en"));});
    $$("[data-aria-de]").forEach(function(el){el.setAttribute("aria-label",L(el.getAttribute("data-aria-de"),el.getAttribute("data-aria-en")));});
    $("#langBtn").setAttribute("aria-label",L("Switch to English","Auf Deutsch wechseln"));
    $("#installBtn").hidden=!deferred;
    if(standalone())$("#installBox").hidden=true;
    var ua=navigator.userAgent||"";
    var ios=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
    var android=/Android/i.test(ua);
    var id=deviceText(ios,android);
    $("#installText").textContent=id;
    if(window.ES_SCENE)window.ES_SCENE.update();
  }
  function deviceText(ios,android){
    if(ios)return L("iPhone/iPad: In Safari auf „Teilen“ tippen, dann „Zum Home-Bildschirm“.","iPhone/iPad: In Safari, tap “Share”, then “Add to Home Screen”.");
    if(android)return L("Android: Browser-Menü ⋮ öffnen und „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen.","Android: Open the browser menu ⋮ and choose “Install app” or “Add to Home screen”.");
    return L("iPhone/iPad: Teilen → Zum Home-Bildschirm. Android: Menü ⋮ → App installieren. Am Computer: Installationssymbol in der Adressleiste.","iPhone/iPad: Share → Add to Home Screen. Android: menu ⋮ → Install app. On a computer: use the install icon in the address bar.");
  }

  function counts(){
    [["#interestChips","#count1"],["#skillChips","#count2"]].forEach(function(x){
      var n=$$(x[0]+' [aria-pressed="true"]').length;
      $(x[1]).textContent=n? (L(n+" ausgewählt",n+" selected")):L("Tippe auf eine oder mehrere Auswahlmöglichkeiten","Tap one or more options");
    });
  }
  document.addEventListener("click",function(e){if(e.target.closest(".chip"))counts();});

  window.ES_V2={
    changed:function(id,fresh){
      translate();counts();
      if(fresh)drafts={};
      if(id==="result")refreshLinks();
      if(dialog.open)load();
      if(window.ES_SCENE)window.ES_SCENE.redraw();
    },
    link:link
  };
  translate();counts();
})();
