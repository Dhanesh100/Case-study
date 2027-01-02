/* ── sound ──
   Everything around him is made here, live, so each step lands with his foot and the engine follows the scroll.
   It is off until the visitor turns it on. The music is a list of licensed tracks; see SOUNDS.md. */
var SND={on:false,ac:null},TRACKS=[
 {f:'naraina',t:'Naraina',m:'Bollywood club feel',b:81},{f:'vadodora',t:'Vadodora',m:'Sitar and bansuri, chilled',b:97},{f:'jalandhar',t:'Jalandhar',m:'Sitar with a heavy groove',b:81},{f:'dhaka',t:'Dhaka',m:'Slow sarod',b:60},{f:'porch',t:'Porch Swing Days',m:'Acoustic guitars, road trip',b:110}];
function makeSound(ac,out){ var S={},rate=ac.sampleRate;
 function buf(sec,f){ var b=ac.createBuffer(1,sec*rate,rate),d=b.getChannelData(0); f(d); return b; }
 var white=buf(3,function(d){ for(var i=0;i<d.length;i++) d[i]=Math.random()*2-1; }),brown=buf(6,function(d){ var l=0,i,k=2400; for(i=0;i<d.length;i++){ l=(l+.02*(Math.random()*2-1))/1.02; d[i]=l*3.5; } for(i=0;i<k;i++) d[i]=lerp(d[d.length-k+i],d[i],i/k); });
 function filt(t,f,q){ var x=ac.createBiquadFilter(); x.type=t; x.frequency.value=f; x.Q.value=q||.7; return x; }
 function gain(v){ var g=ac.createGain(); g.gain.value=v; return g; }
 function bed(b,chain){ var s=ac.createBufferSource(),g=gain(0),n_=s; s.buffer=b; s.loop=true; chain.forEach(function(c){ n_.connect(c); n_=c; }); n_.connect(g); g.connect(out); s.start(0,Math.random()*2); return g; }
 function lfo(p,hz,amt){ var o=ac.createOscillator(),g=gain(amt); o.frequency.value=hz; o.connect(g); g.connect(p); o.start(); }
 S.rain=bed(white,[filt('highpass',900),filt('lowpass',6800)]); S.patter=bed(white,[filt('bandpass',2600,.5),(function(){ var g=gain(.55); lfo(g.gain,7.300,.18); lfo(g.gain,11.700,.14); return g; })()]);
 var wf=filt('bandpass',360,.9),wg=gain(.6); lfo(wf.frequency,.11,150); lfo(wf.frequency,.27,70); lfo(wg.gain,.17,.3); S.wind=bed(brown,[wf,wg]);
 var sg=gain(.5); lfo(sg.gain,.12,.38); S.sea=bed(brown,[filt('highpass',140),filt('lowpass',1300),sg]);
 S.city=bed(brown,[filt('lowpass',260)]);
 /* people talking: a few low voices with no words, far enough away that you only hear that they are there */
 S.talk=gain(0); var tl=filt('lowpass',1500); S.talk.connect(tl); tl.connect(out); var VO=[118,141,196,225,104].map(function(f0){ var o=ac.createOscillator(),a=filt('bandpass',500,5),b=filt('bandpass',1300,7),g=gain(0),h=gain(.5); o.type='sawtooth'; o.frequency.value=f0; o.connect(a); o.connect(b); a.connect(g); b.connect(h); h.connect(g); g.connect(S.talk); o.start(); return {o:o,a:a,b:b,g:g,f:f0,next:0,rest:0}; });
 function babble(t){ VO.forEach(function(q){ if(t<q.next) return; if(q.rest<=0){ q.g.gain.setTargetAtTime(0,t,.05); q.next=t+.4+Math.random()*1.900; q.rest=4+Math.floor(Math.random()*9); return; } q.rest--; var d=.1+Math.random()*.13; q.o.frequency.setTargetAtTime(q.f*(.9+Math.random()*.22),t,.06); q.a.frequency.setTargetAtTime(300+Math.random()*480,t,.03); q.b.frequency.setTargetAtTime(900+Math.random()*1100,t,.03); q.g.gain.setTargetAtTime(.5+Math.random()*.5,t,.018); q.g.gain.setTargetAtTime(.12,t+d*.65,.03); q.next=t+d; }); }
 /* engine */
 var eo=ac.createOscillator(),e2=ac.createOscillator(),am=gain(.5),el=filt('lowpass',420,.8),en=ac.createBufferSource(),eng=gain(.5); eo.type='sawtooth'; e2.type='square'; eo.frequency.value=46; e2.frequency.value=23; en.buffer=brown; en.loop=true; eo.connect(am); en.connect(eng); eng.connect(am); var eg=gain(.5); e2.connect(eg); eg.connect(am.gain); am.connect(el); S.engine=gain(0); el.connect(S.engine); S.engine.connect(out); eo.start(); e2.start(); en.start();
 S.set=function(g,v,k){ g.gain.setTargetAtTime(v,ac.currentTime,k||.25); };
 S.hit=function(o,t){ var s=ac.createBufferSource(),f=filt(o.t||'bandpass',o.f,o.q),g=gain(0); t=t||ac.currentTime; s.buffer=white; s.connect(f); f.connect(g); g.connect(out); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(o.v,t+(o.a||.003)); g.gain.exponentialRampToValueAtTime(.0001,t+o.d); s.start(t,Math.random()*2,o.d+.02); };
 S.step=function(on,v){ var t=ac.currentTime,r=.85+Math.random()*.3,i; v*=r; /* heel, then sole */
  if(on==='snow'){ for(i=0;i<9;i++) S.hit({f:1300+Math.random()*2200,q:1.300,v:v*(.16+Math.random()*.26),a:.002,d:.018+Math.random()*.022},t+i*.013+Math.random()*.008); S.hit({t:'lowpass',f:260,v:v*.5,d:.09},t); return; }
  S.hit({t:'lowpass',f:on==='road'?210:170,v:v*1.100,d:.07},t); S.hit({f:(on==='dirt'?1500:950)*r,q:.9,v:v*.3,d:on==='dirt'?.07:.035},t+.004); S.hit({f:(on==='dirt'?2300:1700)*r,q:.8,v:v*(on==='dirt'?.2:.1),a:.012,d:.06},t+.055); if(on==='wet') S.hit({t:'highpass',f:2400,v:v*.12,a:.008,d:.11},t+.01); };
 S.tick=function(v){ S.hit({f:3400,q:3,v:v,a:.001,d:.012}); };
 S.babble=babble; S.eng=function(hz,cut){ var t=ac.currentTime; eo.frequency.setTargetAtTime(hz,t,.12); e2.frequency.setTargetAtTime(hz/2,t,.12); el.frequency.setTargetAtTime(cut,t,.12); };
 return S; }
