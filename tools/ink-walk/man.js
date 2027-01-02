/* Dhanesh's drawing as a puppet. Units are the pixels of his drawing (1024 x 2289); it faces right.
   Head: traced from the drawing. Body, bag, hands and shoes: the same strokes, redrawn as lines. Legs and sleeves: live tubes, so cloth bends.
   Angles are in radians from straight down, forward is positive. */
const GROUND=2282,HIP=[485,1130],LEG=530,SOLE=112,BALL=165,HEEL=-18;
const SHN=[405,500],SHF=[546,490],UP=345,FORE=500,TAU=Math.PI*2,RAD=Math.PI/180;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const r1=v=>Math.round(v*10)/10,pt=p=>r1(p[0])+' '+r1(p[1]);
const spline=p=>{let s='M'+pt(p[0]);for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c;s+='C'+pt([b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6])+' '+pt([c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6])+' '+pt(c)}return s};
const dir=a=>[Math.sin(a),Math.cos(a)],add=(p,d,l)=>[p[0]+d[0]*l,p[1]+d[1]*l];

/* a cloth tube round a joint: a = first angle, b = second, returns points at (t, side) */
function tube(o,a,b,l1,l2,w){
  const k=add(o,dir(a),l1),turn=Math.abs(b-a),R=w(l1/(l1+l2))*.56,cut=Math.min(R*Math.tan(Math.min(turn,2.5)/2),l2*.8,l1*.6),arc=turn>.02?cut/Math.tan(turn/2)*turn:0;
  const A=l1-cut,T=A+arc+l2-cut,p1=add(o,dir(a),A);
  const at=s=>{ if(s<=A)return[add(o,dir(a),s),a]; if(s<A+arc){const n=12,f=(s-A)/arc;let p=p1;for(let i=0;i<n;i++)p=add(p,dir(a+(b-a)*f*(i+.5)/n),arc*f/n);return[p,a+(b-a)*f]} return[add(k,dir(b),cut+s-A-arc),b]};
  const P=(t,u)=>{const[p,g]=at(t*T),h=w(t)/2*u;return[p[0]+Math.cos(g)*h,p[1]-Math.sin(g)*h]};
  return{P,T,end:add(k,dir(b),l2),k,line:(u,t0,t1,n=11)=>{const q=[];for(let i=0;i<=n;i++){const t=lerp(t0,t1,i/n);q.push(P(t,typeof u=='function'?u(t):u))}return q}};
}
const table=(...v)=>t=>{const x=clamp(t,0,1)*(v.length-1),i=Math.min(x|0,v.length-2);return lerp(v[i],v[i+1],x-i)};
const wLeg=table(296,286,268,250,238,230,224,222),wNear=table(150,166,162,152,146),wFar=table(150,140,122,108,98);

const ik=(dx,dy,l1,l2,s)=>{const d=clamp(Math.hypot(dx,dy),Math.abs(l1-l2)+8,(l1+l2)*.999),a=Math.atan2(dx,dy),A=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),B=Math.acos(clamp((l2*l2+d*d-l1*l1)/(2*l2*d),-1,1));return[a+s*A,a-s*B]};

/* one foot through one cycle: p 0 is the heel landing. Returns thigh, shin, foot pitch. */
const ankle=f=>{const px=f<0?HEEL:BALL,c=Math.cos(f),s=Math.sin(f);return[px-px*c+SOLE*s,-(px*s+SOLE*c)+0]}; /* ankle from the flat ankle's x and the ground */
function step(p,G){ p-=Math.floor(p); let x,y,f;
  const st=G.stance,foot=q=>{const a=q/st;return a<.16?lerp(G.land,0,smooth(0,.16,a)):a<G.peel?0:lerp(0,G.off,Math.pow((a-G.peel)/(1-G.peel),1.5))};
  const on=q=>{const f=foot(q),k=ankle(f);return[G.front-G.D*q+k[0],k[1],f]};
  if(p<st)[x,y,f]=on(p);
  else{const u=(p-st)/(1-st),A=on(st-.0001),B=on(0),e=u*u*(3-2*u),v=-G.D*(1-st)*.55;
    x=A[0]*(1-e)+B[0]*e+v*(u*(1-u)*(1-u)-u*u*(1-u)); y=lerp(A[1],B[1],e)-G.lift*Math.sin(Math.PI*Math.pow(u,G.skew)); f=u<.25?lerp(G.off,G.off*1.12,u/.25):lerp(G.off*1.12,G.land,smooth(.25,.95,u))}
  const[a,b]=ik(x,G.hip+(G.bob||0)*Math.cos((p-.27)*2*TAU)+y,LEG,LEG,1);return[a,b,f]}
