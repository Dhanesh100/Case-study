/* The places, drawn with the same pen: a wobbling line with gaps, flat colour that misses the line a little,
   and one or two rough washes behind each place. Everything is in scene units, 810 high. */
var GY=742, PAPER='#fffdf8';
function rnd(s){ return function(){ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }
var _q=rnd(7); function rr_(a,b){ return a+(b-a)*_q(); }
function resample(p,step){ var o=[p[0]]; for(var i=1;i<p.length;i++){ var a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.max(1,Math.round(l/step)); for(var j=1;j<=k;j++) o.push(mixp(a,b,j/k)); } return o; }
function person(o){ o.halo=true; return man(o); }
function wob(p,a){ var s1=_q()*9,s2=_q()*9; return p.map(function(q,i){ return [q[0]+a*(Math.sin(i*.9+s1)+.6*Math.sin(i*2.100+s2)),q[1]+a*(Math.sin(i*1.100+s2)+.6*Math.sin(i*1.900+s1))]; }); }
/* ink. o.c curved, o.w width, o.g how far between gaps, o.k keep whole */
function L(p,o){ o=o||{}; var q=o.c?dense(p,6):resample(p,o.st||22); q=wob(q,o.wob==null?.95:o.wob); var T=0,i; for(i=1;i<q.length;i++) T+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]); var g=[],u=0,G=o.g||210; if(!o.k&&T>46){ u=rr_(.25,1)*G; while(u<T-18){ var e=rr_(7,13); g.push([u/T,(u+e)/T]); if(_q()<.25){ u+=e+rr_(5,9); g.push([u/T,(u+e*.8)/T]); } u+=e+rr_(.55,1.350)*G; } } return '<path class="i" pathLength="1" d="'+pen(q,g,1)+'"'+(o.w?' stroke-width="'+o.w+'"':'')+(o.s?' style="stroke:'+o.s+'"':'')+'/>'; }
function box(x,y,w,h){ return [[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]]; }
function C(p,c,o){ o=o||{}; var f=o.off==null?2.500:o.off; return '<path d="'+(o.c?curve(p,true):'M'+p.map(function(q){ return n(q[0])+' '+n(q[1]); }).join('L')+'Z')+'" fill="'+c+'"'+(f?' transform="translate('+f+' '+n(f*.8)+')"':'')+(o.o?' opacity="'+o.o+'"':'')+'/>'; }
function P0(p,o){ return C(p,PAPER,{off:0,c:o&&o.c}); }
function ell(x,y,a,b,k){ var o=[]; k=k||14; for(var i=0;i<k;i++){ var t=i/k*Math.PI*2; o.push([x+a*Math.cos(t),y+b*Math.sin(t)]); } return o; }
function ring(x,y,a,b,o){ var p=ell(x,y,a,b); p.push(p[0],p[1]); o=o||{}; o.c=1; return L(p,o); }
/* a wash laid down with a wide dry brush */
function wash(x,y,w,h,c,seed,o){ var r=rnd(seed*331+5),p=[],k=90,i,d=''; o=o||{}; for(i=0;i<k;i++){ var t=i/k*Math.PI*2,sx=Math.cos(t),sy=Math.sin(t),pw=.52,ex=Math.sign(sx)*Math.pow(Math.abs(sx),pw),ey=Math.sign(sy)*Math.pow(Math.abs(sy),pw),m=1+.07*Math.sin(t*3+seed)+.05*Math.sin(t*5+seed*2)+(r()-.5)*.035; p.push([x+w/2*ex*m,y+h/2*ey*m]); } d=C(p,c,{c:1,off:0});
 /* broad strokes of the same colour, so the brush shows */
 for(i=0;i<(o.tone==null?13:o.tone);i++){ var tx=x+(r()-.62)*w*.78,ty=y+(r()-.5)*h*.8,tl=w*(.1+r()*.2),dk=r()<.5,nb=5+Math.floor(r()*6),s=''; for(var b=0;b<nb;b++){ var bl=tl*(.55+r()*.6),bx=tx+r()*tl*.3; s+='M'+n(bx)+' '+n(ty+b*4.6+(r()-.5)*2)+'q'+n(bl/2)+' '+n((r()-.5)*7)+' '+n(bl)+' '+n((r()-.5)*6); } d+='<path d="'+s+'" stroke="'+(dk?c:'#fff')+'" style="'+(dk?'mix-blend-mode:multiply':'')+'" stroke-width="'+n(3.4+r()*2)+'" stroke-linecap="round" fill="none" opacity="'+(dk?.5:.42)+'"/>'; }
 for(i=0;i<(o.n||46);i++){ var q=p[Math.floor(r()*k)],l=20+r()*70,hh=2+r()*6,dx=(r()-.5)*26; d+='<path d="M'+n(q[0]-l/2+dx)+' '+n(q[1]+(r()-.5)*14)+'q'+n(l/2)+' '+n((r()-.5)*7)+' '+n(l)+' '+n((r()-.5)*5)+'" stroke="'+c+'" stroke-width="'+n(hh)+'" stroke-linecap="round" fill="none"/>'; }
 for(i=0;i<(o.hole==null?10:o.hole);i++){ var X=x+(r()-.5)*w*.8,Y=y+(r()-.5)*h*.9,l2=30+r()*90; d+='<path d="M'+n(X)+' '+n(Y)+'q'+n(l2/2)+' '+n((r()-.5)*6)+' '+n(l2)+' '+n((r()-.5)*4)+'" stroke="'+PAPER+'" stroke-width="'+n(1+r()*2.500)+'" stroke-linecap="round" fill="none" opacity=".75"/>'; } return d; }

