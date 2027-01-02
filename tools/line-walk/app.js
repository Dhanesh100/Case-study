/* ── the walk ── */
function $(i){ return document.getElementById(i); }
function clamp(v,a,b){ return v<a?a:v>b?b:v; }
function sm(a,b,v){ v=clamp((v-a)/(b-a),0,1); return v*v*(3-2*v); }
var red=matchMedia('(prefers-reduced-motion:reduce)').matches,view=$('view'),sc=$('sc'),svg=$('him'),TW=13670,W0=250,W1=13320,H=236,K=H/200,SHARE=2330,UMB=3206;
var PAR={far:.05,mid:0,near:0},LAY=[],OBJ=[];
/* the whole walk in colour. The first view is there once more as a pencil sketch, for the opening only */
function lay(q,i){ return '<div class="pl-c" data-i="'+i+'">'+['far','mid','near'].map(function(k){ return '<svg class="ly '+k+'" data-k="'+k+'" width="'+q.w+'" height="810" viewBox="'+q.x+' 0 '+q.w+' 810"><g transform="translate('+q.x+')">'+q[k].join('')+'</g></svg>'; }).join('')+'</div>'; }
$('world').innerHTML=red?'':SC.slice(0,2).map(lay).join(''); $('pin').insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute"><defs>'+PATS+'</defs></svg>'+SC.map(lay).join('')); SC.forEach(function(q){ q.el=[]; q.show=true; });
document.querySelectorAll('.pl-c').forEach(function(c){ var q=SC[+c.dataset.i]; q.el.push(c); c.querySelectorAll('.ly').forEach(function(l){ LAY.push({el:l,q:q,f:PAR[l.dataset.k]}); }); });
/* the day: the colour of the sky at each point of the walk */
var SKY=[[0,'#ffd3b0'],[1000,'#ffdfbf'],[1350,'#f8ece2'],[1750,'#cfe9f2'],[3400,'#c3e4ee'],[3950,'#b3c6d1'],[5900,'#b7c9d3'],[6350,'#e6e4d6'],[6800,'#ffe3a8'],[7600,'#ffe3ab'],[7900,'#f4efe0'],[8200,'#cfe2f8'],[9300,'#c5d9f6'],[9850,'#f7c3b0'],[10350,'#e8a3a6'],[11100,'#a77bb4'],[11900,'#5d4b9c'],[13100,'#34347c']].map(function(q){ return [q[0],[1,3,5].map(function(i){ return parseInt(q[1].substr(i,2),16); })]; });
function sky(x){ for(var i=1;i<SKY.length-1&&SKY[i][0]<x;i++); var a=SKY[i-1],b=SKY[i],u=clamp((x-a[0])/(b[0]-a[0]),0,1); return 'rgb('+[0,1,2].map(function(k){ return Math.round(lerp(a[1][k],b[1][k],u)); }).join(',')+')'; }
$('habs').innerHTML=[[560,'01','I start from what we already know.','Policy Portfolio asks no new questions. It reads what people told us at sign-up and what they saved.'],[1010,'02','I write the words, not only the screens.','In Share Policy, the reason to share comes from the user&rsquo;s own policy.'],[1480,'03','I say what the numbers can&rsquo;t prove yet.','Both CoverSure case studies name what isn&rsquo;t measured.']].map(function(q){ return '<div class="hab" data-x="'+(7900+q[0]+80)+'" style="left:'+(7900+q[0])+'px;top:88px"><i>'+q[1]+'</i><b>'+q[2]+'</b><p>'+q[3]+'</p></div>'; }).join('');
var PH=[['../../../share-policy/img/el_nominee.webp','Share Policy','../../../share-policy/v7/'],['../../v2/img/pp-risk.webp','Policy Portfolio','../../../?case'],['../../v2/img/ss-home.webp','Shoppers Stop','../../work/shoppers-stop/'],['../../v2/img/inv-flow.webp','Invesco','../../work/invesco/'],['../../v2/img/kotak-deposits.webp','Kotak','../../work/kotak/'],['../../v2/img/ozone.webp','ICICI Ozone','../../work/icici/'],['img/b-sp.webp','Shapoorji','../../work/shapoorji/'],['../../v2/img/kingdom.webp','Kingdom OTT','../../work/kingdom/']];
$('prints').innerHTML=PH.map(function(q,i){ var x=150+i*126,t=(x+58-118)/1038; return '<a class="ph" href="'+q[2]+'" data-x="'+(12230+x+120)+'" style="left:'+(12230+x)+'px;top:'+n(297+186*t*(1-t))+'px;--r:'+[-3,2,-1.500,3,-2,1.500,-2.500,2][i]+'deg"><span><img src="'+q[0]+'" alt=""></span><p>'+q[1]+'</p></a>'; }).join('');
/* the line round the cards, signs and photos */
function frame(el,w,h,rd,sw){ var q=rd*.55,d='M'+rd+' 0H'+(w-rd)+'C'+(w-rd+q)+' 0 '+w+' '+(rd-q)+' '+w+' '+rd+'V'+(h-rd)+'C'+w+' '+(h-rd+q)+' '+(w-rd+q)+' '+h+' '+(w-rd)+' '+h+'H'+rd+'C'+(rd-q)+' '+h+' 0 '+(h-rd+q)+' 0 '+(h-rd)+'V'+rd+'C0 '+(rd-q)+' '+(rd-q)+' 0 '+rd+' 0Z'; el.insertAdjacentHTML('beforeend','<svg class="fr" aria-hidden="true" style="--d:1s"><path class="l" pathLength="1" d="'+d+'" stroke-width="'+sw+'"/></svg>'); }
document.querySelectorAll('.k').forEach(function(e){ frame(e,e.offsetWidth,e.offsetHeight,18,5); });
document.querySelectorAll('.hab').forEach(function(e){ var w=e.offsetWidth,h=e.offsetHeight,x=e.offsetLeft-7900; frame(e,w,h,14,3.6); var a=x+w/2,top=88+h,b=climb(a)+4; e.querySelector('svg').insertAdjacentHTML('afterbegin',fl(box(w/2-5,h,10,b-top),'#a06a42',{w:3.2})); });
document.querySelectorAll('.ph').forEach(function(e){ frame(e,116,e.offsetHeight,2,2.6); e.querySelector('svg').insertAdjacentHTML('beforeend','<path d="M52-9h12v16H52z" fill="#ffc52e" stroke="#17151a" stroke-width="2.4" stroke-linejoin="round"/>'); });
/* rain and snow */
(function(){ var r=rnd(23),a='',b='',i,x,y,l; for(i=0;i<84;i++){ x=r()*1500; y=r()*742; l=20+r()*34; [0,742].forEach(function(d){ a+='<path d="M'+n(x)+' '+n(y+d)+'l'+n(-l*.24)+' '+n(l)+'" stroke-width="'+(r()<.5?3:2.200)+'" stroke="'+(r()<.45?'#fffdf8':'#4d6b86')+'"/>'; }); } for(i=0;i<90;i++){ x=r()*2120; y=r()*742; l=2.200+r()*3.600; [0,742].forEach(function(d){ b+='<circle cx="'+n(x)+'" cy="'+n(y+d)+'" r="'+n(l)+'"/>'; }); }
 $('wfx').innerHTML='<div class="fall" data-x="3900" style="left:3800px;width:2760px"><i style="display:flex"><svg width="1500" height="1484" stroke-linecap="round" style="flex:none">'+a+'</svg><svg width="1500" height="1484" stroke-linecap="round" style="flex:none">'+a+'</svg></i></div><div class="fall sn" data-x="8060" style="left:7920px;width:2060px"><i><svg width="2120" height="1484" fill="#fffdf8">'+b+'</svg></i></div>'; })();
document.querySelectorAll('.k,.hab,.ph,.fall,.tale,.lit').forEach(function(e){ var p=e.closest('[data-x]'); OBJ.push({el:e,x:+(e.dataset.x||p.dataset.x),on:false});  });
OBJ.sort(function(a,b){ return a.x-b.x; }); var REST=OBJ;

