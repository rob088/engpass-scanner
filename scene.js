/* Sonnensystem mit echtem Sternhintergrund. Musik: lokal erzeugtes Web Audio. */
(function () {
  "use strict";
  var c = document.getElementById("stars"), ctx = c.getContext("2d");
  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var mobile = window.matchMedia ? window.matchMedia("(max-width: 720px), (pointer: coarse)") : { matches: false };
  var lang = function () { return document.documentElement.lang === "en" ? "en" : "de"; };
  var w = 0, h = 0, dpr = 1, raf = null, last = 0, time = 0;
  var KEY = "engpass-scanner-animation";
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var enabled = saved === null ? !reduce.matches : saved !== "off";

  function color(bv) {
    var stops = [[-.4,[155,176,255]],[0,[190,208,255]],[.3,[226,232,255]],[.6,[255,248,238]],[.9,[255,226,184]],[1.3,[255,196,140]],[1.8,[255,160,110]]];
    if (bv <= stops[0][0]) return stops[0][1];
    for (var i=1;i<stops.length;i++) if (bv <= stops[i][0]) {
      var a=stops[i-1],b=stops[i],f=(bv-a[0])/(b[0]-a[0]);
      return a[1].map(function(v,j){return Math.round(v+(b[1][j]-v)*f);});
    }
    return stops[stops.length-1][1];
  }
  var sprites = {};
  function sprite(rgb) {
    var k = rgb.map(function(v){return Math.round(v/12)*12;}).join(",");
    if (sprites[k]) return sprites[k];
    var s=document.createElement("canvas"); s.width=s.height=32;
    var g=s.getContext("2d"), gr=g.createRadialGradient(16,16,0,16,16,16);
    gr.addColorStop(0,"rgba(255,255,255,1)");
    gr.addColorStop(.12,"rgba("+k+",.95)");
    gr.addColorStop(.3,"rgba("+k+",.28)");
    gr.addColorStop(1,"rgba("+k+",0)");
    g.fillStyle=gr; g.fillRect(0,0,32,32);
    sprites[k]=s; return s;
  }
  // Fixed full-sky projection of real equatorial coordinates (J2000).
  var stars=(window.ES_STARS||[]).map(function(s,i){
    var ra=s[1], dec=s[2];
    return {x:((ra+180)%360)/360, y:(75-dec)/150, mag:s[3],
      spr:sprite(color(s[4])), ph:(s[0]*.6180339%1)*Math.PI*2,
      sp: 1.1+(i*37%100)/65};
  });

  var planets=[
    {de:"Merkur",en:"Mercury",o:.19,r:3.2,p:38,a:2.3,c:["#e5d8c5","#9d9183","#3f3935"]},
    {de:"Venus",en:"Venus",o:.29,r:5.2,p:55,a:.3,c:["#fff0c6","#d9b77e","#6b4c30"]},
    {de:"Erde",en:"Earth",o:.40,r:6,p:75,a:2.0,c:["#b5ecff","#367fca","#102448"],earth:true},
    {de:"Mars",en:"Mars",o:.51,r:4.3,p:100,a:4.5,c:["#ffb68e","#c7603b","#51221c"]},
    {de:"Jupiter",en:"Jupiter",o:.64,r:12.5,p:150,a:.95,c:["#f7e6ca","#c9a27c","#594333"],bands:true},
    {de:"Saturn",en:"Saturn",o:.77,r:10,p:205,a:3.55,c:["#fff0c8","#d3b685","#655037"],ring:true},
    {de:"Uranus",en:"Uranus",o:.89,r:7,p:270,a:5.45,c:["#d7fffa","#78c5c9","#234f63"]},
    {de:"Neptun",en:"Neptune",o:1,r:6.8,p:340,a:1.65,c:["#a9c8ff","#3d62c7","#15245e"]}
  ];
  function makePlanet(p) {
    var s=document.createElement("canvas"); s.width=s.height=96;
    var g=s.getContext("2d");
    g.beginPath(); g.arc(48,48,44,0,Math.PI*2); g.clip();
    var gr=g.createRadialGradient(31,29,2,48,48,49);
    gr.addColorStop(0,p.c[0]);gr.addColorStop(.43,p.c[1]);gr.addColorStop(1,p.c[2]);
    g.fillStyle=gr;g.fillRect(0,0,96,96);
    if(p.bands||p.ring){
      for(var i=0;i<9;i++){g.fillStyle=i%2?"rgba(90,55,35,.18)":"rgba(255,240,210,.18)";g.fillRect(0,10+i*9,96,3+(i%3));}
    }
    if(p.earth){
      g.fillStyle="rgba(117,181,151,.65)";
      [[30,30,17,10],[53,53,13,23],[64,25,14,9],[25,62,11,12]].forEach(function(e){g.beginPath();g.ellipse(e[0],e[1],e[2],e[3],.5,0,Math.PI*2);g.fill();});
      g.fillStyle="rgba(255,255,255,.35)";g.beginPath();g.ellipse(40,43,26,4,-.3,0,Math.PI*2);g.fill();
    }
    var sh=g.createLinearGradient(15,15,85,85);
    sh.addColorStop(0,"rgba(0,0,10,0)");sh.addColorStop(.55,"rgba(0,0,10,.05)");sh.addColorStop(1,"rgba(0,0,10,.7)");
    g.fillStyle=sh;g.fillRect(0,0,96,96);
    return s;
  }
  planets.forEach(function(p){p.spr=makePlanet(p);});
  var bg=document.createElement("canvas");

  function resize(){
    dpr=Math.min(window.devicePixelRatio||1,1.5);
    w=window.innerWidth;h=window.innerHeight;
    c.width=Math.floor(w*dpr);c.height=Math.floor(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    bg.width=c.width;bg.height=c.height;
    var g=bg.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);
    var base=g.createLinearGradient(0,0,w,h);
    base.addColorStop(0,"#02040d");base.addColorStop(.5,"#060b20");base.addColorStop(1,"#030511");
    g.fillStyle=base;g.fillRect(0,0,w,h);
    [[.18,.25,.65,"83,55,145",.22],[.82,.55,.6,"24,91,139",.2],[.5,.2,.5,"95,48,110",.13]].forEach(function(n){
      var rr=Math.max(w,h)*n[2],gr=g.createRadialGradient(w*n[0],h*n[1],0,w*n[0],h*n[1],rr);
      gr.addColorStop(0,"rgba("+n[3]+","+n[4]+")");gr.addColorStop(1,"rgba("+n[3]+",0)");
      g.fillStyle=gr;g.fillRect(0,0,w,h);
    });
    draw();
  }
  function drawPlanet(p,x,y,scale){
    var R=p.r*scale;
    function ring(front){
      ctx.beginPath();
      ctx.ellipse(x,y,R*2.05,R*.62,-.35,front?0:Math.PI,front?Math.PI:Math.PI*2);
      ctx.strokeStyle="rgba(232,207,162,.62)";ctx.lineWidth=Math.max(1,R*.24);ctx.stroke();
    }
    if(p.ring)ring(false);
    var s=R*96/88;
    ctx.drawImage(p.spr,x-s/2,y-s/2,s,s);
    if(p.ring)ring(true);
    if(p.earth){
      var a=time/12, mx=x+Math.cos(a)*R*2.2,my=y+Math.sin(a)*R*.9;
      ctx.fillStyle="rgba(220,225,235,.85)";ctx.beginPath();ctx.arc(mx,my,Math.max(.8,R*.22),0,Math.PI*2);ctx.fill();
    }
  }
  function draw(){
    ctx.globalAlpha=1;
    ctx.drawImage(bg,0,0,w,h);
    var list=mobile.matches?stars.slice(0,750):stars;
    // Fill the viewport while preserving the relative sky; use a wide mapping.
    for(var i=0;i<list.length;i++){
      var s=list[i];
      if(s.y<0||s.y>1)continue;
      var x=s.x*w,y=s.y*h;
      var b=Math.max(.18,Math.min(1,1.15-(s.mag+1)/6.2));
      var tw=enabled?( .72+.28*Math.sin(time*s.sp+s.ph)*Math.sin(time*s.sp*.43+s.ph*1.7) ):.85;
      var size=(s.mag<1.5?11-s.mag*2:Math.max(2.4,8-s.mag*1.05));
      ctx.globalAlpha=Math.min(1,b*tw+.08);
      ctx.drawImage(s.spr,x-size/2,y-size/2,size,size);
      if(s.mag<.9){
        ctx.strokeStyle="rgba(220,235,255,.35)";ctx.lineWidth=.7;
        ctx.beginPath();ctx.moveTo(x-size*.65,y);ctx.lineTo(x+size*.65,y);ctx.moveTo(x,y-size*.65);ctx.lineTo(x,y+size*.65);ctx.stroke();
      }
    }
    ctx.globalAlpha=1;
    var spot=document.getElementById("solarSpot"), home=document.getElementById("screen-start");
    var cx=w/2,cy=h*.48,rx,labels=false;
    if(home&&!home.hidden&&spot){
      var rect=spot.getBoundingClientRect();
      cx=rect.left+rect.width/2;cy=rect.top+rect.height/2;
      rx=Math.min(rect.width*.47,rect.height/(w<=600?.98:.76));
      labels=true;ctx.globalAlpha=1;
    }else{
      if(w>900){cx=w*.84;cy=h*.55;rx=Math.min(w*.28,h*.65);}
      else{cx=w*.5;cy=h*.55;rx=w*.68;}
      ctx.globalAlpha=.42;
    }
    
    var mobileView=w<=600, alpha=ctx.globalAlpha, ry=rx*(mobileView&&labels?.46:.34);
    ctx.save();ctx.translate(cx,cy);ctx.rotate(-.10);
    for(var j=0;j<planets.length;j++){
      var o=planets[j].o;
      ctx.beginPath();ctx.ellipse(0,0,rx*o,ry*o,0,0,Math.PI*2);
      ctx.strokeStyle="rgba(160,195,235,"+(j===2?.32:.20)+")";ctx.lineWidth=1;ctx.stroke();
    }
    var scale=Math.max(.65,Math.min(1.55,rx/360));
    var pos=planets.map(function(p){var a=p.a+time*Math.PI*2/p.p;return {p:p,x:Math.cos(a)*rx*p.o,y:Math.sin(a)*ry*p.o,a:a};});
    function part(front){
      ctx.globalAlpha=alpha;
      pos.filter(function(q){return (q.y>=0)===front;}).sort(function(a,b){return a.y-b.y;}).forEach(function(q){drawPlanet(q.p,q.x,q.y,scale);});
    }
    part(false);
    var sr=Math.max(10,25*scale);
    var glow=ctx.createRadialGradient(0,0,sr*.3,0,0,sr*4.2);
    glow.addColorStop(0,"rgba(255,211,130,.65)");glow.addColorStop(.25,"rgba(255,170,75,.25)");glow.addColorStop(1,"rgba(255,130,50,0)");
    ctx.fillStyle=glow;ctx.beginPath();ctx.arc(0,0,sr*4.2,0,Math.PI*2);ctx.fill();
    var sun=ctx.createRadialGradient(-sr*.25,-sr*.25,1,0,0,sr);
    sun.addColorStop(0,"#fffdf0");sun.addColorStop(.45,"#ffe6a1");sun.addColorStop(.85,"#ffbd61");sun.addColorStop(1,"#f49a45");
    ctx.fillStyle=sun;ctx.beginPath();ctx.arc(0,0,sr,0,Math.PI*2);ctx.fill();
    part(true);
    if(labels&&w>520){
      ctx.font='10px ui-monospace, SFMono-Regular, Consolas, monospace';ctx.textAlign="center";
      ctx.fillStyle="rgba(220,232,248,.68)";
      pos.forEach(function(q){
        if(q.p.o>=.4)ctx.fillText(q.p[lang()],q.x,q.y+q.p.r*scale+13);
      });
    }
    ctx.restore();ctx.globalAlpha=1;
  }
  function tick(now){
    raf=null;
    if(document.hidden||!enabled)return;
    raf=requestAnimationFrame(tick);
    var interval=mobile.matches?1000/30:1000/45;
    if(last&&now-last<interval-1)return;
    var dt=last?Math.min((now-last)/1000,.1):0;
    last=now;time+=dt;draw();
  }
  function stop(){if(raf)cancelAnimationFrame(raf);raf=null;last=0;}
  function sync(){
    stop();
    document.body.classList.toggle("paused",document.hidden);
    document.body.classList.toggle("motion-off",!enabled);
    draw();
    if(enabled&&!document.hidden)raf=requestAnimationFrame(tick);
  }

  /* Ambient music */
  var audio=null, master=null, musicOn=false, chordTimer=null, chord=0, delay=null;
  var chords=[[50,57,60,64,69],[46,53,57,60,65],[41,48,52,57,60],[48,55,59,62,67]];
  function freq(n){return 440*Math.pow(2,(n-69)/12);}
  function playChord(){
    if(!audio||!musicOn||document.hidden)return;
    var now=audio.currentTime, notes=chords[chord++%chords.length];
    notes.forEach(function(n,i){
      [-4,4].forEach(function(det){
        var o=audio.createOscillator(),g=audio.createGain(),f=audio.createBiquadFilter();
        o.type=i===0?"sine":"triangle";o.frequency.value=freq(i===0?n-12:n);o.detune.value=det;
        f.type="lowpass";f.frequency.value=650;f.Q.value=.3;
        g.gain.setValueAtTime(0,now);
        g.gain.linearRampToValueAtTime(.035,now+3);
        g.gain.linearRampToValueAtTime(.026,now+7);
        g.gain.linearRampToValueAtTime(0,now+11);
        o.connect(f);f.connect(g);g.connect(master);o.start(now);o.stop(now+11.2);
      });
    });
  }
  function setMusic(on){
    musicOn=on;
    clearInterval(chordTimer);chordTimer=null;
    if(on){
      var AC=window.AudioContext||window.webkitAudioContext;
      if(!AC){musicOn=false;labelsUpdate();return;}
      if(!audio){
        audio=new AC();master=audio.createGain();master.gain.value=0;
        var comp=audio.createDynamicsCompressor();
        master.connect(comp);comp.connect(audio.destination);
        delay=audio.createDelay(2);delay.delayTime.value=.83;
        var fb=audio.createGain();fb.gain.value=.35;
        var wet=audio.createGain();wet.gain.value=.35;
        master.connect(delay);delay.connect(fb);fb.connect(delay);delay.connect(wet);wet.connect(comp);
      }
      audio.resume();
      master.gain.cancelScheduledValues(audio.currentTime);
      master.gain.setTargetAtTime(.8,audio.currentTime,.5);
      playChord();chordTimer=setInterval(playChord,8000);
    }else if(audio){
      master.gain.cancelScheduledValues(audio.currentTime);
      master.gain.setTargetAtTime(0,audio.currentTime,.12);
      setTimeout(function(){if(!musicOn&&audio)audio.suspend();},500);
    }
    labelsUpdate();
  }
  function labelsUpdate(){
    var en=lang()==="en";
    var m=document.getElementById("musicBtn"),a=document.getElementById("animBtn");
    if(m){
      m.setAttribute("aria-pressed",musicOn?"true":"false");
      var ml=en?(musicOn?"Music on":"Music off"):(musicOn?"Musik an":"Musik aus");
      m.setAttribute("aria-label",en?"Background music":"Hintergrundmusik");m.title=ml;
      m.querySelector(".ctl-text").textContent=ml;
      m.querySelector(".wave").style.display=musicOn?"":"none";
      m.querySelector(".mute").style.display=musicOn?"none":"";
    }
    if(a){
      a.setAttribute("aria-pressed",enabled?"true":"false");
      var al=en?(enabled?"Animation on":"Animation off"):(enabled?"Animation an":"Animation aus");
      a.setAttribute("aria-label",en?"Background animation":"Hintergrundanimation");a.title=al;
      a.querySelector(".ctl-text").textContent=al;
    }
  }
  document.getElementById("musicBtn").addEventListener("click",function(){setMusic(!musicOn);});
  document.getElementById("animBtn").addEventListener("click",function(){
    enabled=!enabled;
    try{localStorage.setItem(KEY,enabled?"on":"off");}catch(e){}
    labelsUpdate();sync();
  });
  if(reduce.addEventListener)reduce.addEventListener("change",function(e){
    var s=null;try{s=localStorage.getItem(KEY);}catch(err){}
    if(s===null){enabled=!e.matches;labelsUpdate();sync();}
  });
  window.addEventListener("resize",resize);
  var lastScroll=0;
  window.addEventListener("scroll",function(){
    if(!enabled&&!lastScroll){lastScroll=requestAnimationFrame(function(){lastScroll=0;draw();});}
  },{passive:true});
  document.addEventListener("visibilitychange",function(){
    sync();
    if(musicOn&&audio){
      if(document.hidden){clearInterval(chordTimer);audio.suspend();}
      else{audio.resume();playChord();clearInterval(chordTimer);chordTimer=setInterval(playChord,8000);}
    }
  });
  window.ES_SCENE={redraw:function(){draw();},update:labelsUpdate,get enabled(){return enabled;}};
  resize();labelsUpdate();sync();
})();