var SC=[],now; /* places → layers → things */
function place(name,x,w){ now={name:name,x:x,w:w,far:[],mid:[],near:[],front:[]}; SC.push(now); }
function put(layer,x,col,ink,o){ o=o||{}; now[layer].push('<g class="o'+(o.cls?' '+o.cls:'')+'" data-x="'+(now.x+x)+'"'+(o.id?' id="'+o.id+'"':'')+' style="--d:'+(o.d||1).toFixed(2)+'s">'+(col?'<g class="cg">'+col+'</g>':'')+(ink||'')+'</g>'); }
function bg(x,html){ now.far.unshift('<g class="o b" data-x="'+(now.x+x)+'" style="--d:1.1s">'+html+'</g>'); }
function sun(x,y,r,c,rays,layer){ var s=''; if(rays) for(var i=0;i<14;i++){ var a=i/14*Math.PI*2+.1,b=r+13,e=b+rr_(8,16); s+='M'+n(x+b*Math.cos(a))+' '+n(y+b*Math.sin(a))+'L'+n(x+e*Math.cos(a))+' '+n(y+e*Math.sin(a)); } put(layer||'far',x,C(ell(x,y,r,r),c,{c:1,off:3}),ring(x,y,r,r,{w:3.200,g:130})+(s?'<path class="i" pathLength="1" d="'+s+'" stroke-width="3.2"/>':''),{d:.8}); }
function cloud(x,y,w,c,layer){ var h=w*.34,p=[[x-w*.5,y],[x-w*.54,y-h*.34],[x-w*.36,y-h*.62],[x-w*.2,y-h*.56],[x-w*.06,y-h],[x+w*.18,y-h*.92],[x+w*.27,y-h*.52],[x+w*.45,y-h*.5],[x+w*.53,y-h*.16],[x+w*.44,y]]; put(layer||'far',x-w*.4,P0(p,{c:1})+(c?C(p.slice(4).concat([[x-w*.02,y],[x-w*.1,y-h*.5]]),c,{c:1}):''),L(p,{c:1,w:3,g:90})+L([p[0],[x-w*.1,y+1],[x+w*.2,y-1],p[9]],{w:3,g:120}),{d:1.2}); }
function birds(x,y,k){ var s=''; for(var i=0;i<k;i++){ var a=x+i*34+rr_(-8,8),b=y+(i%2?16:0)+rr_(-7,7); s+='M'+n(a-11)+' '+n(b-5)+'Q'+n(a-5)+' '+n(b-9)+' '+n(a)+' '+n(b)+'Q'+n(a+5)+' '+n(b-9)+' '+n(a+11)+' '+n(b-4); } put('far',x,'','<path class="i" pathLength="1" d="'+s+'" stroke-width="2.800"/>'); }
function dashes(x0,x1,y0,y1,k,o){ o=o||{}; var s=''; for(var i=0;i<k;i++){ var x=rr_(x0,x1),y=rr_(y0,y1),l=rr_(o.a||12,o.b||34); s+='M'+n(x)+' '+n(y)+'q'+n(l/2)+' '+n(rr_(-2,2))+' '+n(l)+' '+n(rr_(-1,1)); } return '<path class="i" pathLength="1" d="'+s+'" stroke-width="'+(o.w||2.200)+'"'+(o.s?' style="stroke:'+o.s+'"':'')+'/>'; }
function stone(x,km,dy){ var y=GY+4+(dy||0),p=[[x-25,y],[x-26,y-44],[x-18,y-62],[x,y-69],[x+18,y-62],[x+26,y-44],[x+25,y]]; put('near',x-20,P0(p,{c:0})+C([[x-26,y-42],[x-18,y-62],[x,y-69],[x+18,y-62],[x+26,y-42]],'#ffc52e',{c:0,off:1.500}),L(p,{w:3.400,g:150,c:0})+L([[x-25,y-40],[x+25,y-41]],{w:2.600})+'<text x="'+x+'" y="'+(y-13)+'" class="km">'+km+'</text>'); }

/* ── 1 · Ghatkopar, early morning ── */
place('Ghatkopar, Bombay',0,1440);
bg(560,wash(1010,420,900,470,'#ffdcc6',3)); bg(700,wash(1180,566,620,170,'#f7c6b4',8,{hole:5}));
sun(1096,262,45,'#ff8f3f',1); birds(770,210,4);
(function(){ /* skyline: mostly line, a few walls coloured */
 var b=[[664,470,74,1],[738,420,62,0],[800,500,96,0],[900,390,70,2],[970,446,88,0],[1062,360,58,0],[1120,430,104,1],[1226,384,72,0],[1298,470,92,2],[1392,410,60,0]],col=['',"#f3b79c",'#c9b6dd'];
 b.forEach(function(q,i){ var x=q[0],y=q[1],w=q[2],ink=L([[x,622],[x,y],[x+w,y],[x+w,622]],{w:2.800,g:190}),s=''; for(var r=0;r<Math.min(6,(600-y)/30);r++) for(var c=0;c<Math.floor(w/24);c++) if(_q()<.62) s+='M'+n(x+13+c*23)+' '+n(y+20+r*29)+'v'+n(rr_(8,12)); if(i%3===0) s+='M'+(x+8)+' '+(y-1)+'v-14h22v14'; if(i%3===1) s+='M'+(x+w-14)+' '+(y-1)+'v-34M'+(x+w-22)+' '+(y-22)+'h16'; put('far',x,P0(box(x,y,w,622-y))+(q[3]?C(box(x,y,w,622-y),col[q[3]],{o:.75}):''),ink+'<path class="i" pathLength="1" d="'+s+'" stroke-width="2.400"/>',{d:.9+i%3*.2}); }); })();