var s=1,vw=1440,pw=0,wx=W0,v=0,ph=.02,idle=0,m=0,paint=W0-60,opening=red?-1:0,px0=0,maxx=W0,cam=0,last=0,raf=0,face=1,turn=1,cur=STAND.slice(),fit='city',ink=-1,wave=-1,fly=-1,lastPl=-1,seen=false;
function size(){ s=view.clientHeight/810; vw=view.clientWidth/s; pw=($('dock').offsetWidth+20)/s; $('walk').style.height=Math.round((W1-W0)*s+view.clientHeight)+'px'; sc.style.width=vw+'px'; sc.style.transform='scale('+s+')'; $('paint').style.width=$('pin').style.width=(vw+420)+'px'; $('wcd').classList.toggle('sm',vw<620); var h=$('hint'); h.style.left=(96*s-0)+'px'; h.style.top=(434*s)+'px'; h.style.maxWidth='480px'; var c=clamp(W0-Math.min(vw*.4,560),0,TW); $('hi').className=vw<620?'abs sm':'abs'; $('hi').style.left=vw<620?n(c+20)+'px':''; if(vw<620) h.style.cssText='left:20px;right:20px;top:'+Math.round(430*s)+'px'; }
function want(){ return clamp(W0+(scrollY-$('walk').offsetTop)/s,W0,W1); }
var CK=[[250,370],[1440,450],[2600,520],[3760,640],[5100,690],[6580,760],[7306,810],[7900,900],[9000,975],[9980,1065],[12000,1110],[13320,1140]];
function clock(x){ for(var i=1;i<CK.length-1&&CK[i][0]<x;i++); var a=CK[i-1],b=CK[i],t=Math.round((a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))/5)*5,h=Math.floor(t/60),q=t%60; return (h>12?h-12:h)+':'+(q<10?'0':'')+q+(h>=12?' pm':' am'); }
/* what the visitor picked. Nothing picked: the place decides */
var ME={fit:null,carry:null,board:false,dance:false};
function wear(x){ return ME.fit||(x<1410?'city':x<3800?'south':x<6610?'rain':x<6940?'south':x<7930?'block':x<10020?'snow':'eve'); }
function where(x){ for(var i=SC.length-1;i>0&&x<SC[i].x+20;i--); return i; }
var IDLE=[['phone',phone],['photo',camera,flash],['brolly',brolly],['drink',bottle],['warm',null],['look',null]];
/* his shadow is long in the morning and evening, short at noon */
var SHADE=[['#b3a59b',-150],['#a85f35',-60],null,['#c98f45',-30],['#a9c4ea',-110],['#4f4378',150]];
function shadow(i,y){ var q=SHADE[i]; if(!q) return ''; var d=q[1]; return '<path transform="translate('+n(wx)+' '+n(y)+')" d="'+curve([[-20,1],[24,1],[20+d*.45,16],[d*.95,30],[d*1.150-10,33],[d*1.100-26,28],[d*.6-22,14]],true)+'" fill="'+q[0]+'"/>'; }
function plane(t){ /* the policy he sends: a paper plane and its dashed line */
 var X=2344,Y=330; function at_(u){ return [X+u*300+26*Math.sin(u*8),Y-250*Math.pow(u,.8)+30*Math.sin(u*8)]; } var d='',i,e=Math.min(1,t/2.400),q=at_(e),p=at_(Math.max(0,e-.01)),a=Math.atan2(q[1]-p[1],q[0]-p[0])/R; for(i=0;i<46;i++){ var u=i/46; if(u>e-.03||u<e-.62) continue; var A=at_(u),B=at_(u+.011); d+='M'+n(A[0])+' '+n(A[1])+'L'+n(B[0])+' '+n(B[1]); }
 return '<g opacity="'+n(1-sm(2.300,3,t))+'"><path d="'+d+'" class="l" stroke-width="3"/><g transform="translate('+n(q[0])+' '+n(q[1])+') rotate('+n(a)+')"><path d="M26 0L-20-15-10 0-20 15z" fill="#fffdf8" stroke="#fffdf8" stroke-width="9" stroke-linejoin="round"/><path d="M26 0L-20-15-10 0-20 15z" fill="#fffdf8"/><path d="M26 0L-10 0-20 15z" fill="#bcd0ff"/><path d="M26 0L-20-15-10 0-20 15zM26 0H-10" class="l" stroke-width="3"/></g></g>'; }
function steps(){ /* footprints, only where he has been */ var d=''; for(var x=8020,i=0;x<Math.min(maxx-16,9940);x+=40,i++) if(x>cam-20&&x<cam+vw+20) d+='<ellipse cx="'+x+'" cy="'+n(gy(x)+(i%2?9:15))+'" rx="9" ry="3.400"/>'; return d?'<g fill="#a9c2e6">'+d+'</g>':''; }

/* ── a lift ──
   Scroll fast for a moment and someone stops for him. Slow down and they drop him right there. */
svg.innerHTML='<g id="h0"></g><g id="vb"></g><g id="ma"></g><g id="vf"></g><g id="mb"></g><g id="glass">'+GLASS+'</g><g id="h1"></g>';
var G={}; ['h0','vb','ma','vf','mb','h1'].forEach(function(k){ G[k]=$(k); });
var ride={st:'off',x:0,x0:0,v:0,t:0,fast:0,slow:0,mt:0,k:null,d:1,roll:0,down:false,stay:false,hi:null,wh:[]};
/* asked for: it comes to him wherever he is, and drives to the next case study. Any scroll, key or touch takes over */
var STOPS=[1780,3040,4880,5620,6560,10380,11100,11820,12500];
function nextStop(){ for(var i=0;i<STOPS.length;i++) if(STOPS[i]>wx+220) return STOPS[i]; return W1; }
function ask(k){ if(wx>6640&&wx<7260) return say_('Walk out of the store first'); if(wx>W1-400) return say_('This is the end of the walk'); var to=nextStop(); if(red){ goTo(to); return; } var r=ride; bring(k); r.st='come'; r.t=0; r.d=1; r.x=cam-260; r.x0=r.x-wx; r.down=r.stay=false; r.far=true; r.ask={to:to,y:scrollY}; face=1; ui(); wake(); }
function goTo(x){ scrollTo(0,$('walk').offsetTop+(x-W0)*s); wake(); }
function askStep(r,dt){ if(r.st!=='on'||r.mt<1) return; var y1=$('walk').offsetTop+(r.ask.to-W0)*s,left=(y1-r.ask.y)/s; r.ask.v=Math.min((r.ask.v||0)+900*dt,Math.max(90,Math.min(980,left*1.5))); r.ask.y=Math.min(y1,r.ask.y+r.ask.v*s*dt); scrollTo(0,r.ask.y); if(left<2) letGo(); }
function letGo(){ if(!ride.ask) return; ride.ask=null; if(ride.st==='on'&&Math.abs(v)<400) ride.down=true; ui(); }
['wheel','touchmove'].forEach(function(e){ addEventListener(e,letGo,{passive:true}); }); addEventListener('keydown',function(e){ if(/^(Arrow|Page|Home|End| )/.test(e.key)&&!e.target.closest('#look')) letGo(); });
function bring(k){ ride.far=false; var V=VEH[k]; G.vb.innerHTML=V.back; G.vf.innerHTML=V.front||''; ride.k=k; ride.hi=false; ride.wh=[].slice.call(svg.querySelectorAll('.wh')); }
function park(){ ride.st='off'; ride.k=null; G.vb.innerHTML=G.vf.innerHTML=''; ride.wh=[]; }
function rideStep(dt){ if(red) return; var r=ride,sp=Math.abs(v),d=v<0?-1:1,was=r.x; r.t+=dt; r.fast=sp>800?r.fast+dt:Math.max(0,r.fast-dt*2); r.slow=sp<330?r.slow+dt:0;
 if(r.ask){ askStep(r,dt); }
 if(!r.ask&&(r.st==='off'||r.st==='go')&&r.fast>.4&&onRoad(wx)&&onRoad(wx+d*Math.max(420,sp*1.2))){ var k=kindAt(wx); if(r.st==='off'||r.k!==k||r.d!==d){ bring(k); r.x=d>0?cam-250:cam+vw+250; } else if(r.hi) bring(k); r.st='come'; r.t=0; r.d=d; r.x0=r.x-wx; r.down=r.stay=false; was=r.x; }
 if(r.st==='come'){ var u=Math.min(1,r.t/(r.ask?1:.55)); r.x=wx+r.x0*Math.pow(1-u,2); if(!r.ask&&(r.slow>.15||d!==r.d&&sp>60)){ r.st='go'; r.t=0; r.v=700; } else if(u>=1){ r.st='on'; r.t=0; r.mt=0; } }
 else if(r.st==='on'){ r.x=wx; var end=!onRoad(wx+d*sp*.8); if(r.ask) end=false; else if(r.slow>.12&&r.t>.45||end||d!==r.d&&sp>60) r.down=true; r.mt=clamp(r.mt+(r.down?-dt/.36:dt/.3),0,1); if(r.down&&r.mt<=0){ r.st='go'; r.t=0; r.down=false; r.stay=end; r.v=0; if(sp<60) wave=0; } }
 if(r.st==='go'){ if(r.stay&&r.t>1.6){ r.stay=false; r.d=-r.d; r.v=0; r.t=.6; } if(!r.stay&&r.t>.5) r.v=Math.min(1200,r.v+1100*dt); r.x+=r.d*r.v*dt; if(!r.far&&r.x>7840&&r.x<7920) r.x=7840; if(r.d>0&&r.x>6560&&r.x<6700&&wx<6660) r.x=6560; if(r.x<cam-420||r.x>cam+vw+420) park(); }
 if(r.k) r.roll+=(r.x-was)*r.d; }
