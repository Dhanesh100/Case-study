/* ── dancing ──
   A dance pose is: hip sideways, hip down, lean · left and right arm (upper arm, forearm: degrees out from hanging down) ·
   left and right foot (sideways, lifted) · head tilt, look · shoulders. Every move is a function of the beat, so it always
   lands on the music. Knees are lowest exactly on the beat. */
var DN0={hx:0,dy:0,ln:0,la:14,lb:8,ra:14,rb:8,lx:-14,ll:0,rx:14,rl:0,tl:0,lk:0,sl:0,sr:0};
var MOVES=(function(){ var PI=Math.PI; function kn(b){ return .5+.5*Math.cos(2*PI*b); } function sn(b){ return Math.sin(2*PI*b); } function alt(b){ return Math.tanh(2*Math.cos(PI*b))/Math.tanh(2); } function up(b){ return Math.max(0,Math.sin(PI*b)); } function turnto(b,k){ /* -1 … 1, changing side every k beats */ var p=((b/k)%2+2)%2,e=.5/k; function r(u){ u=clamp(u,0,1); return u*u*(3-2*u); } return p<1?2*r(p/e)-1:1-2*r((p-1)/e); }
 function D(o){ var r={},k; for(k in DN0) r[k]=o[k]==null?DN0[k]:o[k]; return r; }
 return {
  /* step, touch, step, touch, with the elbows swinging */
  step:function(b){ var f=function(u){ return -Math.cos(PI*u/2); },d=Math.sin(PI*b/2)>=0?1:-1,x=f(b),v=Math.abs(Math.sin(PI*b/2)),s=Math.sin(PI*b); return D({hx:15*x,dy:3+6*kn(b),ln:3*x,rx:15+17*f(b+.42*d),lx:-15+17*f(b-.42*d),rl:d>0?7*v*up(b*1):2*v,ll:d<0?7*v*up(b*1+1):2*v,la:32+16*s,lb:146+20*s,ra:32-16*s,rb:146-20*s,tl:5*x,lk:x}); },
  /* bhangra: hands up, wrists turning, shoulders on every half beat, one knee up at a time */
  bhangra:function(b){ var k=kn(2*b),a=alt(b),l=Math.max(0,a),r=Math.max(0,-a); return D({hx:5*a,dy:8*k,ln:2.5*a,la:116+9*k,lb:158+20*sn(b),ra:116+9*k,rb:158-20*sn(b),sl:-4*k,sr:-4*k,ll:24*l,lx:-17-5*l,rl:24*r,rx:17+5*r,tl:5*a}); },
  /* one hand turns a light bulb, the other pats a dog. Changes side every four beats */
  bulb:function(b){ var w=turnto(b,4),h=(w+1)/2,tw=17*sn(b),pat=15*kn(b),hi=[128,172+tw],lo=[44,4+pat]; return D({hx:-11*w,dy:3+7*kn(b),ln:-5*w,la:lerp(hi[0],lo[0],h),lb:lerp(hi[1],lo[1],h),ra:lerp(lo[0],hi[0],h),rb:lerp(lo[1],hi[1],h),lx:-17,rx:17,ll:(1-h)*6*kn(b+.5),rl:h*6*kn(b+.5),tl:6*w,lk:w}); },
  /* a street procession: both hands in the air, pumping, and a hop on every beat */
  street:function(b){ var a=alt(b),j=up(b%1),k=kn(b); return D({hx:6*a,dy:8*k-3*j,ln:5*a,la:140+14*a,lb:168+10*a,ra:140-14*a,rb:168-10*a,lx:-16,rx:16,ll:8*j+(a>0?9*a:0),rl:8*j+(a<0?-9*a:0),tl:5*a,sl:-3*Math.max(0,a),sr:-3*Math.max(0,-a)}); },
  /* garba: open, and clap on every second beat, turning from side to side */
  clap:function(b){ var c=Math.pow(kn(b/2),1.6),x=turnto(b,2),k=kn(b); return D({hx:10*x,dy:3+6*k,ln:5*x,la:lerp(78,16,c),lb:lerp(128,232,c),ra:lerp(78,16,c),rb:lerp(128,232,c),lx:-15+6*x,rx:15+6*x,ll:7*Math.max(0,x)*(1-k),rl:7*Math.max(0,-x)*(1-k),tl:6*x,lk:x*1.4}); },
  /* hips: one hand on the waist, the other in the air */
  thumka:function(b){ var a=alt(b),w=turnto(b,8),h=(w+1)/2,hi=[132,160+16*Math.sin(PI*b)],lo=[44,-38]; return D({hx:12*a,dy:3+4*kn(b),ln:-5*a,la:lerp(hi[0],lo[0],h),lb:lerp(hi[1],lo[1],h),ra:lerp(lo[0],hi[0],h),rb:lerp(lo[1],hi[1],h),lx:-13,rx:13,ll:a<0?-5*a:0,rl:a>0?5*a:0,tl:6*a,lk:-a*.8}); },
  /* the twist: slowly down and up again */
  twist:function(b){ var s=Math.sin(PI*b),q=.5-.5*Math.cos(PI*b/4); return D({hx:9*s,dy:3+17*q+2*kn(b),ln:-6*s,la:38+22*s,lb:128+26*s,ra:38-22*s,rb:128-26*s,lx:-18-3*s,rx:18-3*s,ll:s>0?3*s:0,rl:s<0?-3*s:0,tl:-4*s}); },
  /* how children dance */
  jump:function(b){ var j=up(b%1),a=alt(b); return D({hx:3*a,dy:9*kn(b)-17*j,ln:6*a*j,la:40+92*j,lb:56+104*j,ra:40+92*j,rb:56+104*j,lx:-14-7*j,rx:14+7*j,ll:17*j,rl:17*j,tl:7*a}); },
  /* slow, for a tune without a beat */
  sway:function(b){ var s=Math.sin(PI*b/2),t=Math.sin(PI*b/2-.7),u=Math.sin(PI*b/2-1.3); return D({hx:13*s,dy:4+3*Math.cos(PI*b),ln:5*s,la:92-30*t,lb:112-46*u,ra:92+30*t,rb:112+46*u,lx:-17,rx:17,ll:Math.max(0,s)*4,rl:Math.max(0,-s)*4,tl:8*t,lk:s}); } }; })();