(function(){ /* wires, then the local */
 var s=''; [620,900,1180,1420].forEach(function(x){ put('mid',x,'',L([[x,706],[x+1,452]],{w:3.400,g:160})+L([[x-4,470],[x+56,474]],{w:2.800})+L([[x+2,490],[x+50,475]],{w:2.400})); });
 put('mid',600,'',L([[560,482],[700,490],[900,478],[1040,491],[1180,479],[1310,491],[1470,478]],{c:1,w:2.400,g:260})+L([[560,520],[1470,521]],{w:2.200,g:300}),{d:1.6});
 var x=560,y=556,w=820,h=142,ink='',col=P0(box(x,y,w,h)); col+=C(box(x,y+62,w,24),'#7a55c7')+C(box(x,y+94,w,9),'#ffc52e')+C([[x,y+108],[x+w,y+108],[x+w,y+h],[x,y+h]],'#e9e2f4');
 [0,1].forEach(function(k){ var X=x+k*410; col+=C([[X+14,y-10],[X+396,y-10],[X+406,y],[X+4,y]],'#d9d2e4'); ink+=L([[X+4,y+h],[X+4,y+4],[X+16,y-10],[X+394,y-10],[X+406,y+4],[X+406,y+h]],{w:3.400,g:240}); [60,196,332].forEach(function(d,j){ if(j<3) col+=C(box(X+d,y+18,44,h-20),'#2c2440',{off:1.500}); ink+=L(box(X+d,y+18,44,h-20),{w:3,g:170})+L([[X+d+22,y+20],[X+d+22,y+h-4]],{w:2.400,g:60,s:'#fffdf8'}); }); [[112,72],[250,70],[14,36],[384,14]].forEach(function(d){ col+=C(box(X+d[0],y+20,d[1],34),'#cfe6f2',{off:1.500}); ink+=L(box(X+d[0],y+20,d[1],34),{w:2.600,g:140}); var s=''; for(var z=d[0]+12;z<d[0]+d[1]-4;z+=12) s+='M'+n(X+z)+' '+(y+24)+'v26'; ink+='<path class="i" pathLength="1" d="'+s+'" stroke-width="1.800"/>'; }); [70,120,300,350].forEach(function(d){ ink+=ring(X+d,y+h+6,10,9,{w:3,k:1}); }); });
 ink+=L([[x+4,y+h],[x+w,y+h]],{w:3.200,g:170}); put('mid',560,col,ink,{d:1.3,cls:'roll'}); })();
(function(){ /* platform and name board */
 put('near',0,C([[-60,GY+20],[1500,GY+20],[1500,GY+31],[-60,GY+31]],'#ffc52e',{o:.95}),L([[-60,GY],[1500,GY+1]],{w:3.800,g:260})+dashes(0,1440,GY+42,GY+62,26)+L([[-60,GY+19],[1500,GY+20]],{w:2.200,g:110})); 
 var x=846,y=574; put('near',x,P0(box(x,y,196,84))+C(box(x,y,196,84),'#ffc52e'),L(box(x,y,196,84),{w:3.800,g:230})+L([[x+26,y+84],[x+26,GY]],{w:3.800})+L([[x+170,y+84],[x+170,GY]],{w:3.800})+'<text x="'+(x+98)+'" y="'+(y+39)+'" class="bd" font-size="31">घाटकोपर</text><text x="'+(x+98)+'" y="'+(y+68)+'" class="bd" font-size="25">Ghatkopar</text>',{d:.8}); })();

(function(){ var p=reach([25,8]),q=reach([11,10]); put('near',690,'',person({fit:'clerk',pose:pose({a:p[0],b:p[1],head:12,lean:2}),x:706,y:GY-3,h:236,pack:false,face:-1,prop:phone}),{d:.7}); put('near',1100,'',person({fit:'student',pose:pose({a:q[0],b:q[1],head:-6,nx:9,fx:-7}),x:1108,y:GY-3,h:224,face:-1,pack:false}),{d:.7}); })();

