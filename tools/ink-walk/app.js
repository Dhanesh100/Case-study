/* The walk. Scrolling moves the camera; the man's steps come from how far he travels, so his feet hold the ground.
   Scroll slowly and he walks, fast and he runs, up and he turns back. Stop and he stands, then does something.
   Reduced motion: no smoothing, steps, idle moves or parallax. */
(()=>{
const $=i=>document.getElementById(i),view=$('view'),sc=$('sc'),track=$('track'),far=$('far'),ground=$('ground'),svg=$('man'),tap=$('tap'),walk=$('walk'),hint=$('hint'),pl=$('pl');
const calm=matchMedia('(prefers-reduced-motion:reduce)'),man=new Man(svg),F=.55,BASE=742;
/* order of the boards, and the place each stretch is in */
const ORDER=[['sp','city'],['pp','city'],['icici','tea'],['invesco','sea'],['kotak','sea'],['shoppers','pink'],['kingdom','snow'],['ab','snow'],['shapoorji','drive'],['bye','drive']];
const items=ORDER.map(([id,p])=>({el:$(id),id,p,board:$(id).classList.contains('k')}));
let W,S,ph,max,hM,segs,cam=0,px=0,phase=.02,face=1,faceT=1,v=0,mv=0,rn=0,last=0,H0,H1;
function size(){const w=view.clientWidth,h=view.clientHeight,keep=max?cam/max:null;S=h/810;W=w/S;ph=W<760;sc.classList.toggle('ph',ph);hint.parentNode.classList.toggle('ph',ph);sc.style.cssText=`width:${W}px;transform:scale(${S})`;
  const bw=ph?348:740,gap=ph?560:1240;H0=ph?372:Math.min(620,W*.5);H1=ph?340:430;let x=W*(ph?1.25:1.12);
  for(const i of items){const iw=i.el.offsetWidth;i.x=x;i.el.style.left=x+'px';i.c=x+iw/2;x+=(i.board?bw:iw)+gap-bw}
  const L=items[items.length-1];max=L.x-(ph?16:W*.4);
  walk.style.height=max*S+h+'px';
  /* the places, each as long as its boards need, sliding at F of his speed */
  segs=[];for(const i of items){const g=segs[segs.length-1];if(g&&g.p==i.p)g.b=i.c;else segs.push({p:i.p,a:i.c,b:i.c})}
  segs.forEach((g,n)=>{g.from=n?(segs[n-1].b+g.a)/2:0;if(n)segs[n-1].to=g.from});segs[segs.length-1].to=max+W;
  const X=c=>(c-W*.5)*F+W*.5;let s='';segs.forEach((g,n)=>{const P=PLACES[g.p],O=ph?60:170,a=n?X(g.from)-O:-60,b=X(g.to)+(n==segs.length-1?W*.5:O),w=b-a;s+=`<svg x="${r1(a)}" y="0" width="${r1(w)}" height="740" style="overflow:hidden;${n?'--l:'+2*O+'px;':''}${n<segs.length-1?'--r:'+2*O+'px':''}">${P.d(Math.round(w),P.c)}</svg>`;g.X=a});
  far.innerHTML=`<svg width="${r1(max*F+W*1.2)}" height="740">${s}</svg>`;
  hM=H0;if(keep!=null)scrollTo(0,keep*max*S);cam=target();seen=-1;frame(0,true)}
const target=()=>clamp(scrollY/S,0,max);
/* he starts large beside the headline and the camera pulls back as he sets off */
const spot=c=>{const t=smooth(0,W*(ph?1:.8),c);return{x:lerp(W*(ph?.56:.74),W*(ph?.5:.17),t),h:lerp(H0,H1,t)}};
const rgb=h=>[1,3,5].map(i=>parseInt(h.length<5?h[(i+1)/2].repeat(2):h.substr(i,2),16)),mixc=(a,b,t)=>{a=rgb(a);b=rgb(b);return`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],t)))})`};
let act=null,aw=0,rest=0,seen=-1,shot=new Set,turn=0,blink=0,nextBlink=2,clock=0,name='';
const start=k=>{act={k,t:0,done:false}};
function choose(mx){
  const b=items.find(i=>i.board&&i.c-cam>W*(ph?.2:.3)&&i.c-cam<W*(ph?.8:.95)&&!shot.has(i.id));
  if(cam<20&&!shot.has('hi')){shot.add('hi');return start('wave')}
  if(cam>max-20&&!shot.has('bye')){shot.add('bye');return start('wave')}
  if(b){shot.add(b.id);act={k:'photo',t:0,b};return}
  start(['drink','watch'][turn++%2])}
function frame(dt,force){
  const to=target(),still=calm.matches,old=cam;cam=still?to:Math.abs(to-cam)<.3?to:cam+(to-cam)*(1-Math.exp(-dt*9));
  const s=spot(cam),wx=cam+s.x,o=spot(old),dx=dt?wx-old-o.x:0,k=s.h/2289,u=dt?dx/k/dt:0; // u: speed in units of the drawing
  v+=(u-v)*(1-Math.exp(-dt*12));const sp=Math.abs(v);
  const moving=Math.abs(dx)>.02;
  mv+=((sp>110&&!still?1:0)-mv)*(1-Math.exp(-dt*(sp>110?14:7)));rn+=(smooth(2600,4700,sp)-rn)*(1-Math.exp(-dt*7));
  if(sp>60)faceT=v>0?1:-1;face+=(faceT-face)*(1-Math.exp(-dt*16));if(Math.abs(faceT-face)<.02)face=faceT;
  const D=lerp(WALK.D,RUN.D,rn),cyc=Math.min(sp/D,lerp(1.9,2.5,rn));if(!still)phase+=cyc*dt*(v*faceT<0?-1:1);
  clock+=dt;
  /* when nobody scrolls */
  if(moving||still){rest=0;if(act)act.end=true}else if(!act){rest+=dt;if(rest>(shot.size||cam>20?1:.9)+(turn>1?3.5:0)){rest=0;choose()}}
  if(act){const A=ACTS[act.k];act.t+=dt;if(act.t>A.t||act.end)aw-=dt*(act.end?7:3);else aw=Math.min(1,aw+dt*3);
    if(act.b&&act.t>1.4&&!act.f&&!act.end){act.f=1;const n=act.b.el.querySelector('.in');n.classList.remove('flash');void n.offsetWidth;n.classList.add('flash')}
    if(aw<=0){aw=0;act=null}}
  let q=mix(gait(phase,WALK),gait(phase,RUN,1),rn);q=mix(STAND,q,mv);
  if(act){const A=ACTS[act.k],e=smooth(0,1,aw);q=mix(q,{...q,...A.pose(act.k=='drink'?smooth(.35,.9,act.t)*(1-smooth(2.5,3,act.t)):1,clock)},e)}
  nextBlink-=dt;if(nextBlink<0){blink=.12;nextBlink=2.2+Math.random()*3}blink-=dt;
  man.draw(q,{wind:rn*.9+mv*.18*Math.sin(phase*TAU*2)+(still?0:.07*Math.sin(clock*1.7)),bag:mv*(1.3+2*rn)*Math.sin(phase*TAU*2+.6),breath:still?0:(1-mv)*Math.sin(clock*2.1),blink:blink>0&&!still,prop:aw>.3&&act?ACTS[act.k].prop:''});
  const fx=Math.abs(face)<.3?.3*(faceT):face,f=ph?BASE+18:BASE;
  svg.style.transform=`translate(${r1(s.x)}px,${f}px) scale(${(k*fx).toFixed(4)},${k.toFixed(4)}) translate(-485px,-2282px)`;
  tap.style.cssText=`width:${r1(s.h*.36)}px;height:${r1(s.h)}px;transform:translate(${r1(s.x-s.h*.18)}px,${r1(f-s.h)}px)`;
  track.style.transform=`translate3d(${r1(-cam)}px,0,0)`;far.style.transform=`translate3d(${r1(-cam*F)}px,0,0)`;
  const mid=cam+W*.5;if(mid!==seen){seen=mid;let n=segs.findIndex(g=>mid<g.to);if(n<0)n=segs.length-1;const g=segs[n],c=PLACES[g.p].c,m=W*.5;let a=c,b=c,t=0;
    if(n&&mid-g.from<m){a=PLACES[segs[n-1].p].c;t=.5+.5*(mid-g.from)/m}else if(n<segs.length-1&&g.to-mid<m){b=PLACES[segs[n+1].p].c;t=.5-.5*(g.to-mid)/m}
    view.style.background=mixc(a[0],b[0],t);ground.style.background=mixc(a[1],b[1],t);
    for(const i of items)if(i.board&&i.x-cam<W*(ph?.86:.8))i.el.classList.add('up');
    pl.textContent=`${PLACES[g.p].n}, ${(cam/max*15).toFixed(1)} of 15 km`;hint.classList.toggle('off',cam>W*.25)}
}
const go=(x,smoothly)=>scrollTo({top:x*S,behavior:smoothly&&!calm.matches?'smooth':'auto'});
const at=i=>i.board?i.c-W*(ph?.5:.62):Math.min(max,i.x-(ph?16:W*.4));
document.querySelectorAll('[data-to]').forEach(a=>a.onclick=e=>{e.preventDefault();const i=items.find(i=>i.id==a.dataset.to);go(i?at(i):0,true)});
track.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;const i=items.find(i=>i.el.contains(e.target));if(i)go(at(i),true)});
tap.onclick=()=>{aw=0;start('wave')};
addEventListener('resize',size);size();
window.__w={get max(){return max},get S(){return S},at:id=>at(items.find(i=>i.id==id)),act:k=>start(k)};
const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;frame(dt);requestAnimationFrame(loop)};requestAnimationFrame(loop);
})();