(function(){ var tune=new Audio(),cur_=0,btn=$('mplay'),name=$('mname'),list=$('mlist'),amb=$('amb'),foot=0,was=0,spin=0; tune.preload='none'; tune.volume=.6;
 function near(i){ var q=SC[i],a=q.x,b=q.x+q.w; return Math.min(sm(a-260,a+260,wx)+(i===0?1:0),1)*(1-(i===5?0:sm(b-260,b+260,wx))); }
 SND.playing=function(){ return !tune.paused&&!tune.ended; }; SND.bpm=function(){ return TRACKS[cur_].b; }; SND.pick=-9;
 function paint(){ var p=SND.playing(); btn.setAttribute('aria-label',p?'Pause music':'Play music'); btn.classList.toggle('on',p); name.textContent=TRACKS[cur_].t; [].forEach.call(list.children,function(b,i){ b.setAttribute('aria-pressed',String(i===cur_)); }); }
 function play(i){ var ch=i!==cur_||!tune.src; cur_=(i+TRACKS.length)%TRACKS.length; if(ch) tune.src='audio/'+TRACKS[cur_].f+'.m4a'; SND.pick=performance.now(); tune.play().catch(function(){ paint(); }); paint(); wake(); }
 list.innerHTML=TRACKS.map(function(q){ return '<button type="button"><b>'+q.t+'</b><span>'+q.m+'</span></button>'; }).join('');
 [].forEach.call(list.children,function(b,i){ b.addEventListener('click',function(){ play(i); open_(false); name.focus(); }); });
 function open_(v){ list.hidden=!v; name.setAttribute('aria-expanded',String(v)); } name.addEventListener('click',function(){ open_(list.hidden); }); document.addEventListener('click',function(e){ if(!e.target.closest('#player')) open_(false); }); document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!list.hidden){ open_(false); name.focus(); } });
 btn.addEventListener('click',function(){ if(SND.playing()) tune.pause(); else play(cur_); paint(); }); $('mnext').addEventListener('click',function(){ play(cur_+1); }); ['play','pause','error'].forEach(function(k){ tune.addEventListener(k,paint); }); tune.addEventListener('ended',function(){ play(cur_+1); });
 amb.addEventListener('click',function(){ SND.on=!SND.on; if(SND.on&&!SND.ac){ var A=window.AudioContext||window.webkitAudioContext; SND.ac=new A(); SND.out=SND.ac.createGain(); SND.out.gain.value=0; var lim=SND.ac.createDynamicsCompressor(); lim.threshold.value=-14; lim.ratio.value=6; SND.out.connect(lim); lim.connect(SND.ac.destination); SND.s=makeSound(SND.ac,SND.out); } if(SND.on) SND.ac.resume(); amb.setAttribute('aria-pressed',String(SND.on)); amb.textContent=SND.on?'Sound on':'Sound off'; SND.level(); wake(); });
 SND.level=function(hide){ if(SND.ac) SND.out.gain.setTargetAtTime(!SND.on||hide||document.hidden?0:SND.playing()?.34:.8,SND.ac.currentTime,.15); };
 document.addEventListener('visibilitychange',function(){ SND.level(); });
 SND.step=function(dt,air){ if(!SND.on) return; var s=SND.s,sp=Math.abs(v),w=SC.map(function(q,i){ return near(i); }),r=ride,t=SND.ac.currentTime; SND.level();
  var head=r.st==='on'?.5+.5*Math.min(1,sp/1500):0; s.set(s.rain,w[2]*.13); s.set(s.patter,w[2]*.1); s.set(s.wind,Math.min(1.500,w[4]*.8+w[1]*.28+w[5]*.15+head*.5)); s.set(s.sea,w[5]*.42+w[2]*.18); s.set(s.city,w[0]*.26+w[3]*.15+w[5]*.15); s.set(s.talk,w[0]*.24+w[3]*.22+w[5]*.15); s.babble(t);
  var d=r.k?Math.abs(r.x-wx):9999,ev=r.k&&r.k!=='cycle'?Math.max(0,1-d/1500):0,rs=r.st==='go'?r.v:r.st==='come'?900:sp,base={bike:38,scooty:64,auto:50}[r.k]||40; s.set(s.engine,ev*ev*.24,.09); if(ev) s.eng(base*(1+Math.min(1.100,rs/1500)),260+Math.min(520,rs*.3)); if(r.k==='cycle'&&r.st!=='off'){ spin+=Math.abs(rs)*dt; if(spin>46){ spin=0; s.tick(.05*Math.max(0,1-d/900)); } }
  var i=where(wx),on=['road','dirt','wet','road','snow','road'][i],k=Math.floor(ph*2-.06); if(k!==foot){ if(r.st!=='on'&&air<4&&sp>20) s.step(on,1+Math.min(.5,sp/1600)); foot=k; } if(was>14&&air<=14&&r.st!=='on') s.step(on,1.900); was=air; };
 paint(); })();