/* ── 2 · The tea hills ── */
place('The tea hills',1440,2320);
bg(60,wash(560,330,1180,440,'#d6ecf4',11)); bg(1180,wash(1660,330,1150,430,'#dcefd2',13));
(function(){ put('far',0,C([[700,505],[860,392],[960,440],[1120,330],[1270,450],[1400,500],[1400,640],[700,640]],'#a9c9d8',{o:.8,off:0}),L([[-40,500],[120,410],[250,452],[420,350],[600,470],[700,505],[860,392],[960,440],[1120,330],[1270,450],[1400,500],[1580,380],[1730,455],[1900,360],[2080,470],[2360,400]],{w:3,g:230,c:0}),{d:1.8}); put('far',0,wash(1150,668,2400,240,'#cfe59a',17,{n:80,hole:26}),'',{cls:'b'}); })();
cloud(1206,262,140,'#bcdcea'); sun(1132,172,40,'#ffc52e',1);
function tea(cx,base,w,h,rows,col,x0){ function top(u){ return base-h*Math.pow(Math.sin(Math.PI*u),.8); } var p=[],i,ink='',fill=''; for(i=0;i<=16;i++){ p.push([cx-w/2+w*i/16,top(i/16)]); } fill=P0(p.concat([[cx+w/2,base+10],[cx-w/2,base+10]]))+C(p.concat([[cx+w/2,base+10],[cx-w/2,base+10]]),col[0]); ink=L(p,{c:1,w:3.200,g:200});
 for(var r=1;r<rows;r++){ var f=r/rows,a=.03+f*.01,q=[],s=''; for(i=0;i<=20;i++){ var u=a+(1-2*a)*i/20; q.push([cx-w/2+w*u,top(u)+(base-top(u))*f]); } if(r%2) fill+=C(q.concat(q.slice().reverse().map(function(z){ return [z[0],z[1]+h/rows*.62]; })),col[1],{off:2}); for(i=0;i<20;i++){ if(_q()<.16) continue; var A=q[i],B=q[i+1],st=(B[0]-A[0])/3; for(var j=0;j<3;j++){ var t0=j/3,t1=(j+1)/3; s+=(j?'':'M'+n(A[0])+' '+n(A[1]))+'Q'+n(lerp(A[0],B[0],(t0+t1)/2))+' '+n(lerp(A[1],B[1],(t0+t1)/2)-st*.72)+' '+n(lerp(A[0],B[0],t1))+' '+n(lerp(A[1],B[1],t1)); } } ink+='<path class="i" pathLength="1" d="'+s+'" stroke-width="2.400"/>'; } put('mid',x0==null?cx-w/2:x0,fill,ink,{d:1.5}); }
tea(1130,760,1000,270,7,['#e6f3c6','#9ccb6c']); tea(330,770,900,210,6,['#b7dc86','#7fb95a']); tea(1900,770,1060,250,7,['#b7dc86','#7fb95a']); tea(2390,770,520,150,5,['#e6f3c6','#9ccb6c'],2050);
function oak(x,y,h,c,layer){ var t=y-h,f=[[x-4,t-8],[x-30,t+18],[x-24,t+50],[x-42,t+78],[x-26,t+118],[x-6,t+130],[x+22,t+122],[x+38,t+86],[x+24,t+54],[x+30,t+20]]; var s=''; for(var i=0;i<9;i++){ var a=x+rr_(-22,20),b=t+rr_(14,108); s+='M'+n(a-7)+' '+n(b)+'q4-8 8-2q3-7 8-1'; } put(layer||'mid',x-20,P0(f,{c:1})+C(f,c,{c:1,off:3}),L([[x-1,y],[x+1,t+130]],{w:3.600,g:120})+L([[x+6,y],[x+5,t+128]],{w:2.600,g:70})+L(f.concat([f[0]]),{c:1,w:3.200,g:80})+L([[x+2,t+170],[x+20,t+140]],{w:2.800})+'<path class="i" pathLength="1" d="'+s+'" stroke-width="2.400"/>',{d:1.1}); }
oak(1026,690,360,'#8fc46c'); oak(1250,716,330,'#5fa462'); oak(26,712,360,'#8fc46c'); oak(2292,716,390,'#5fa462');
(function(){ /* a small house on the slope, and a picker with her basket */
 var x=1136,y=548; put('mid',x,P0(box(x-34,y-34,70,40))+C([[x-46,y-32],[x-26,y-60],[x+28,y-60],[x+48,y-32]],'#e5604a'),L([[x-34,y-32],[x-34,y+8],[x+36,y+8],[x+36,y-32]],{w:3})+L([[x-46,y-32],[x-26,y-60],[x+28,y-60],[x+48,y-32],[x-46,y-32]],{w:3,g:110})+L(box(x-6,y-20,14,27),{w:2.600,k:1})+L([[x-24,y-18],[x-24,y-8]],{w:2.600})+L([[x+22,y-18],[x+22,y-8]],{w:2.600}));
 var q=reach([26,10]),q2=reach([24,16]); put('mid',1180,'',person({fit:'picker',pose:pose({a:q[0],b:q[1],c:q2[0],d:q2[1],lean:12,head:10,nx:12,fx:-8}),x:1196,y:716,h:150,pack:false,face:-1,back:function(c){ var b=[c.T([-9,-52]),c.T([-30,-50]),c.T([-27,-16]),c.T([-11,-16])]; c.part(poly(b),'#d9a55c',c.pen(b.concat([b[0]]),[[.3,.34]]),c.pen([c.T([-29,-40]),c.T([-10,-41])])+c.pen([c.T([-28,-29]),c.T([-11,-29])])); c.part(curve([c.T([-9,-52]),c.T([-14,-60]),c.T([-21,-56]),c.T([-27,-60]),c.T([-31,-50])],true),'#7fb95a',c.pen([c.T([-9,-52]),c.T([-14,-60]),c.T([-21,-56]),c.T([-27,-60]),c.T([-31,-50])])); }}),{d:.8}); })();