/* things in his way: he jumps them, and if you stop half way he stands on top */
function leap(){ var h=0,k=0; OBS.forEach(function(o){ var u=(wx-o.x)/(o.w/2+62); if(Math.abs(u)>=1) return; var arc=1-u*u,flat=Math.abs(wx-o.x)<o.w/2+6?o.h:0; h=lerp(flat,(o.h+24)*arc,m); k=Math.sqrt(arc); }); return [h,k]; }
function bump(x){ var b=0; OBS.forEach(function(o){ var u=(x+60-o.x)/120; if(Math.abs(u)<1) b=Math.max(b,(1-u*u)*Math.min(16,o.h*.5+5)); }); return b; }
function rideDraw(){ var r=ride; if(!r.k) return; var V=VEH[r.k],sp=Math.abs((r.st==='go')?r.v:v),b=(sp>30?Math.sin(r.roll/31)*1.6:0)-bump(r.x)*(sp>30?1:0),tilt=r.st==='on'&&r.down?1.6:r.st==='go'&&r.v>30&&r.v<500?-2.2:0,T='translate('+n(r.x)+' '+n(gy(r.x)+b+3)+') scale('+r.d+' 1) rotate('+tilt+')',hi=r.st==='go'&&r.t<1.5;
 if(V.live) G.vf.innerHTML=V.live(r.roll/45*.5,hi); else if(hi!==r.hi) G.vf.innerHTML=hi?V.hi:V.front; if(hi!==r.hi||V.live&&!r.wh.length){ r.hi=hi; r.wh=[].slice.call(svg.querySelectorAll('#vb .wh,#vf .wh')); }
 G.vb.setAttribute('transform',T); G.vf.setAttribute('transform',T); r.wh.forEach(function(w){ w.setAttribute('transform','rotate('+n(r.roll/w.dataset.r/R%360)+')'); }); }
function whoosh(){ /* speed lines and dust, only when they are really moving */ var r=ride,sp=Math.abs(r.st==='go'?r.v:v); if(!r.k||sp<420) return ''; var V=VEH[r.k],s='',i,y=gy(r.x),q=Math.floor(r.roll/70),o=rnd(q*77+13); for(i=0;i<3;i++){ var X=V.tail-16-o()*34,l=40+o()*70,Y=-44-i*62-o()*20; s+='M'+n(X)+' '+n(Y)+'h'+n(-l)+'M'+n(X-l-9)+' '+n(Y)+'h-8'; } var z=V.tail-14-(r.roll%70)*.5,k=.7+(r.roll%70)/120; return '<g transform="translate('+n(r.x)+' '+n(y)+') scale('+r.d+' 1)"><path d="'+s+'" class="l" stroke-width="3"/><path d="M'+n(z)+' -4q'+n(-10*k)+' 3 '+n(-16*k)+' '+n(-3*k)+'q'+n(-14*k)+' 2 '+n(-13*k)+' '+n(-11*k)+'q'+n(1*k)+' '+n(-11*k)+' '+n(13*k)+' '+n(-8*k)+'q'+n(7*k)+' '+n(-11*k)+' '+n(15*k)+' '+n(-2*k)+'" fill="#fffdf8" class="s" stroke-width="3"/></g>'; }

/* ── the others on the road ── */
WALK_.forEach(function(q){ q.at=q.x; q.ph=q.x%1; q.a=red?1:0; });
CATS.forEach(function(q){ q.at=q.x; q.st='sit'; q.t=q.x%3; });
var pal=null,stops=0,moved=true;
function cats(dt){ var s='',free=idle>.35&&!party&&ride.st!=='on'&&ride.st!=='come'&&wave<0&&wx<W1-5&&!(wx>UMB&&wx<6580); pal=null; CATS.forEach(function(q){ if(q.at<cam-120||q.at>cam+vw+120){ q.at=q.x; q.st='sit'; return; } if(q.x>paint-20) return; q.t+=red?0:dt; var near=free&&Math.abs(q.at-wx)<190;
  if(near){ var sd=q.at<wx?-1:1,to=wx+sd*70; if(red) q.at=to; if(Math.abs(q.at-to)>3){ var g=q.at<to?1:-1; q.d=g; q.st='walk'; q.at+=g*Math.min(Math.abs(q.at-to),130*dt); if(Math.abs(q.at-wx)<96) pal=q; if(!q.said){ q.said=1; SND.one('mew',.8,Math.floor(q.x)%3); } } else { q.st='play'; q.d=-sd; pal=q; } if(pal===q) face=sd; }
  else { q.st='sit'; q.said=0; if(Math.abs(q.at-wx)<420) q.d=wx<q.at?-1:1; } s+=party?'<g transform="translate(0 '+n(gy(q.at)*.07*beat_())+') scale(1 '+n(1-.07*beat_()).replace(/\.0$/,'')+')">'+cat(q,q.t)+'</g>':cat(q,q.t); }); return s; }
/* ── dancing ──
   On while the switch is on and a song plays. He dances whenever he stands still, and the people on the screen join in,
   the nearest first. Everyone keeps the same beat, taken from the song itself. */