const WALK={D:1270,stance:.61,front:335,land:-17*RAD,off:48*RAD,peel:.5,lift:25,skew:.8,hip:1152,bob:12},
      RUN={D:2300,stance:.34,front:330,land:-6*RAD,off:62*RAD,peel:.35,lift:300,skew:.75,hip:1122};

/* a pose is a flat list of numbers, so any two can be mixed */
function gait(p,G,run){
  const n=step(p,G),f=step(p+.5,G),c=Math.cos(p*TAU),c2=Math.cos((p-.05)*TAU); // near leg forward: near arm back
  return run?{tn:n[0],sn:n[1],fn:n[2],tf:f[0],sf:f[1],ff:f[2],an:-.15-.75*c,en:1.72-.62*c,af:-.05+.7*c,ef:1.85+.6*c,lean:.2,head:-.1+.02*c2,air:60*Math.max(0,Math.sin((p*2-.68)*TAU)),bob:0}
  :{tn:n[0],sn:n[1],fn:n[2],tf:f[0],sf:f[1],ff:f[2],an:.06-.38*c,en:.24-.44*c2,af:.06+.38*c,ef:.27+.46*c2,lean:.03,head:.012*Math.cos(p*2*TAU),air:0,bob:0}}
const STAND={tn:.075,sn:-.03,fn:0,tf:-.05,sf:-.11,ff:0,an:-.1,en:.02,af:.08,ef:.26,lean:-.01,head:0,air:0,bob:0};
const mix=(a,b,t)=>{if(t<=0)return a;if(t>=1)return b;const o={};for(const k in a)o[k]=lerp(a[k],b[k],t);return o};
/* hand to a point of the drawing */
const reach=(sh,x,y)=>{const[a,b]=ik(x-sh[0],y-sh[1],UP,FORE,-1);return[a,b]};
const ACTS={
  watch:{t:2.6,prop:'',pose:()=>({af:.3,ef:2.42,head:.16})},
  drink:{t:3.2,prop:'bottle',pose:q=>{const[a,b]=reach(SHN,800,lerp(470,372,q));return{an:a,en:b,head:-.2*q}}},
  photo:{t:3,prop:'phone',pose:()=>{const[a,b]=reach(SHN,880,330),[c,d]=reach(SHF,915,400);return{an:a,en:b,af:c,ef:d,head:.03}}},
  wave:{t:2.4,prop:'',pose:(q,t)=>({af:1.95,ef:2.75+.28*Math.sin(t*9),head:-.05})}
};