put('near',0,C([[-40,GY+3],[2360,GY+3],[2360,812],[-40,812]],'#efb890',{off:0}),L([[-20,GY],[500,GY+3],[1100,GY-1],[1700,GY+2],[2340,GY]],{w:3.800,g:240})+dashes(0,2320,GY+14,GY+60,54)); stone(674,'3 km');
(function(){ [90,980,1260,2200].forEach(function(x,i){ var s=''; for(var j=0;j<7;j++) s+='M'+n(x+j*9)+' '+(GY+2)+'q'+n(rr_(-6,2))+' -'+n(rr_(10,16))+' '+n(rr_(-5,7))+' -'+n(rr_(17,30)); put('near',x,'','<path class="i" pathLength="1" d="'+s+'" stroke-width="2.800"/>',{d:.5}); }); })();

function legs(x,w,top){ var b=GY+1; [x+54,x+w-54].forEach(function(X){ put('near',X-30,P0(box(X-6,top,12,b-top)),L([[X-6,top],[X-6,b]],{w:3.400,g:120})+L([[X+6,top],[X+6,b]],{w:3.400,g:150})+L([[X-20,b],[X+22,b]],{w:3.400}),{d:.6}); }); }
legs(60,930,506); legs(1300,970,506);

/* ── 3 · Pamban Bridge, in the rain ── */
place('Pamban Bridge, Rameshwaram',3760,1320);
bg(60,wash(680,330,1260,500,'#c3d3df',23,{hole:20})); bg(40,wash(670,648,1400,190,'#8fc1cc',29,{n:70,hole:30}));
cloud(150,190,230,'#9fb3c4'); cloud(860,160,280,'#9fb3c4'); cloud(1190,236,190,'#9fb3c4');
(function(){ var s='',y=520,i,ink,col=''; /* piers, deck, the span that lifts */
 for(i=0;i<20;i++){ var x=20+i*68; if(x>560&&x<800) continue; s+='M'+x+' '+(y+12)+'v'+n(rr_(86,94))+'M'+(x+15)+' '+(y+12)+'v'+n(rr_(86,94))+'M'+(x-5)+' '+(y+13)+'h25'; }
 put('mid',0,P0([[-40,y],[1360,y],[1360,y+12],[-40,y+12]])+C([[-40,y],[1360,y],[1360,y+12],[-40,y+12]],'#e9a66c'),L([[-40,y],[560,y+1]],{w:3.400,g:190})+L([[800,y],[1360,y+1]],{w:3.400,g:190})+L([[-40,y+12],[1360,y+13]],{w:3,g:170})+'<path class="i" pathLength="1" d="'+s+'" stroke-width="3"/>',{d:1.6});
 var t='',a=560,b=800,h=y-104; for(i=0;i<6;i++){ var X=a+i*40; t+='M'+X+' '+y+'L'+(X+20)+' '+(h+(i===0||i===5?34:6))+'L'+(X+40)+' '+y; } col=P0([[a,y],[a+24,h+26],[a+62,h],[b-62,h],[b-24,h+26],[b,y]])+C([[a+4,y],[a+24,h+26],[a+62,h],[a+120,h],[a+120,y]],'#a8bccb');
 put('mid',560,col,L([[a,y],[a+24,h+26],[a+62,h],[b-62,h],[b-24,h+26],[b,y]],{w:3.800,g:180})+'<path class="i" pathLength="1" d="'+t+'" stroke-width="2.800"/>'+L([[a-14,y+98],[a-14,y-26],[a+4,y-26]],{w:3.600})+L([[b+14,y+98],[b+14,y-26],[b-4,y-26]],{w:3.600}),{d:1.4}); })();
function boat(x,y,c,c2,k){ var h=[[x-58*k,y-18*k],[x-40*k,y+12*k],[x+34*k,y+12*k],[x+64*k,y-26*k],[x+20*k,y-14*k],[x-30*k,y-13*k]]; put('mid',x-30,P0(h)+C(h,c)+C([[x-52*k,y-8*k],[x-46*k,y+2*k],[x+44*k,y+1*k],[x+54*k,y-12*k]],c2,{off:1}),L(h.concat([h[0]]),{w:3.200,g:130})+L([[x-6*k,y-14*k],[x-4*k,y-66*k]],{w:3.200})+L([[x-4*k,y-64*k],[x+40*k,y-20*k]],{w:2.200})+L([[x-4*k,y-62*k],[x+16*k,y-58*k],[x-4*k,y-50*k]],{w:2.600})+L([[x-70*k,y+18*k],[x-20*k,y+19*k]],{w:2.400})+L([[x+6*k,y+20*k],[x+66*k,y+18*k]],{w:2.400}),{cls:'bob'}); }
put('mid',0,'',L([[-40,612],[1360,611]],{w:2.800,g:150})+dashes(0,1320,624,724,34,{w:2.400})+dashes(0,1320,626,724,40,{w:3.400,s:PAPER,a:16,b:46}),{d:1.4}); boat(330,668,'#e5604a','#fff3cf',1.05); boat(1090,654,'#2f6fb8','#ffc52e',.85);
put('near',0,C([[-40,GY+2],[1360,GY+2],[1360,812],[-40,812]],'#b9c6cf',{off:0}),L([[-40,GY],[1360,GY]],{w:3.800,g:230})+[0,1,2,3,4,5,6,7,8].map(function(i){ return ring(90+i*150,GY+36+(i%3)*8,20+i%3*7,4.500,{w:2.200,g:50}); }).join('')+dashes(0,1320,GY+14,GY+58,22)); stone(218,'6 km');