var party=false,partyT=0,jam=0,bt=0,b0=0,bsong=null,tl_=-1;
function beat_(){ return red?0:.5+.5*Math.cos(2*Math.PI*bt); }
function now_(){ return red?Math.floor((bt-b0)/4)*4+.5:bt-b0; }
function beatStep(dt){ var was=party,q,T; party=ME.dance&&opening<0&&SND.playing(); if(!party){ partyT=0; return; } q=SND.song(); partyT+=dt; bt+=dt*q.b/60; T=SND.time(); if(T!==tl_){ tl_=T; var e=T*q.b/60-bt; bt+=Math.abs(e)>.5?e:e*Math.min(1,dt*8); } if(!was||bsong!==q.f||bt<b0){ bsong=q.f; b0=Math.floor(bt/4)*4; } }
function joins(q,x,dt){ var on=party&&x>cam-130&&x<cam+vw+130&&(red||partyT>.25+Math.abs(x-wx)/480); q.j=red?(on?1:0):clamp((q.j||0)+(on?dt:-dt)/.5,0,1); return q.j; }
/* one person, j of the way from what they were doing to dancing */
/* whoever stands too close steps aside to give him room */
function room(x){ var d=x-wx; return (d<0?-1:1)*Math.max(0,122-Math.abs(d))*jam; }
function dancer(k,o,j,i,wx_){ var f=typeof o.fit==='string'?FIT[o.fit]:o.fit,old=f.beard==='#ece7e2'||f.tash==='#f1ece6'?.6:.84+(i*7%5)*.04,c; if(k==='m'&&o.pose&&o.pose[17]){ /* sitting: shoulders, head and a hand in the air */ var p=o.pose.slice(),s=Math.sin(Math.PI*bt)*j*(red?0:1); p[8]+=5*s; p[13]+=8*s; if(!o.prop){ p[9]=lerp(p[9],138+14*s,j); p[10]=lerp(p[10],168+24*s,j); p[11]=lerp(p[11],112-14*s,j); p[12]=lerp(p[12],158-20*s,j); } c={}; for(var z in o) c[z]=o[z]; c.pose=p; return man_(c); }
 if(k==='m'&&j<.5){ c={}; for(z in o) c[z]=o[z]; c.turn=Math.max(.14,1-2*j); return man_(c); }
 return facing_({fit:o.fit,x:o.x+(o.cut?0:room(wx_)),y:o.y,h:o.h,cut:o.cut,grin:1,turn:k==='m'?Math.max(.14,2*j-1):1,dn:danceAt(SND.song().f,now_(),i+1,old*(k==='m'?2*j-1:j),o.h<170)}); }