/* halfway between two poses. turn: whole turns to add to each forearm so it takes the short way round */
function dmix(p,q,t,turn){ var r={},k; for(k in DN0) r[k]=lerp(p[k],q[k]+(turn&&turn[k]||0),t); return r; }
function dturn(p,q){ function w(k){ return Math.round((p[k]-q[k])/360)*360; } return {lb:w('lb'),rb:w('rb')}; }
/* each song has its own way of dancing. Eight beats of a move each; every fourth time everybody does the same one */
var STYLE={naraina:['bulb','thumka','step','street'],vadodora:['clap','step','sway','thumka'],jalandhar:['bhangra','street','clap','bulb'],dhaka:['sway','thumka','sway','step'],porch:['twist','step','clap','twist']};
function danceAt(song,b,seed,amp,kid){ var L=STYLE[song],q=Math.floor(b/8),f=b-q*8; function mv(i){ if(i%4===0) return L[0]; if(kid&&(i+seed)%2&&song!=='dhaka') return 'jump'; return L[(i+seed)%L.length]; } var m=MOVES[mv(q)](b); if(q>0&&f<1&&mv(q-1)!==mv(q)) { /* the way round is chosen once, when the change starts */ var A=MOVES[mv(q-1)],B=MOVES[mv(q)]; m=dmix(A(b),m,f*f*(3-2*f),dturn(A(q*8),B(q*8))); } return amp===1?m:dmix(DN0,m,amp); }