/* ── 4 · Jaipur, midday ── */
place('Jaipur',5080,1320);
bg(60,wash(640,360,1260,520,'#ffe3b8',31)); bg(700,wash(1030,640,720,190,'#ffc9ad',37,{hole:6}));
sun(782,176,54,'#ffc52e',1);
(function(){ /* the old city wall */
 var ink=L([[-40,604],[824,604]],{w:3.200,g:200}),col=P0(box(-40,604,862,140))+C(box(-40,604,862,140),'#f6a283'),s=''; for(var x=-34;x<810;x+=34) s+='M'+x+' 603v-13q8-11 16 0v13'; ink+='<path class="i" pathLength="1" d="'+s+'" stroke-width="2.800"/>'+L([[-40,622],[822,623]],{w:2.400,g:120}); for(x=20;x<760;x+=92){ var a=[[x,744],[x,672],[x+8,655],[x+28,640],[x+48,655],[x+56,672],[x+56,744]]; col+=C(a,x%184===20?'#c9553f':'#fff3e0',{off:2}); ink+=L(a,{w:3,g:130}); } put('mid',0,col,ink,{d:1.6}); })();
(function(){ /* Hawa Mahal: five floors, each narrower, each a row of small bays */
 var cx=1046,base=744,F=[[9,92],[9,84],[7,80],[5,74],[3,66]],y=base,bw=50; F.forEach(function(f,i){ var k=f[0],h=f[1],w=k*bw,x=cx-w/2,t=y-h,col=P0(box(x,t,w,h))+C(box(x,t,w,h),i%2?'#f08a6c':'#ee7d60'),ink=L([[x,y],[x,t],[x+w,t],[x+w,y]],{w:3.400,g:190}),s='',a=''; for(var j=0;j<k;j++){ var X=x+j*bw,m=X+bw/2; if(i<4&&(j+i)%2===0||i===4){ col+=C([[X+6,y-8],[X+6,t+26],[m,t+6],[X+bw-6,t+26],[X+bw-6,y-8]],'#ffb496',{off:1.500}); }
   s+='M'+n(X+7)+' '+n(y-6)+'V'+n(t+28)+'Q'+n(X+9)+' '+n(t+12)+' '+n(m)+' '+n(t+7)+'Q'+n(X+bw-9)+' '+n(t+12)+' '+n(X+bw-7)+' '+n(t+28)+'V'+n(y-6)+'M'+n(m)+' '+n(t+6)+'v-7'; var ww=box(m-8,t+34,16,h-52); col+=C(ww,i===0&&j===4?'#7a2f2a':'#fff3e0',{off:1}); a+='M'+n(m-8)+' '+n(t+34)+'h16v'+n(h-52)+'h-16zM'+n(m)+' '+n(t+34)+'v'+n(h-52); if(_q()<.7) a+='M'+n(X+9)+' '+n(y-10)+'h'+(bw-18); }
  put('mid',860-i*6,col,ink+'<path class="i" pathLength="1" d="'+s+'" stroke-width="2.800"/><path class="i" pathLength="1" d="'+a+'" stroke-width="2"/>',{d:.9+i*.22}); y=t; });
 [[-1,0],[0,-26],[1,0]].forEach(function(q){ var X=cx+q[0]*50,Y=y+2+q[1]*.2,d=[[X-20,Y],[X-20,Y-15],[X-8,Y-27],[X,Y-40],[X+8,Y-27],[X+20,Y-15],[X+20,Y]]; put('mid',900,P0(d,{c:0})+C(d,'#ee7d60',{c:0}),L(d,{c:0,w:3,g:80})+L([[X,Y-40],[X,Y-54]],{w:2.800})); }); })();
function kite(x,y,c,c2,a){ var k=24,R0=function(u,v){ var q=a*R; return [x+u*Math.cos(q)-v*Math.sin(q),y+u*Math.sin(q)+v*Math.cos(q)]; },p=[R0(0,-k*1.200),R0(k,0),R0(0,k*1.300),R0(-k,0)]; put('far',x,P0(p)+C([p[0],p[1],p[2]],c)+C([p[0],p[3],p[2]],c2),L(p.concat([p[0]]),{w:3.200,g:70})+L([p[0],p[2]],{w:2.400})+L([R0(-k,0),R0(0,-6),R0(k,0)],{c:1,w:2.400})+L([p[2],R0(-7,k*1.700),R0(5,k*2.100),R0(-3,k*2.600)],{c:1,w:2.600})+L([R0(0,0),[x-70,y+120],[x-190,y+300]],{c:1,w:1.600,g:60}),{cls:'kite'}); }
kite(700,300,'#2456d6','#ffc52e',16); kite(1210,150,'#1f8f74','#ffc52e',-14); kite(1290,300,'#d9406a','#fff3cf',20);
put('near',0,C([[-40,GY+2],[1360,GY+2],[1360,812],[-40,812]],'#f3cf9a',{off:0}),L([[-40,GY],[1360,GY]],{w:3.800,g:230})+dashes(0,1320,GY+14,GY+60,34)); stone(762,'9 km');

legs(110,594,506);