function crowd(dt){ PEO.forEach(function(q,i){ var j=q.j||0; if(!party&&!j) return; j=joins(q,q.x,dt); if(!j&&!q.live) return; if(!q.el) q.el=$('pin').querySelector('[data-p="'+i+'"]'); if(!j){ q.el.innerHTML=q.was; q.live=false; return; } if(!q.live){ q.was=q.el.innerHTML; q.live=true; } q.el.innerHTML=dancer(q.k,q.o,j,i,q.x); }); }
/* the umbrella stays up when he dances in the rain */
function held_(h,line,thin){ var s='',p=h.r; function st(d,w,c){ s+='<path d="'+d+'" class="l" stroke-width="'+n(w||thin)+'"'+(c?' style="stroke:'+c+'"':'')+'/>'; } function fi(d,c){ s+='<path d="'+d+'" fill="'+c+'"/>'; } brolly({W:p,H:function(x,y){ return [p[0]+x,p[1]+y-6]; },line:line,thin:thin,pen:pen,stroke:st,fill:fi,part:function(d,c,l,f){ fi(d,c); if(l) st(l,line); if(f) st(f,thin); }}); return s+'<path d="'+curve(ell_(p,6.2),true)+'" fill="'+(FIT[fit].glove||FIT[fit].skin)+'" stroke="'+INK+'" stroke-width="'+n(thin)+'"/>'; }
function others(dt){ var s=''; WALK_.forEach(function(q){ var L0=cam-170,R0=cam+vw+170,inn=q.at>L0&&q.at<R0; if(!inn){ if(q.x<L0||q.x>R0){ q.at=q.x; q.a=red?1:0; } return; } if(!red){ if(q.at<paint-150) q.a=Math.min(1,q.a+dt*3); if(q.a>0){ var gv=q.v*(1-Math.min(1,(q.j||0)*2)); q.at+=q.d*gv*dt; q.ph+=gv*dt/(q.run?STRIDE[2]:lerp(STRIDE[1],STRIDE[0],.6))/(q.h/200); } } if(q.a<=0) return; if(joins(q,q.at,dt)>0){ if(q.j>=.5){ s+=dancer('m',{fit:q.f,x:q.at,y:gy(q.at)-3,h:q.h},q.j,WALK_.indexOf(q)*3+1,q.at); return; } }
  var y=gy(q.at)-3,p=gait(q.ph,q.run?1:0,.5),x='',b; if(q.arm){ b=act(q.arm); p[9]=b[9]; p[10]=b[10]; } 
  if(q.skate){ var c=q.ph*2*Math.PI*.5,u=Math.max(0,Math.sin(c)),g=Math.cos(c); p=pose({hy:98,nx:8,ny:7,fx:u>0?4-44*(.5-.5*g):-36,fy:u>0?-3:26+4*Math.sin(c*2),fp:u>0?-20:-64,lean:u>0?12:6,a:-20-16*u,b:6-10*u,c:24,d:40,head:-4}); var Y=y-13,X=q.at; y=Y; x='<g transform="translate('+n(X)+' '+n(Y+2)+') scale('+q.d+' 1)"><path d="M-46-6q6 6 12 6h62q8 0 13-7" fill="none" stroke="none"/><path d="M-46-6q6 6 12 6h62q8 0 13-7" fill="none" stroke="'+INK+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-26" cy="9" r="5.500" fill="#ffc52e" stroke="'+INK+'" stroke-width="2.800"/><circle cx="24" cy="9" r="5.500" fill="#ffc52e" stroke="'+INK+'" stroke-width="2.800"/></g>'; }
  s+='<g opacity="'+n(q.a)+'">'+x+man({fit:q.f,pose:p,x:q.at,y:y,h:q.h,face:q.d,pack:!!q.pack,prop:q.p,tote:q.tote,turn:q.j?Math.max(.14,1-2*q.j):1})+'</g>'; }); return s; }

function draw(dt){
 var sp=Math.abs(v),i=where(wx),end=wx>W1-5,y=gy(wx),prop=null,t=red?2.400:idle;
 cam=clamp(wx-Math.min(vw*.4,560),0,Math.max(0,TW-vw)); beatStep(dt); crowd(dt); var dg=party&&m<.4&&ride.st!=='on'&&ride.st!=='come'&&wave<0; jam=red?(dg?1:0):clamp(jam+(dg?dt:-dt)/.4,0,1);
 var tr='translate3d('+n(-cam)+'px,0,0)'; $('wcd').style.transform=tr; $('wfx').style.transform=tr;
 SC.forEach(function(q){ var show=q.x<cam+vw+260&&q.x+q.w>cam-260; if(show!==q.show){ q.show=show; q.el.forEach(function(e){ e.style.display=show?'':'none'; }); } });
 LAY.forEach(function(l){ if(!l.q.show) return; var mid=cam+vw/2,c=l.q.x+l.q.w/2,off=red?0:clamp(mid-c,-1800,1800)*l.f; l.el.style.transform='translate3d('+n(l.q.x-cam+off)+'px,0,0)'; });
 /* the opening: a pencil sketch draws itself, then the colour runs across it. After that everything is always in colour */
 if(opening>=0){ opening+=dt; var full=cam+vw+300,W=vw+420; if(opening>.9) paint=Math.min(full,paint+(900+2600*(opening-.9))*dt); if(Math.abs(wx-W0)>260) paint=full; var off=paint-cam-W; if(paint>=full){ opening=-1; $('paint').className='all'; $('paint').style.transform=$('pin').style.transform=''; var wl=$('world'); LAY=LAY.filter(function(l){ return !wl.contains(l.el); }); SC.forEach(function(q){ q.el=q.el.filter(function(e){ return !wl.contains(e); }); }); wl.remove(); } else { $('paint').style.transform='translate3d('+n(off)+'px,0,0)'; $('pin').style.transform='translate3d('+n(-off)+'px,0,0)'; } }
 else paint=cam+vw+300;
 var c0=sky(cam+vw*.5); if(c0!==px0) $('sky').style.background=px0=c0; var dk=cam+vw*.5>11250; view.classList.toggle('nl',dk); view.classList.toggle('nr',dk);
 var k,o,edge=Math.min(paint-70,cam+vw*.9); for(k=0;k<REST.length;k++){ o=REST[k]; if(o.x>edge) break; if(!o.on){ o.on=true; o.el.classList.add('on'); if(o.el.twist) o.el.twist(); } }
 seen=true; if(i!==lastPl){ lastPl=i; $('pl').textContent=SC[i].name; }
 /* clothes: he goes back to line, then the new colours fill in */
 var w=wear(wx); if(w!==fit&&ink<0){ ink=0; } if(ink>=0){ ink+=dt/.62; if(ink>.45&&fit!==w) fit=w; if(ink>=1||red){ ink=-1; fit=w; } } svg.style.setProperty('--co',ink<0?1:n(ink<.45?1-sm(0,.3,ink):sm(.5,1,ink)));
 /* pose: the walk, and whatever he does when he stands, blended */
 if(sp>=14) moved=true; else if(moved&&idle>.1){ moved=false; stops++; }
 var critters=cats(dt),rainy=ME.carry==='brolly'||!ME.carry&&i===2&&wx>UMB,shade=TREES.some(function(x){ return Math.abs(wx-x)<130; }),W_=['drink',bottle],loc=i===3?['photo',camera,flash]:IDLE[i],first=shade||stops%2?W_:loc,tt=red?1.500:t%11,late=tt>5.200,A=late?(first===W_?loc:W_):first,ta=late?tt-4.700:tt; t=ta;
 var run=sm(620,1050,sp),ease=1-sm(90,300,sp),wk=gait(ph,run,ease*(1-run)),id=STAND,nm=null;
 if(end) id=SIT; else if(wave>=0){ id=act('wave',wave); nm='wave'; } else if(pal){ id=act('pet',pal.t); nm='pet'; } else if(rainy){ id=act('brolly'); } else if(t>.45&&t<.9) id=act('look'); else if(t>=.9&&t<4.500){ id=act(A[0],t); nm=A[0]; }
 if(ME.board&&!end&&wave<0&&!pal&&m<.5&&!nm) id=STAND;
 var near=sm(70,20,Math.abs(wx-SHARE)); m+=((sp>14&&!end?1:0)-m)*(red?1:1-Math.exp(-dt*11)); var ie=red?1:1-Math.exp(-dt*(wave>=0?16:9)); for(k=0;k<18;k++) cur[k]+=(id[k]-cur[k])*ie; cur[17]=id[17];
 var P=cur.map(function(c,j){ return lerp(c,wk[j],m); }); P[17]=end?1:0; var mt=ride.st==='on'?ride.mt*ride.mt*(3-2*ride.mt):0,on=mt>.5; if(mt>0){ P=P.map(function(c,j){ return lerp(c,VEH[ride.k].pass[j],mt); }); nm=null; }
 var pk=(performance.now()-SND.pick)/1000; if(SND.playing()&&m<.5&&!red) P[13]+=3.200*Math.sin(performance.now()/60000*SND.bpm()*Math.PI*2);
 function arm(name,q){ var a=act(name); P[9]=lerp(P[9],a[9],q); P[10]=lerp(P[10],a[10],q); }
 if(on&&ride.k==='auto'){ prop=null; }
 else if(rainy&&nm!=='pet'){ arm('brolly',.98); prop=brolly; }
 else if(ME.carry==='chai'&&!(nm&&nm!=='wave')&&near<=0){ var ch=reach([20,16]); P[9]=ch[0]; P[10]=ch[1]; prop=chai; }
 else if(ME.carry==='bag'&&!(nm&&nm!=='wave')&&near<=0){ prop=bag; P[9]=lerp(P[9],0,.5); P[10]=lerp(P[10],6,.5); }
 else if(i===4&&!ME.carry&&!ME.board&&m>.3){ arm('pole',.9); P[9]+=7*Math.sin(ph*2*Math.PI)*m; prop=pole; P[8]+=(gy(wx-20)-gy(wx+20))*.22*face; }
 else if(near>0){ arm('press',near); P[13]=lerp(P[13],-16,near); }
 else if(wx>UMB-70&&wx<3800){ var u=sm(70,10,Math.abs(wx-UMB)); arm('press',u); P[13]=lerp(P[13],-16,u); if(wx>UMB) prop=furled; }
 else if(nm==='pet'){ prop=null; }
 else if(nm&&nm!=='wave'){ prop=A[1]; if(A[2]&&((t>2.200&&t<2.360)||(t>3.300&&t<3.460))) prop=A[2]; }
 else if(!ME.carry&&i===3&&wx>6940){ prop=bag; P[9]=lerp(P[9],0,.5); P[10]=lerp(P[10],6,.5); } else if(end) prop=chai; else if(!on&&ease>.5&&m>.4) arm('strap',(ease-.5)*2*m);
 if(nm&&prop&&m>.6&&prop!==pole) prop=null;
 if(pk<1.700&&(!prop||m<.5)&&nm!=='pet'){ arm('phone',sm(0,.25,pk)*(1-sm(1.400,1.700,pk))); if(pk>.15&&pk<1.550) prop=phone; }
 $('gone').classList.toggle('on',wx>UMB-130);
 if(wx>SHARE&&fly<0&&wx<SHARE+500&&v>0) fly=0; if(wx<SHARE-10) fly=-1; var extra=''; if(wx>UMB-130&&wx<=UMB){ var uf=sm(0,1,(wx-UMB+130)/130),ux=lerp(3222,wx+36,uf),uy=lerp(364,y-250,uf); extra+='<g transform="translate('+n(ux)+' '+n(uy)+') rotate('+n(uf*170)+')"><path d="M-7-24L0-32 7-24 5 22H-5Z" fill="#2456d6" stroke="#17151a" stroke-width="3.4" stroke-linejoin="round"/><path d="M0 22v12q0 7-7 6" class="l" stroke-width="3.4"/></g>'; } if(fly>=0&&fly<3){ fly+=dt; if(!red) extra+=plane(fly); }
 var ob=leap(y),air=ob[0]*(1-mt); if(ob[1]>0&&mt<.5){ var tk=ob[1]*m; P=P.map(function(c,j){ return lerp(c,JUMP[j],tk*.85); }); if(tk>.3) prop=prop===brolly||prop===bag?prop:null; }
 /* the skateboard, when it is picked: one push, then he rolls */
 var deck=''; if(ME.board&&mt<.5&&!end&&!on){ var c8=ph*Math.PI,uu=Math.max(0,Math.sin(c8)),gg=Math.cos(c8),SK=pose({hy:98,nx:8,ny:7,fx:uu>0?4-44*(.5-.5*gg):-30,fy:uu>0?-3:22+4*Math.sin(c8*2),fp:uu>0?-20:-60,lean:uu>0?12:6,a:-20-16*uu,b:6-10*uu,c:24,d:40,head:-4}); P=P.map(function(c,j){ return j===9||j===10?(prop?c:lerp(c,SK[j],m)):lerp(c,SK[j],m*(1-ob[1])); }); deck=jam>=.5?'':board_(wx,y-air-11,face,ph); }
 var hop=wave>=0&&wave<.42?Math.sin(wave/.42*Math.PI)*16:mt>0?Math.sin(mt*Math.PI)*30:0;
 rideDraw(); var me; if(jam>=.5){ var dq=danceAt(SND.song().f,now_(),0,2*jam-1); if(rainy){ dq.ra=30; dq.rb=168; dq.ln*=.5; } me=facing_({me:1,fit:fit,x:wx,y:y-air-hop,h:H,turn:Math.max(.14,2*jam-1),dn:dq,phones:'#e5493f',grin:1,held:rainy?held_:null}); } else me=man({fit:fit,pose:P,x:wx,y:y-hop-air-(deck?13:0)+(on?3+(Math.abs(v)>30?Math.sin(ride.roll/31)*1.6-bump(wx):0):0),h:lerp(H,250,mt),face:face,turn:Math.max(.14,Math.abs(turn)*(1-2*jam)),prop:jam>0&&prop!==brolly?null:prop,far:!on,phones:SND.playing()?'#e5493f':null}); SND.step(dt,on?0:air,!!deck); G.ma.innerHTML=mt>.35?me:''; G.mb.innerHTML=mt>.35?'':deck+me;
 var q=SHADE[i]; G.h0.innerHTML=steps()+(ride.k?'<ellipse cx="'+n(ride.x+ride.d*72)+'" cy="'+n(gy(ride.x)+6)+'" rx="168" ry="8" fill="'+(q?q[0]:'#9fb0bb')+'"/>':'')+(on?'':shadow(i,y))+others(dt)+critters; var c=whoosh();
 if(ink>=0){ var z=''; for(k=0;k<10;k++){ var an=k/10*Math.PI*2+.3,r0=96+ink*56,r1=r0+18*(1-ink); z+='M'+n(wx+r0*.62*Math.cos(an))+' '+n(y-126+r0*1.150*Math.sin(an))+'L'+n(wx+r1*.62*Math.cos(an))+' '+n(y-126+r1*1.150*Math.sin(an)); } c+='<path d="'+z+'" class="l" stroke-width="3" opacity="'+n(1-ink)+'"/>'; }
 var tx=(on?'Got a lift':jam>.5&&vw>=620?'Dancing to '+SND.song().t:clock(wx))+' · '+(end?'15':(15*(wx-W0)/(W1-W0)).toFixed(1))+' km',tw=(vw<620&&(tx=tx.split(' · ')[1]||tx),tx.length*7.300+20),ty=y-(prop===brolly?322:jam>.5?rainy?322:298:end?214:278)-(deck?13:0)-(mt<.5?leap(y)[0]:0),bx=clamp(wx,cam+tw/2+10,cam+vw-tw/2-10),hide=Math.min(1,Math.max(sm(90,150,Math.abs(wx-SHARE)),0),sm(90,150,Math.abs(wx-UMB))); if(BAN.some(function(q){ return bx+tw/2>q[0]-14&&bx-tw/2<q[1]+14; })) ty=520; var under=ty>=512&&(!end||jam>.5); if(under){ ty=GY+22; if(vw<620) bx=Math.max(cam+tw/2+8,Math.min(bx,cam+vw-pw-tw/2)); }
 c+='<g transform="translate('+n(bx)+' '+n(ty)+')" opacity="'+n(maxx-W0<30||vw>620&&wx<820?0:under?1:hide)+'"><rect x="'+n(-tw/2)+'" width="'+n(tw)+'" height="26" rx="13" fill="#17151a"/><text y="17.500" text-anchor="middle" font-family="PP Neue Montreal,Helvetica,sans-serif" font-weight="500" font-size="13.500" fill="#fffdf8">'+tx+'</text></g>';
 G.h1.innerHTML=c+extra; $('tap').style.transform='translate3d('+n(wx-48)+'px,'+n(y-238)+'px,0)';
}
function board_(x,y,d,p){ return '<g transform="translate('+n(x)+' '+n(y)+') scale('+d+' 1)"><path d="M-46-6q6 6 12 6h62q8 0 13-7" fill="none" stroke="'+INK+'" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M-45-6q6 6 11 6h62q8 0 12-6" fill="none" stroke="#e5604a" stroke-width="3.4" stroke-linecap="round"/><circle cx="-26" cy="8" r="5.500" fill="#ffc52e" stroke="'+INK+'" stroke-width="2.800"/><circle cx="24" cy="8" r="5.500" fill="#ffc52e" stroke="'+INK+'" stroke-width="2.800"/></g>'; }
function furled(c){ var p=c.H(0,6),a=[[p[0]-3,p[1]+24],[p[0]-5,p[1]-18],[p[0],p[1]-46],[p[0]+5,p[1]-18],[p[0]+3,p[1]+24]]; c.part(poly(a),'#2456d6',c.pen(a.concat([a[0]]),[[.3,.34]],1)); c.stroke('M'+n(p[0])+' '+n(p[1]+24)+'v10q0 6-6 5M'+n(p[0])+' '+n(p[1]-46)+'v-8',c.line); }
furled.under=1;
function tick(ts){ raf=0; var b=view.getBoundingClientRect(),vis=b.bottom>0&&b.top<innerHeight; view.classList.toggle('live',vis); if(!vis){ last=0; if(SND.ac) SND.level(1); return; } var dt=last?Math.min(.05,(ts-last)/1000):.016; last=ts; var w=want(),o=wx; wx+=(w-wx)*(red?1:1-Math.exp(-dt*11)); if(Math.abs(w-wx)<.3) wx=w; v+=((wx-o)/dt-v)*(1-Math.exp(-dt*9)); if(wx===w&&Math.abs(v)<14) v=0; maxx=Math.max(maxx,wx);
 var sp=Math.abs(v); idle=sp<14?idle+dt:0; if(sp>=14) face=v<0?-1:1; turn+=clamp(face-turn,-dt*11,dt*11); if(wave>=0){ wave+=dt; if(wave>1.500||sp>60) wave=-1; } if(Math.abs(wx-W0)>30) $('hint').classList.add('off');
 var run=sm(620,1050,sp),ease=1-sm(90,300,sp),st=lerp(lerp(STRIDE[1],STRIDE[0],ease),STRIDE[2],run)*K; ph+=(wx-o)*(face<0?-1:1)/st; rideStep(dt); draw(red?1:dt); raf=requestAnimationFrame(tick); }
function wake(){ if(!raf) raf=requestAnimationFrame(tick); }
$('tap').addEventListener('click',function(){ wave=0; });
/* keyboard: he walks to whatever has focus */
$('wcd').addEventListener('focusin',function(e){ var f=e.target; view.scrollLeft=view.scrollTop=0; if(f.id==='tap'||!f.matches(':focus-visible')) return; var r=f.getBoundingClientRect(); view.scrollLeft=0; var x=cam+(r.left+Math.min(r.width,400)/2)/s; scrollTo(0,$('walk').offsetTop+(clamp(x,W0,W1)-W0)*s); });
/* the map: the same six places, drawn small, and a way to jump between them */
(function(){ var S_=[[250,'Ghatkopar','Where the walk starts','6:10 am'],[1960,'The tea hills','Share Policy and Policy Portfolio','7:50 am'],[4900,'Pamban Bridge','Invesco and Kotak','11:20 am'],[6940,'Jaipur','Shoppers Stop','1 pm'],[8680,'Brahmatal','How I work','3:30 pm'],[10420,'Marine Drive','ICICI Ozone, Shapoorji, Kingdom OTT and my contact','5:55 pm']],P=[[90,310],[285,196],[480,310],[650,196],[830,310],[990,200]],s='';
 s+=cl([[400,300],[440,250],[520,262],[566,310],[540,352],[440,350]],'#8fc6d4',{c:1})+cl([[912,180],[960,140],[1050,140],[1090,190],[1076,262],[980,258]],'#8fc6d4',{c:1})+cl([[196,190],[240,140],[330,134],[384,176],[372,240],[280,256],[214,240]],'#b9dc8f',{c:1})+cl([[750,300],[790,226],[880,220],[926,290],[900,350],[790,352]],'#dbe7fa',{c:1})+cl([[566,190],[610,130],[700,134],[738,190],[700,250],[600,250]],'#f7c9a6',{c:1});
 var d=curve(P); s+='<path d="'+d+'" class="l" stroke-width="16" style="stroke:#fffdf8"/><path d="'+d+'" class="l" stroke-width="4.500" stroke-dasharray="2 13"/>'; function at_(i){ return P[i]; }
 var A=P[0]; s+=fl(box(A[0]-46,A[1]-78,34,58),'#f2b23e',{w:3})+fl(box(A[0]-12,A[1]-98,28,78),'#4fa5a0',{w:3})+ld('M'+(A[0]-38)+' '+(A[1]-66)+'h6M'+(A[0]-26)+' '+(A[1]-66)+'h6M'+(A[0]-38)+' '+(A[1]-50)+'h6M'+(A[0]-26)+' '+(A[1]-50)+'h6M'+(A[0]-4)+' '+(A[1]-84)+'h6M'+(A[0]-4)+' '+(A[1]-66)+'h6',{w:3}); A=P[1]; s+=fl([[A[0]-58,A[1]-18],[A[0]-30,A[1]-62],[A[0],A[1]-70],[A[0]+32,A[1]-54],[A[0]+56,A[1]-18]],'#7cbb50',{c:1,w:3})+ld('M'+(A[0]-38)+' '+(A[1]-42)+'q36-22 76 0M'+(A[0]-46)+' '+(A[1]-28)+'q46-22 94 0',{w:2.4});
 A=P[2]; s+=ld('M'+(A[0]-64)+' '+(A[1]-34)+'h128M'+(A[0]-50)+' '+(A[1]-34)+'v22M'+(A[0]+50)+' '+(A[1]-34)+'v22M'+(A[0]-24)+' '+(A[1]-34)+'l10-26h28l10 26M'+(A[0]-14)+' '+(A[1]-60)+'l14 26 14-26',{w:4}); A=P[3]; [[74,0],[54,24],[32,46]].forEach(function(q){ s+=fl(box(A[0]-q[0]/2,A[1]-42-q[1],q[0],24),'#ee8468',{w:3}); }); s+=ld('M'+(A[0]-22)+' '+(A[1]-20)+'v-10q6-8 12 0v10M'+(A[0]+10)+' '+(A[1]-20)+'v-10q6-8 12 0v10',{w:2.6});
 A=P[4]; s+=fl([[A[0]-58,A[1]-18],[A[0]-10,A[1]-94],[A[0]+50,A[1]-18]],'#fffdf8',{w:3})+cl([[A[0]-10,A[1]-90],[A[0]+46,A[1]-20],[A[0]-2,A[1]-20],[A[0]+2,A[1]-50]],'#7fa3dc')+fl([[A[0]+34,A[1]-16],[A[0]+54,A[1]-44],[A[0]+76,A[1]-16]],'#ff7a3d',{w:3}); A=P[5]; s+=dot(A[0]+10,A[1]-46,24,'#ff7a3d',3)+ld('M'+(A[0]-50)+' '+(A[1]-28)+'h110M'+(A[0]-34)+' '+(A[1]-16)+'h80',{w:3.4});
 P.forEach(function(p){ s+=dot(p[0],p[1],9,'#ffc52e',3.4); }); s+='<g id="here"></g>';
 $('trail').innerHTML='<svg viewBox="0 0 1100 420" aria-hidden="true">'+s+'</svg>'+S_.map(function(q,i){ return '<button type="button" data-go="'+q[0]+'" class="'+(i%2?'up':'')+'" style="left:'+n((P[i][0]-46)/11)+'%;top:'+n((P[i][1]+(i%2?-106:20))/4.2)+'%"><b>'+q[1]+'</b>'+q[2]+'<br>'+q[3]+'</button>'; }).join('');
 var D=$('map'); $('mapb').addEventListener('click',function(){ var i=0; while(i<S_.length-2&&S_[i+1][0]<wx) i++; var u=clamp((wx-S_[i][0])/(S_[i+1][0]-S_[i][0]),0,1),q=dense(P,20)[Math.round((i+u)*20)]||P[5]; $('here').innerHTML=man({fit:fit,pose:STAND,x:q[0],y:q[1]+4,h:84,lw:2.2}); D.showModal(); });
 $('mapx').addEventListener('click',function(){ D.close(); }); D.addEventListener('click',function(e){ var b=e.target.closest('[data-go]'); if(b){ letGo(); D.close(); var to=$('walk').offsetTop+(+b.dataset.go-W0)*s_(); wx=clamp(+b.dataset.go-(red?0:420),W0,W1); scrollTo(0,to); wake(); } else if(e.target===D) D.close(); });
 function s_(){ return view.clientHeight/810; } })();
/* ── the banners open with a twist ──
   fold: unfolds like a paper map. slats: a board of turning strips, like the ones on the highway. louvre: the same, lying down. spin: the whole board turns round */
var BAN=[].slice.call(document.querySelectorAll('.k')).map(function(e){ var c=e.offsetLeft+e.offsetWidth/2,w=e.offsetWidth; return [c-w/2,c+w/2]; }).concat([[12370,13290]]);
[].forEach.call(document.querySelectorAll('.k'),function(e){ var I=e.querySelector('.in'),w=e.offsetWidth,h=e.offsetHeight,k=e.dataset.tw,T=document.createElement('div'),i,N=k==='fold'?4:k==='slats'?8:k==='louvre'?6:1; if(red){ e.twist=function(){ e.classList.add('open'); }; return; }
 function copy(x,y){ var c=I.cloneNode(true); c.removeAttribute('id'); [].forEach.call(c.querySelectorAll('[id]'),function(q){ q.removeAttribute('id'); }); [].forEach.call(c.querySelectorAll('a'),function(q){ q.removeAttribute('href'); q.className=''; }); c.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(-x)+'px;top:'+(-y)+'px;right:auto;bottom:auto'; return c; }
 function cover(x,y){ var c=document.createElement('div'); c.className='cv'; c.textContent=e.dataset.n; c.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(-x)+'px;top:'+(-y)+'px'; return c; }
 function side_(cls,c){ var d=document.createElement('div'); d.className=cls; d.appendChild(c); return d; }
 T.className='tw '+k; T.setAttribute('aria-hidden','true'); var par=T; for(i=0;i<N;i++){ var s=document.createElement('div'),hz=k==='louvre',pw=hz?w:w/N,ph_=hz?h/N:h,x=hz?0:i*w/N,y=hz?i*h/N:0; s.className='sl'; s.style.cssText='--i:'+i+';--z:'+n((hz?ph_:k==='spin'?0:pw)/2*0)+'px;width:'+(pw+.6)+'px;height:'+(ph_+(hz?.6:0))+'px;left:'+(k==='fold'?(i?w/N:0):x)+'px;top:'+y+'px';
  if(k!=='fold') s.appendChild(side_('a',cover(x,y))); s.appendChild(side_('b',copy(x,y))); par.appendChild(s); if(k==='fold') par=s; }
 e.insertBefore(T,I); e.twist=function(){ requestAnimationFrame(function(){ requestAnimationFrame(function(){ T.classList.add('go'); }); }); setTimeout(function(){ e.classList.add('open'); T.remove(); },1750); };
 if(matchMedia('(hover:hover)').matches){ e.addEventListener('pointermove',function(q){ var r=e.getBoundingClientRect(); e.style.setProperty('--ry',n(((q.clientX-r.left)/r.width-.5)*7)+'deg'); e.style.setProperty('--rx',n(-((q.clientY-r.top)/r.height-.5)*6)+'deg'); }); e.addEventListener('pointerleave',function(){ e.style.setProperty('--ry','0deg'); e.style.setProperty('--rx','0deg'); }); } });

/* ── your choices: clothes, what he carries, the skateboard, a lift ── */
var CL=[['','Auto'],['city','Overshirt'],['south','Lungi'],['block','Block print'],['eve','Evening'],['snow','Puffer']],CA=[['','Auto'],['brolly','Umbrella'],['chai','Chai'],['bag','Shopping bag'],['none','Nothing']],LI=[['bike','Bike'],['scooty','Scooty'],['auto','Auto'],['cycle','Cycle']],lk=$('look'),lb=$('lookb');
function say_(t){ $('said').textContent=t; }
(function(){ function row(t,a,k,art){ return '<fieldset><legend>'+t+'</legend><div class="opts '+k+'">'+a.map(function(q){ return '<button type="button" data-k="'+k+'" data-v="'+q[0]+'">'+(art?art(q[0]):'')+'<span>'+q[1]+'</span></button>'; }).join('')+'</div></fieldset>'; }
 lk.innerHTML='<div class="lh"><h2>Make him yours</h2><button type="button" id="lookx" aria-label="Close">&times;</button></div>'+row('Clothes',CL,'fit',function(f){ return f?'<svg viewBox="-34 -128 76 132" aria-hidden="true">'+man({fit:f,pose:STAND,x:0,y:0,h:122,lw:2.2})+'</svg>':'<svg viewBox="-34 -128 76 132" aria-hidden="true"><path d="M4-92a30 30 0 1 1-28 20M-24-94v22h22" fill="none" stroke="#17151a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'; })+row('In his hand',CA,'carry')+row('Gets around',[['','On foot'],['1','Skateboard']],'board')+row('Ask for a lift to the next project',LI,'lift',function(k){ var V=VEH[k]; return '<svg viewBox="-104 -262 360 274" aria-hidden="true">'+V.back+(V.live?V.live(.6):V.front)+'</svg>'; })+'<p id="said" role="status"></p>'; })();
function ui(){ [].forEach.call(lk.querySelectorAll('[data-k]'),function(b){ var k=b.dataset.k; if(k!=='lift') b.setAttribute('aria-pressed',String((k==='board'?(ME.board?'1':''):ME[k]||'')===b.dataset.v)); }); lb.classList.toggle('ride',!!ride.ask); lb.lastChild.textContent=ride.ask?'Get off here':'Clothes and lifts'; }
/* the dance switch. It starts the music if nothing is playing */
function dance(v){ ME.dance=v; $('danceb').setAttribute('aria-checked',String(v)); if(v) SND.go(); wake(); }
$('danceb').addEventListener('click',function(){ dance(!ME.dance); });
function look_(v){ lk.hidden=!v; lb.setAttribute('aria-expanded',String(v)); say_(''); (v?lk.querySelector('[data-k]'):lb).focus({preventScroll:true}); }
lb.addEventListener('click',function(){ if(ride.ask) letGo(); else look_(lk.hidden); });
lk.addEventListener('click',function(e){ if(e.target.id==='lookx') return look_(false); var b=e.target.closest('[data-k]'); if(!b) return; var k=b.dataset.k,x=b.dataset.v; if(k==='lift'){ say_(''); ask(x); if(ride.ask||red) look_(false); } else if(k==='board') ME.board=!!x; else ME[k]=x||null; ui(); wake(); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!lk.hidden) look_(false); }); document.addEventListener('pointerdown',function(e){ if(!lk.hidden&&!e.target.closest('#look,#dock')){ lk.hidden=true; lb.setAttribute('aria-expanded','false'); } }); ui();
/*SOUND*/
size(); if(!red) requestAnimationFrame(function(){ $('world').classList.add('go'); }); addEventListener('resize',function(){ size(); wake(); }); addEventListener('scroll',wake,{passive:true}); wake();