const NS='http://www.w3.org/2000/svg';
function Man(svg){
  const el={},S=(k,cls,par,d,extra='')=>{const e=document.createElementNS(NS,'path');e.setAttribute('class',cls);if(d)e.setAttribute('d',d);if(extra)e.setAttribute('style',extra);par.append(e);if(k)el[k]=e;return e};
  const G=(k,par)=>{const g=document.createElementNS(NS,'g');par.append(g);el[k]=g;return g};
  const sh=document.createElementNS(NS,'ellipse');sh.setAttribute('class','shade');svg.append(sh);
  const all=G('all',svg);
  const shoe=(k,par)=>{const g=G(k,par); // heel, sole, toe, tongue, laces; drawn with the toe up as in the drawing, so turned 16 degrees first
    const i=document.createElementNS(NS,'g');i.setAttribute('transform','rotate(16) translate(-765 -2168)');g.append(i);
    S('','w',i,'M733 2198C738 2235 744 2262 765 2280C800 2276 920 2250 965 2222C1000 2200 1022 2182 1018 2170C1008 2150 935 2176 830 2152L790 2110L735 2130Z');
    S('','l',i,'M733 2198C738 2235 744 2262 758 2277Q763 2281 775 2279C830 2270 920 2250 962 2224C990 2206 1022 2180 1017 2168C1008 2150 935 2178 830 2152');
    S('','l m',i,'M760 2257C810 2240 860 2230 905 2221C935 2212 955 2196 975 2182');S('','l m',i,'M752 2202Q795 2202 815 2163');S('','l',i,'M856 2181l2 1');S('','l m',i,'M883 2189L899 2171')};
  const cuff=(k,par)=>{const g=G(k,par);S('','w l',g,'M-113 2C-60 -3 60 2 115 -4C117 25 124 62 126 98C118 106 96 104 60 105C10 108 -50 104 -104 108C-112 104 -108 92 -110 78Q-111 40 -113 2Z')};
  const leg=(k,par)=>{const g=G(k+'leg',par);shoe(k+'shoe',g);S(k+'fill','b',g);S(k+'b','l',g);S(k+'f','l',g);S(k+'c1','l t',g);S(k+'c2','l m',g);cuff(k+'cuff',g)};
  const body=G('body',all); // re-ordered below: far arm, legs, then body on top
  const far=G('far',all);
  const fh=G('fhand',far);
  S('','s',fh,'M600 960L690 925L755 1075L772 1110L815 1180Q832 1230 825 1266Q800 1278 765 1258Q742 1215 735 1195L712 1115Z');
  S('','l',fh,'M622 990L706 1108C722 1135 722 1185 753 1222');S('','l',fh,'M692 942L750 1072');S('','l',fh,'M772 1110C790 1140 812 1162 822 1195Q830 1230 825 1268');S('','l',fh,'M752 1160Q780 1178 783 1205');
  S('','l',fh,'M714 1106L738 1097','stroke-width:24');S('','w l m',fh,'M750 1069L767 1064L778 1103L760 1107Z');
  S('fs','w',far);S('fs1','l',far);S('fs2','l',far);const fc=G('facuff',far);S('','w l',fc,'M-54 0C-20 -4 20 4 54 -2Q62 30 60 64C30 70 -20 62 -56 66Q-60 30 -54 0Z');
  const legs=G('legs',all);leg('f',legs);leg('n',legs);
  const pel=G('pel',legs);S('butt','b',pel,'M362 950L603 942C622 1000 634 1080 634 1150A149 149 0 0 1 336 1150C338 1080 346 1000 362 950Z');
  S('','l',pel,'M438 955L434 972M449 953L443 976');S('','l m',pel,'M359 1035L395 1037');S('','l',pel,'M547 955C548 1010 545 1045 490 1087');S('','l',pel,'M599 978L621 1100');S('','l',pel,'M589 1082Q612 1104 631 1135');S('seat','l',pel);
  all.append(body);
  const bag=G('bag',body);
  S('','y',bag,'M330 455L292 540C250 548 190 575 170 612L152 660L105 760Q92 805 120 826L128 860C120 950 132 1010 160 1035Q195 1052 236 1052L370 1040L385 560Z');
  S('','y',bag,'M222 558C205 520 205 470 260 468C285 470 300 500 302 512L282 528C272 500 262 490 250 490Q240 500 242 548Z');
  S('','l',bag,'M222 558C208 530 206 472 256 469C285 468 298 500 303 514');S('','l',bag,'M241 548C236 505 245 488 254 491C268 496 276 512 281 527');
  S('','l',bag,'M292 541C230 548 186 575 172 606C150 650 110 740 102 775C94 805 104 815 119 827');S('','l',bag,'M167 643C148 745 122 850 125 915C126 1000 140 1035 175 1043Q205 1050 236 1051');
  const tor=G('tor',body);
  S('','w',tor,'M448 326L415 380L345 462L318 540C320 700 335 850 385 952C450 950 520 946 600 944C625 930 628 890 618 850L603 800L605 640L592 495L600 478L606 430L580 392L560 385L470 326Z');
  S('','w',tor,'M575 410L605 424L610 490L628 620L617 810L600 800Z');
  S('','l',tor,'M322 560C322 690 338 850 372 935');
  S('','y',tor,'M347 455L412 394Q500 388 522 455C555 560 535 640 498 720C478 765 455 795 428 820L420 800L470 700L505 560L478 450L440 424Z');
  S('','w',tor,'M350 462Q400 424 442 424C505 430 512 540 507 600C500 700 470 760 430 815L360 820L330 560Z');
  S('','l',tor,'M415 379L347 460C390 436 430 418 452 424C505 440 514 530 510 590C504 690 470 765 428 817');S('','l',tor,'M340 474L292 536');
  S('','l',tor,'M448 328Q428 345 425 361');S('','l',tor,'M442 373L500 406Q522 424 545 456Q538 430 557 416');S('','l',tor,'M463 332L572 408');
  S('','l',tor,'M580 392L617 423Q602 440 601 474');S('','l',tor,'M575 412C576 450 592 470 593 500C596 560 606 610 604 680L602 795C612 830 628 860 624 905Q612 935 598 944Q570 950 503 940');S('','l',tor,'M614 492C616 550 630 590 627 640C624 700 615 760 618 810');
  S('','l',tor,'M397 948C460 958 505 940 523 897');
  const head=G('head',body);
  ['skin','hair','ink'].forEach(k=>S('',k=='ink'?'i':k=='skin'?'s':'h',head,HEAD[k],'fill-rule:evenodd'));
  const wi=G('wisps',head);S('','l t',wi,'M355 81Q398 38 448 80');S('','l t',wi,'M365 102Q400 86 450 92');S('','l t',wi,'M357 139Q368 102 452 112');S('','l t',wi,'M378 134Q398 116 432 126');
  const wl=G('wisps2',head);S('','l t',wl,'M400 268Q420 252 446 248');S('','l t',wl,'M407 286L452 266');S('','l t',wl,'M420 301Q444 300 452 280');
  const eye=document.createElementNS(NS,'ellipse');for(const[k,v]of Object.entries({cx:632,cy:199,rx:5,ry:6}))eye.setAttribute(k,v);eye.setAttribute('class','i');head.append(eye);
  const near=G('near',body),nh=G('nhand',near);
  const pr=G('prop',nh);
  const bo=G('bottle',pr);bo.setAttribute('transform','translate(262 1330) rotate(104)');S('','y l',bo,'M-38 -70L-38 120Q-38 138 -20 138L20 138Q38 138 38 120L38 -70Q34 -100 18 -108L-18 -108Q-34 -100 -38 -70Z');S('','w l',bo,'M-20 -146L20 -146L20 -108L-20 -108Z');S('','l m',bo,'M-36 10L36 10');
  const ph=G('phone',pr);ph.setAttribute('transform','translate(262 1400) rotate(56)');S('','w l',ph,'M-95 -14Q-95 -24 -85 -24L85 -24Q95 -24 95 -14L95 14Q95 24 85 24L-85 24Q-95 24 -95 14Z','fill:#17151a');S('','l m',ph,'M-70 32L-50 32');
  S('','s',nh,'M254 930L350 930L345 1008C330 1070 312 1130 310 1190Q316 1260 308 1300Q290 1355 257 1383Q215 1368 194 1330Q196 1305 217 1285Q235 1225 256 1190Z');
  S('','l',nh,'M254 983C250 1060 262 1140 255 1195C245 1225 232 1238 222 1272C212 1300 190 1310 195 1332C202 1355 235 1374 257 1381C275 1365 296 1340 304 1312C318 1270 308 1230 311 1185C312 1130 332 1075 345 1008');
  S('ns','w',near);S('ns1','l',near);S('ns2','l',near);S('ns3','l',near);
  S('','l',near,'M428 457Q446 460 455 474');S('','l',near,'M347 505L371 486');
  const nc=G('nacuff',near);S('','w l',nc,'M-78 -2C-40 -6 -10 10 30 0Q52 -8 74 -2Q82 20 76 62Q70 74 40 72C0 76 -30 62 -70 70Q-82 66 -80 46Q-84 20 -78 -2Z');
  const set=(k,v)=>el[k].setAttribute('transform',v),D=(k,v)=>el[k].setAttribute('d',v),deg=a=>r1(-a/RAD);
  const limb=(k,t,s,f,hy,p,other)=>{const o=[HIP[0],hy],T=tube(o,t,s,LEG,LEG-100,wLeg),sf=smooth(-.12,.25,t-other),back=k=='n'?lerp(.07,.24,sf):.07,front=k=='n'?lerp(.24,.06,sf):.05;
    const B=T.line(-1,0,1),F=T.line(1,0,1);D(k+'fill',spline(B)+'L'+spline(F.reverse()).slice(1)+'Z');
    D(k+'b',spline(T.line(-1,back,1)));D(k+'f',spline(T.line(1,front,1)));
    D(k+'c1',k=='n'?spline(T.line(t=>lerp(.25,-.15,t*2),.1,.46,5)):spline(T.line(.1,.55,.85,4)));D(k+'c2',k=='n'?spline(T.line(t=>lerp(-.35,.15,(t-.6)*3),.62,.9,4)):spline(T.line(t=>lerp(-.1,.15,(t-.5)*12),.47,.505,1)));
    set(k+'cuff',`translate(${pt(T.end)}) rotate(${deg(s)})`);const A=add(T.end,dir(s),100);set(k+'shoe',`translate(${pt(A)}) rotate(${r1(f/RAD)})`);return A};
  const arm=(k,o,a,e,w,o0,a0,cl,cw)=>{const T=tube(o,a,e,UP,cl,w),K=T.k,top=k=='n'?.18:.05;
    D(k+'s',spline(T.line(-1,.02,1))+'L'+spline(T.line(1,.02,1).reverse()).slice(1)+'Z');D(k+'s1',spline(T.line(-1,top,1)));D(k+'s2',spline(T.line(1,k=='n'?.34:.05,1)));if(k=='n')D('ns3',spline(T.line(t=>lerp(.72,.9,(t-.6)*4),.58,.8,3)));
    set(k+'acuff',`translate(${pt(T.end)}) rotate(${deg(e)})`);set(k+'hand',`translate(${pt(K)}) rotate(${r1(-(e-a0)/RAD)}) translate(${-o0[0]} ${-o0[1]})`)};
  this.draw=(q,x={})=>{ // q pose; x: wind, blink, breath, prop
    /* the lower foot always stands on the ground */
    const low=(t,s,f)=>{const a=add(add([0,0],dir(t),LEG),dir(s),LEG),c=Math.cos(f),n=Math.sin(f);return a[1]+Math.max(HEEL*n+SOLE*c,BALL*n+SOLE*c)};
    const hy=GROUND-Math.max(low(q.tn,q.sn,q.fn),low(q.tf,q.sf,q.ff))-q.air,dy=hy-HIP[1];
    limb('f',q.tf,q.sf,q.ff,hy,0,q.tn);limb('n',q.tn,q.sn,q.fn,hy,0,q.tf);
    set('pel',`translate(0 ${r1(dy)})`);const mb=Math.min(q.tn,q.tf);D('seat',mb>.1?`M337 1140A149 149 0 0 0 ${pt([HIP[0]-149*Math.cos(mb),1130+149*Math.sin(mb)+14])}`:'M337 1135L340 1160');
    const up=`translate(0 ${r1(dy)}) rotate(${r1(q.lean/RAD)} 485 1100)`;set('body',up);set('far',up);
    const br=(x.breath||0)*5;
    arm('f',[SHF[0],SHF[1]-br],q.af,q.ef,wFar,[600,830],33*RAD,125);arm('n',[SHN[0],SHN[1]-br],q.an,q.en,wNear,[327,836],-7*RAD,125);
    set('head',`translate(0 ${r1(-br)}) rotate(${r1(q.head/RAD)} 505 370)`);set('tor',`translate(0 ${r1(-br*.5)})`);
    const w=x.wind||0;set('wisps',`rotate(${r1(w*16)} 440 95)`);set('wisps2',`rotate(${r1(w*14)} 450 265)`);set('bag',`rotate(${r1((x.bag||0))} 300 480)`);
    eye.setAttribute('ry',x.blink?1.2:6);el.bottle.style.display=x.prop=='bottle'?'':'none';el.phone.style.display=x.prop=='phone'?'':'none';
    const wd=300+60*Math.abs(q.tn-q.tf)-q.air;for(const[k,v]of Object.entries({cx:485,cy:GROUND+6,rx:r1(wd),ry:24}))sh.setAttribute(k,v)};
}