/* ── 5 · The snow trek ── */
place('Brahmatal, Uttarakhand',6400,2080);
function climb(x){ function b(a,c){ var t=Math.max(0,Math.min(1,(x-a)/(c-a))); return .5-.5*Math.cos(Math.PI*t); } return GY-118*(b(90,1040)-b(1380,2020)); }
function gy(x){ var l=x-6400; return l>0&&l<2080?climb(l):GY; }
bg(60,wash(1040,340,2060,540,'#cfe1f8',41,{n:80,hole:26}));
function peak(x,y,w,h,x0){ var t=[x,y-h],l=[x-w*.52,y],r=[x+w*.5,y],a=[[x-w*.3,y-h*.42],[x-w*.18,y-h*.62]],b=[[x+w*.12,y-h*.76],[x+w*.2,y-h*.52],[x+w*.36,y-h*.28]],mid=[[x+w*.02,y-h*.7],[x-w*.05,y-h*.5],[x+w*.05,y-h*.32],[x-w*.02,y-h*.1],[x+w*.03,y]],p=[l].concat(a,[t],b,[r]); put('far',x0==null?x-w*.4:x0,P0(p)+C([t].concat(b,[r],mid.slice().reverse()),'#8fb0e0'),L(p,{w:3.400,g:210,st:30})+L([t].concat(mid.slice(0,3)),{w:2.600,g:90})+L([[x-w*.22,y-h*.4],[x-w*.14,y-h*.28]],{w:2.400})+L([[x-w*.3,y-h*.24],[x-w*.2,y-h*.1]],{w:2.400})+L([[x+w*.2,y-h*.3],[x+w*.26,y-h*.16]],{w:2.400}),{d:1.4}); }
peak(1480,770,680,410); peak(330,770,740,400); peak(1830,770,720,480); peak(880,770,820,520);
function pine(x,y,h,layer){ var w=h*.42,c='',ink='',k=4; c+=C(box(x-3,y-h*.14,7,h*.15),'#7a4f30',{off:1}); ink+=L([[x-3,y],[x-3,y-h*.14]],{w:2.600})+L([[x+4,y],[x+4,y-h*.14]],{w:2.600}); for(var i=0;i<k;i++){ var b=y-h*.12-i*h*.2,ww=w*(1-i*.21),t=b-h*.34,p=[[x-ww/2,b],[x-ww*.24,b-h*.02],[x,b+h*.02],[x+ww*.26,b-h*.02],[x+ww/2,b],[x+ww*.14,b-h*.2],[x,t],[x-ww*.14,b-h*.2]]; c+=P0(p)+C([[x,t],[x+ww*.14,b-h*.2],[x+ww/2,b],[x+ww*.26,b-h*.02],[x,b+h*.02],[x-ww*.1,b-h*.1]],'#2f7a68',{off:2}); ink+=L([p[7],p[0],p[1],p[2],p[3],p[4],p[5]],{w:3,g:90})+(i===k-1?L([p[7],p[6],p[5]],{w:3}):''); } put(layer||'mid',x-10,c,ink,{d:1}); }
(function(){ /* the hill he climbs */
 var p=[],i; for(i=-60;i<=2140;i+=44) p.push([i,climb(i)]); [[70,190],[150,140],[452,210],[1356,230],[1446,170],[1906,220],[1992,160]].forEach(function(q){ pine(q[0],climb(q[0])+9,q[1]); });
 function tent(x,y,w,h,c,c2){ var a=[[x-w/2,y],[x-w*.3,y-h*.62],[x,y-h],[x+w*.3,y-h*.62],[x+w/2,y]]; put('mid',x-w/2,P0(a,{c:0})+C(a,c,{c:0})+C([[x-w*.13,y],[x-w*.02,y-h*.9],[x+w*.14,y]],c2),L(a,{c:1,w:3.600,g:150})+L([[x-w*.13,y],[x-w*.02,y-h*.96],[x+w*.14,y]],{w:3})+L([[x+w*.3,y],[x+w*.14,y-h*.86]],{w:2.400})+L([[x-w*.5,y-2],[x-w*.6,y+3]],{w:2.800})+L([[x+w*.5,y-2],[x+w*.6,y+3]],{w:2.800}),{d:1}); }
 tent(1150,636,150,92,'#ff7a3d','#a83c1f'); tent(1262,634,104,66,'#ffc52e','#c98a1b');
 var q=p.concat([[2140,830],[-60,830]]); put('near',0,C(q,PAPER,{off:0})+C([[240,812],[520,786],[900,760],[1300,772],[1700,800],[1800,812]],'#dfeaf8',{c:0,off:0}),L(p,{w:3.800,g:250,st:40})+L([[420,770],[640,744],[820,730]],{c:1,w:2.400,g:90})+L([[1240,730],[1430,752],[1560,776]],{c:1,w:2.400,g:90})+dashes(300,1800,764,800,18),{d:1.8}); stone(1306,'12 km',climb(1306)-GY); })();