/* ── close up ── */
function fig(h,t,d){ return '<div><svg viewBox="0 0 220 330" aria-hidden="true">'+h+'</svg><b>'+t+'</b><span>'+d+'</span></div>'; }
var CAST=[['city','Overshirt and wide trousers','Ghatkopar'],['south','Printed shirt and lungi','Tea hills'],['rain','Lungi folded up','Pamban Bridge, in rain'],['block','Block-print shirt','Jaipur, from Shoppers Stop'],['snow','Thermals and a puffer','Brahmatal'],['eve','Evening print','Marine Drive']];
$('cast').innerHTML=CAST.map(function(q){ return fig('',q[1],q[2]); }).join('');
$('gs').innerHTML=[['city','phone','Checks the map','Ghatkopar',phone],['south','photo','Takes a photo','At a case study',flash],['block','drink','Drinks water','Anywhere, and always under a tree',bottle],['snow','warm','Warms his hands','Brahmatal'],['city','pet','Plays with a cat','When he stops near one'],['block','jump','Jumps what is in the way','Suitcases, rocks, logs, puddles'],['south','music','Changes the music','When you pick a track',phone],['eve','sit','Sits with a chai','Marine Drive, at 15 km',chai]].map(function(q){ return fig((q[1]==='sit'?'<path d="M-4 237.500h122v77H-4z" fill="#e3c9c6"/><path d="M-4 236h122M116 236v78" class="l" stroke-width="4"/>':'')+'<path d="M-4 315h228" class="l" stroke-width="4" stroke-dasharray="150 9 52 9"/>'+(q[1]==='pet'?cat({at:0,x:0,c:'#ff9d4a',d:-1,st:'play'},.4).replace(/translate\([^)]*\)/,'translate(190 318)'):q[1]==='jump'?'<path d="M62 314l4-26 20-14 34 0 18 16 8 24z" fill="#c8c2cc" stroke="#17151a" stroke-width="4" stroke-linejoin="round"/>':'')+man({fit:q[0],pose:q[1]==='sit'?SIT:q[1]==='jump'?JUMP:act(q[1]==='music'?'phone':q[1]),x:q[1]==='sit'?78:100,y:q[1]==='jump'?262:314,h:q[1]==='jump'?250:280,prop:q[4],phones:q[1]==='music'?'#e5493f':null}),q[2],q[3]); }).join('');
$('rides').innerHTML=[['bike','A bike','Tea hills','south'],['auto','An auto','Pamban Bridge, out of the rain','rain'],['scooty','A scooty','Jaipur','block'],['cycle','A cycle','Marine Drive','eve']].map(function(q){ var V=VEH[q[0]],p=man({fit:q[3],pose:V.pass,x:0,y:0,h:250,far:false}); return '<div><svg viewBox="-110 -270 370 285" aria-hidden="true"><path d="M-110 1h370" class="l" stroke-width="4" stroke-dasharray="190 10 60 9"/>'+V.back+p+(V.live?V.live(.6):V.front)+'</svg><b>'+q[1]+'</b><span>'+q[2]+'</span></div>'; }).join('');
$('dn').innerHTML=[['Side step','Any song'],['Bhangra','Jalandhar'],['The light bulb','Naraina'],['Street procession','Naraina, Jalandhar'],['Garba clap','Vadodora'],['Thumka','Naraina, Vadodora'],['The twist','Porch Swing Days'],['How children dance','Any song but Dhaka']].map(function(q){ return fig('',q[0],q[1]); }).join('');
var DG=[['step','city',1],['bhangra','his'],['bulb','south',1],['street','raja'],['clap','didi'],['thumka','her'],['twist','eve',1],['jump','kid']],dns=[].slice.call($('dn').querySelectorAll('svg'));
function jig(){ var r=$('dn').getBoundingClientRect(); if(r.bottom<-100||r.top>innerHeight+100) return; dns.forEach(function(e,i){ var q=DG[i]; e.innerHTML='<path d="M-4 315h228" class="l" stroke-width="4" stroke-dasharray="120 9 70 9"/>'+facing_({fit:q[1],me:q[2],grin:1,x:110,y:313,h:q[1]==='kid'?190:246,dn:MOVES[q[0]](red?.5:scrollY/120+i)}); }); }
addEventListener('scroll',jig,{passive:true}); jig();
var casts=[].slice.call($('cast').querySelectorAll('svg'));
function strut(){ var r=$('cast').getBoundingClientRect(); if(r.bottom<-100||r.top>innerHeight+100) return; casts.forEach(function(e,i){ var q=CAST[i],rn=q[0]==='rain',p=gait((red?0:scrollY/230)+i*.13+.02,0,0),a; if(rn){ a=act('brolly'); p[9]=a[9]; p[10]=a[10]; } e.innerHTML='<path d="M-4 315h228" class="l" stroke-width="4" stroke-dasharray="120 9 70 9" stroke-dashoffset="'+n(red?0:scrollY/230*150*1.400+i*40)+'"/>'+man({fit:q[0],pose:p,x:108,y:314,h:rn?250:280,prop:rn?brolly:q[0]==='block'?bag:null}); }); }
addEventListener('scroll',strut,{passive:true}); strut();
