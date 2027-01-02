/* ── sound ──
   Real recordings of each place, one for every step, and a list of licensed music. All of it is listed in SOUNDS.md.
   Nothing plays until the visitor asks: one button turns it all on, and the same button turns it off. */
var SND={on:false,ac:null,ready:false},TRACKS=[
 {f:'naraina',t:'Naraina',m:'Bollywood club feel',b:80.95},{f:'vadodora',t:'Vadodora',m:'Sitar and bansuri, chilled',b:97},{f:'jalandhar',t:'Jalandhar',m:'Sitar with a heavy groove',b:81},{f:'dhaka',t:'Dhaka',m:'Slow sarod',b:60},{f:'porch',t:'Porch Swing Days',m:'Acoustic guitars, road trip',b:110}];
/* name: how long it runs before it repeats */
var BEDS={city:18,hills:18,rain:14.5,bazaar:18,snow:17.5,sea:18,talk:18,engine:5,wheel:6.2,purr:5.8},HIT={road:0,dirt:6,wet:12,snow:18,mew:24,bell:27};
(function(){ var tune=new Audio(),cur_=0,btn=$('mplay'),name=$('mname'),list=$('mlist'),amb=$('amb'),big=$('bigsound'),foot=0,was=0,beds={},hits=null,lastK=null,turn_=0; tune.preload='none'; tune.volume=.5;
 function near(i){ var q=SC[i],a=q.x,b=q.x+q.w; return Math.min(sm(a-260,a+260,wx)+(i===0?1:0),1)*(1-(i===5?0:sm(b-260,b+260,wx))); }
 SND.playing=function(){ return !tune.paused&&!tune.ended; }; SND.bpm=function(){ return TRACKS[cur_].b; }; SND.pick=-9; SND.song=function(){ return TRACKS[cur_]; }; SND.time=function(){ return tune.currentTime; }; SND.go=function(){ if(!SND.playing()) play(cur_); };
 function paint_(){ var p=SND.playing(); btn.setAttribute('aria-label',p?'Pause music':'Play music'); btn.classList.toggle('on',p); name.textContent=TRACKS[cur_].t; [].forEach.call(list.children,function(b,i){ b.setAttribute('aria-pressed',String(i===cur_)); }); }
 var sm_=innerWidth<=860,full=true; function label(t){ full=!t; amb.lastChild.textContent=t||(sm_?'Sound':SND.on?'Sound is on':'Turn on sound'); amb.setAttribute('aria-label',t||(SND.on?'Sound is on':'Turn on sound')); amb.classList.toggle('on',SND.on); amb.setAttribute('aria-pressed',String(SND.on)); if(big) big.classList.toggle('off',SND.on); }
 function load_(f){ return fetch('audio/'+f+'.m4a'); }
 function get(f){ return load_(f).catch(function(){ return load_(f); }).then(function(r){ if(!r.ok) throw new Error(f); return r.arrayBuffer(); }).then(function(a){ return new Promise(function(ok,no){ SND.ac.decodeAudioData(a,ok,no); }); }); }
 function bed(k){ return get(k).then(function(b){ var s=SND.ac.createBufferSource(),g=SND.ac.createGain(); g.gain.value=0; s.buffer=b; s.loop=true; s.loopStart=.15; s.loopEnd=.15+BEDS[k]; s.connect(g); g.connect(SND.out); s.start(0,.15+Math.random()*BEDS[k]*.8); beds[k]={g:g.gain,s:s}; }); }
 function start(){ var A=window.AudioContext||window.webkitAudioContext; if(!A) return Promise.reject(); SND.ac=new A(); SND.out=SND.ac.createGain(); SND.out.gain.value=0; var l=SND.ac.createDynamicsCompressor(); l.threshold.value=-10; l.ratio.value=5; l.attack.value=.004; SND.out.connect(l); l.connect(SND.ac.destination);
  /* where he is now comes first, the rest after */
  var here=['city','hills','rain','bazaar','snow','sea'][where(wx)],rest=Object.keys(BEDS).filter(function(k){ return k!==here; }); get('steps').then(function(b){ hits=b; }).catch(function(){}); return bed(here).then(function(){ SND.ready=true; rest.reduce(function(p,k){ return p.then(function(){ return bed(k); }).catch(function(){}); },Promise.resolve()); }); }
 /* the browser says it is playing, but the clock stands still: the computer's own sound output is stuck, so say that */
 function check(){ var t=SND.ac.currentTime; setTimeout(function(){ if(!SND.on||document.hidden) return; if(SND.ac.currentTime-t<.05){ label('Your computer isn’t playing sound'); check(); } else if(!full) label(); },1500); }
 SND.turn=function(v){ SND.on=v; if(!v){ label(); SND.level(); return; } if(!SND.ac){ label('Loading…'); start().then(function(){ label(); wake(); check(); },function(){ SND.on=false; SND.ac=null; label('Sound didn’t load. Try again'); }); } else label(); if(SND.ac) SND.ac.resume(); SND.level(); wake(); };
 function play(i){ var ch=i!==cur_||!tune.src; cur_=(i+TRACKS.length)%TRACKS.length; if(ch) tune.src='audio/'+TRACKS[cur_].f+'.m4a'; SND.pick=performance.now(); if(!SND.on&&!SND.ac) SND.turn(true); var p=tune.play(); if(p) p.catch(function(e){ paint_(); if(e.name!=='AbortError') dance(false); }); paint_(); wake(); }
 list.innerHTML=TRACKS.map(function(q){ return '<button type="button"><b>'+q.t+'</b><span>'+q.m+'</span></button>'; }).join('');
 [].forEach.call(list.children,function(b,i){ b.addEventListener('click',function(){ play(i); open_(false); name.focus(); }); });
 function open_(v){ list.hidden=!v; name.setAttribute('aria-expanded',String(v)); } name.addEventListener('click',function(){ open_(list.hidden); }); document.addEventListener('click',function(e){ if(!e.target.closest('#player')) open_(false); }); document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!list.hidden){ open_(false); name.focus(); } });
 btn.addEventListener('click',function(){ if(SND.playing()){ tune.pause(); dance(false); } else play(cur_); paint_(); }); $('mnext').addEventListener('click',function(){ play(cur_+1); }); ['play','pause','error'].forEach(function(k){ tune.addEventListener(k,paint_); }); tune.addEventListener('ended',function(){ play(cur_+1); });
 amb.addEventListener('click',function(){ SND.turn(!SND.on); }); if(big) big.addEventListener('click',function(){ SND.turn(true); if(!SND.playing()) play(cur_); });
 SND.level=function(hide){ if(SND.ac) SND.out.gain.setTargetAtTime(!SND.on||hide||document.hidden?0:SND.playing()?.62:1,SND.ac.currentTime,.12); };
 document.addEventListener('visibilitychange',function(){ SND.level(); });
 SND.one=function(k,vol,i){ if(!SND.on||!hits) return; var s=SND.ac.createBufferSource(),g=SND.ac.createGain(); s.buffer=hits; s.playbackRate.value=.95+Math.random()*.1; g.gain.value=vol; s.connect(g); g.connect(SND.out); s.start(0,(HIT[k]+(i||0))*.6,.58); };
 function set(k,v,t){ if(beds[k]) beds[k].g.setTargetAtTime(v,SND.ac.currentTime,t||.25); }
 SND.step=function(dt,air,roll){ if(!SND.on||!SND.ready) return; var sp=Math.abs(v),w=SC.map(function(q,i){ return near(i); }),r=ride; SND.level();
  var head=r.st==='on'?Math.min(1,sp/1500):0; set('city',w[0]*.95); set('hills',w[1]*.9); set('rain',w[2]); set('bazaar',w[3]*.95); set('snow',Math.min(1.3,w[4]+head*.5)); set('sea',w[5]*.9+w[2]*.2); set('talk',w[0]*.25+w[5]*.4);
  var d=r.k?Math.abs(r.x-wx):9999,ev=r.k&&r.k!=='cycle'?Math.max(0,1-d/1500):0,rs=r.st==='go'?r.v:r.st==='come'?900:sp; set('engine',ev*ev*.8,.09); if(ev&&beds.engine) beds.engine.s.playbackRate.setTargetAtTime(({bike:.8,scooty:1.1,auto:.95}[r.k]||1)*(.75+Math.min(.7,rs/1900)),SND.ac.currentTime,.12);
  set('wheel',roll?Math.min(.9,sp/420):r.k==='cycle'?Math.max(0,1-d/900)*Math.min(1,rs/300)*.9:0,.1); if(r.k!==lastK){ if(r.k==='cycle') SND.one('bell',.7); lastK=r.k; } set('purr',pal&&pal.st==='play'?.7:0,.3);
  var i=where(wx),on=['road','dirt','wet','road','snow','road'][i],k=Math.floor(ph*2-.06); if(k!==foot){ if(r.st!=='on'&&air<4&&sp>20&&!roll){ turn_=(turn_+1+Math.floor(Math.random()*2))%6; SND.one(on,Math.min(1.7,1.15+sp/2400),turn_); } foot=k; } if(was>14&&air<=14&&r.st!=='on') SND.one(on,1.9,0); was=air; };
 label(); paint_(); })();