/* ── 6 · Marine Drive, sunset ── */
place('Marine Drive, Bombay',8480,1440);
bg(40,wash(730,330,1420,500,'#dccff2',53,{n:70,hole:20})); bg(300,wash(900,560,980,150,'#ffc4a0',59,{hole:8})); bg(30,wash(720,674,1480,130,'#9db7ea',61,{n:60,hole:24}));
sun(806,566,62,'#ff8246',0);
(function(){ /* the curve of the bay, and its lamps */
 var s='',w='',x=-20; while(x<600){ var bw=rr_(26,52),h=rr_(34,112)*(1-x/1100),y=612; s+='M'+n(x)+' '+y+'V'+n(y-h)+'H'+n(x+bw)+'V'+y; for(var i=0;i<3;i++) if(_q()<.8) w+='M'+n(x+rr_(7,bw-7))+' '+n(y-rr_(12,h-8))+'v5'; x+=bw+rr_(-3,7); } put('far',0,'','<path class="i" pathLength="1" d="'+s+'" stroke-width="2.600"/><path class="i" pathLength="1" d="'+w+'" stroke-width="3.400" style="stroke:#ff9d2e"/>',{d:1.6});
 var d=''; for(i=0;i<22;i++){ d+='M'+n(12+i*29)+' '+n(620-Math.sin(i/21*Math.PI)*5)+'v.1'; } put('far',20,'','<path class="i" pathLength="1" d="'+d+'" stroke-width="8" style="stroke:#ffc52e"/>',{d:1.4});
 put('mid',0,'',L([[-40,626],[744,627]],{w:2.800,g:170})+L([[868,627],[1500,626]],{w:2.800,g:170})+dashes(0,1440,642,706,36,{w:2.400})+dashes(0,1440,640,710,34,{w:3.400,s:PAPER,a:16,b:50})+[0,1,2,3,4].map(function(i){ return L([[806-52+i*9,642+i*13],[806+50-i*8,642+i*13]],{w:4,s:'#ff8246',g:40}); }).join(''),{d:1.4}); })();
boat(1230,650,'#7a55c7','#ffc52e',.8);
function palm(x,y,h){ var t=[x+26,y-h],ink=L([[x-5,y],[x+4,y-h*.5],[t[0]-3,t[1]]],{c:1,w:3.400,g:100})+L([[x+8,y],[x+13,y-h*.5],[t[0]+4,t[1]]],{c:1,w:3.400,g:120}),col=''; [[-86,24],[-70,-26],[-22,-52],[34,-50],[78,-20],[88,34],[-40,54]].forEach(function(q){ var e=[t[0]+q[0],t[1]+q[1]],m=[t[0]+q[0]*.52,t[1]+q[1]*.5-22],f=[t,m,e,[m[0]-q[1]*.05,m[1]+18]]; col+=C(f,'#3f9a7a',{c:1,off:2}); ink+=L([t,m,e],{c:1,w:3,g:70})+L([e,[m[0],m[1]+17],t],{c:1,w:2.400,g:50}); }); put('mid',x-20,col,ink,{d:1.2}); }
palm(196,742,300);
(function(){ /* promenade, lamps, the wall he sits on, and a dog who was there first */
 [60,1330].forEach(function(x,i){ var f=i?-1:1; put('near',x,C(ell(x+58*f,292,17,11),'#ffc52e',{c:1,off:1}),L([[x,GY],[x+1,320]],{w:4,g:180})+L([[x,324],[x+10*f,292],[x+42*f,284]],{c:1,w:3.600})+L([[x+40*f,282],[x+76*f,284],[x+70*f,294],[x+46*f,294],[x+40*f,282]],{w:3,k:1})); }); put('near',90,'',L([[118,294],[400,338],[696,352],[990,338],[1272,294]],{c:1,w:2.400,g:400}),{d:1.6});
 put('near',0,C([[-40,GY+2],[1500,GY+2],[1500,812],[-40,812]],'#f1dfd0',{off:0}),L([[-40,GY],[1500,GY]],{w:3.800,g:230})+dashes(0,1440,GY+14,GY+60,34));
 var a=[[856,GY],[856,676],[1500,676],[1500,GY]]; put('near',840,P0(a)+C([[856,690],[1500,690],[1500,GY],[856,GY]],'#e3c9c6'),L([[856,GY],[856,676],[1500,675]],{w:3.800,g:220})+L([[856,690],[1500,690]],{w:2.600,g:130})+dashes(930,1420,704,732,12));
 var x=930,y=676,b=[[x-44,y-3],[x-46,y-20],[x-26,y-33],[x+8,y-31],[x+30,y-24],[x+40,y-8],[x+32,y-2]],h=[[x+20,y-3],[x+20,y-19],[x+32,y-28],[x+46,y-22],[x+60,y-11],[x+58,y-4],[x+44,y-2]]; put('near',x-20,P0(b,{c:1})+C(b,'#e9b06c',{c:1})+P0(h,{c:1})+C(h,'#e9b06c',{c:1,off:1.500})+C([[x+27,y-26],[x+22,y-12],[x+31,y-9],[x+36,y-22]],'#a86a3a',{c:1,off:0}),L(b.concat([b[0]]),{c:1,w:3.200,g:80})+L(h,{c:1,w:3.200,g:70})+L([[x+27,y-27],[x+21,y-12],[x+31,y-8],[x+36,y-22]],{c:1,w:2.800,k:1})+L([[x+42,y-15],[x+48,y-14]],{w:2.400,k:1})+ring(x+59,y-10,2,2,{w:3,k:1})+L([[x-44,y-4],[x-62,y-2],[x-68,y-12]],{c:1,w:3.200})+'<path class="i z" pathLength="1" d="M'+(x+66)+' '+(y-38)+'h9l-9 11h9M'+(x+82)+' '+(y-58)+'h7l-7 9h7" stroke-width="2.600"/>'); })();
