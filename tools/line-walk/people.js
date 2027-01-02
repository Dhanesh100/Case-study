/* ── the people on the way ──
   Some stand at a place and are drawn with it. Others walk, and cross his path while you watch. */
function cast_(i){ now=SC[i]; }
function cart(x,sign,c,c2,top,o){ /* a hand cart with a striped roof */ o=o||{}; var y=GY,w=128,a=x-w/2,b=x+w/2,t=y-204,col='',ink='',i,k=7,ww=(w+44)/k,A=a-22; 
 col+=P0([[a,y-84],[b,y-84],[b-6,y-26],[a+6,y-26]])+C([[a,y-84],[b,y-84],[b-6,y-26],[a+6,y-26]],c)+P0(box(a-10,y-94,w+20,11))+C(box(a-10,y-94,w+20,11),'#a8502f');
 ink+=L([[a+4,y-94],[a+4,t+34]],{w:3.4})+L([[b-4,y-94],[b-4,t+34]],{w:3.4})+L([[a,y-84],[a+6,y-26],[b-6,y-26],[b,y-84]],{w:3.4,g:130})+L(box(a-10,y-94,w+20,11),{w:3.2,g:140});
 var roof=[[A+14,t],[A+w+30,t],[A+w+44,t+30],[A,t+30]]; col+=P0(roof); for(i=0;i<k;i++){ var x0=A+i*ww,x1=x0+ww,f=(w+16)/(w+44),tx=function(u){ return A+14+(u-A)*f; },s=[[tx(x0),t],[tx(x1),t],[x1,t+30],[x0+ww*.5,t+43],[x0,t+30]]; col+=P0(s)+(i%2?'':C(s,c2,{off:1})); ink+='<path class="i" pathLength="1" d="M'+n(x0)+' '+(t+30)+'Q'+n(x0+ww/2)+' '+(t+50)+' '+n(x1)+' '+(t+30)+(i?'M'+n(tx(x0))+' '+t+'L'+n(x0)+' '+(t+30):'')+'" stroke-width="2.8"/>'; } ink+=L(roof.concat([roof[0]]),{w:3.4,g:190});
 [a+26,b-26].forEach(function(X){ col+=P0(ell(X,y-20,19,19),{c:1}); ink+=ring(X,y-20,19,19,{w:3.6,k:1})+ring(X,y-20,5,5,{w:2.6,k:1})+'<path class="i" pathLength="1" d="M'+X+' '+(y-34)+'v28M'+(X-14)+' '+(y-20)+'h28M'+(X-10)+' '+(y-30)+'l20 20M'+(X+10)+' '+(y-30)+'l-20 20" stroke-width="2"/>'; });
 put('near',a,col+(top?top[0]:''),ink+(top?top[1]:'')+'<text x="'+x+'" y="'+(y-46)+'" class="bd" font-size="25" style="fill:'+(o.tc||'#fffdf8')+'">'+sign+'</text>',{d:.9}); }
function seat_(a,b,o){ var p=reach(a),q=reach(b||a); o=o||{}; return pose({a:p[0],b:p[1],c:q[0],d:q[1],head:o.head||0,lean:o.lean==null?2:o.lean,tw:0},SIT); }
function stand(a,b,o){ var p=reach(a),q=reach(b||[3,50]),z={a:p[0],b:p[1],c:q[0],d:q[1]}; for(var k in o||{}) z[k]=o[k]; return pose(z); }

/* a big tree, and its shade on the road */
var TREES=[1276,5886];
function bigtree(x,c,c2,sh,tw){ var g=GY,f=[[x-112,g-262],[x-136,g-300],[x-112,g-342],[x-76,g-352],[x-60,g-392],[x-16,g-410],[x+28,g-396],[x+58,g-404],[x+98,g-372],[x+104,g-340],[x+138,g-312],[x+130,g-270],[x+92,g-248],[x+54,g-256],[x+20,g-236],[x-22,g-246],[x-62,g-234]],s='',i,
  t=[[x-20,g+4],[x-12,g-60],[x-18,g-130],[x-56,g-214],[x-42,g-222],[x-4,g-162],[x+4,g-236],[x+18,g-236],[x+16,g-160],[x+52,g-222],[x+66,g-212],[x+24,g-126],[x+18,g-56],[x+26,g+4]];
 put('near',x-150,'<path d="'+curve(ell(x+14,g+22,176,15),true)+'" fill="'+sh+'" style="mix-blend-mode:multiply"/>',''); 
 for(i=0;i<22;i++){ var a=x+rr_(-106,100),b=g-rr_(262,388); s+='M'+n(a-9)+' '+n(b)+'q5-10 10-2q4-9 10-1'; }
 put('near',x-110,P0(t,{c:0})+C(t,tw||'#a8714a',{off:2})+P0(f,{c:1})+C(f,c,{c:1,off:3})+C([[x-100,g-264],[x-60,g-290],[x,g-280],[x+60,g-296],[x+128,g-286],[x+118,g-262],[x+54,g-256],[x+20,g-238],[x-22,g-248],[x-62,g-236]],c2,{c:1,off:2}),L(t,{w:3.8,g:170})+L([[x+2,g-30],[x+4,g-84]],{w:2.4})+L([[x-6,g-96],[x-8,g-128]],{w:2.4})+L(f.concat([f[0]]),{c:1,w:3.8,g:110})+'<path class="i" pathLength="1" d="'+s+'" stroke-width="2.6"/>',{d:1.2}); }
cast_(0); bigtree(1276,'#7cb85c','#4f9a55','#c9bcae');
cast_(3); bigtree(806,'#5fa462','#3d8557','#c99f63','#8a5f45');

/* things in his way */
var OBS=[{x:800,w:58,h:50,k:'case'},{x:1790,w:84,h:36,k:'rock'},{x:3400,w:104,h:34,k:'log'},{x:4560,w:130,h:0,k:'puddle'},{x:5430,w:66,h:42,k:'crate'},{x:6960,w:84,h:34,k:'rock'},{x:7800,w:104,h:34,k:'log'},{x:8850,w:66,h:42,k:'crate'}];
var JUMP=pose({nx:38,ny:34,np:16,fx:-34,fy:30,fp:-52,hy:104,lean:9,a:-58,b:-10,c:62,d:104,head:-4,sw:5,bp:-4});
OBS.forEach(function(o){ var i=o.x<1440?0:o.x<3760?1:o.x<5080?2:o.x<6400?3:o.x<8480?4:5,x=o.x-SC[i].x,g=(i===4?climb(x):GY)+4,h=o.h,w=o.w; cast_(i);
 if(o.k==='case'){ var b=box(x-26,g-h,52,h-6); put('near',x-30,P0(b)+C(b,'#e5604a'),L(b,{w:3.6,g:120})+[-14,0,14].map(function(d){ return L([[x+d,g-h+7],[x+d,g-13]],{w:2.2,k:1}); }).join('')+L([[x-10,g-h],[x-10,g-h-24],[x+10,g-h-24],[x+10,g-h]],{w:3,k:1})+ring(x-17,g-3,4,4,{w:3,k:1})+ring(x+17,g-3,4,4,{w:3,k:1}),{d:.6}); }
 if(o.k==='rock'){ var r=[[x-42,g],[x-38,g-22],[x-20,g-h],[x+14,g-h-2],[x+34,g-22],[x+43,g]]; put('near',x-44,P0(r)+C(r,'#c8c2cc')+C([[x+14,g-h],[x+34,g-22],[x+43,g],[x+12,g],[x+8,g-16]],'#a9a2b0',{off:1}),L(r,{w:3.6,g:130})+L([[x-22,g-20],[x-8,g-25]],{w:2.4})+L([[x+14,g-h],[x+8,g-16]],{w:2.4}),{d:.6}); }
 if(o.k==='log'){ var l=[[x-50,g],[x-54,g-17],[x-48,g-h],[x+44,g-h],[x+52,g-17],[x+46,g]]; put('near',x-54,P0(l)+C(l,'#a06a42')+P0(ell(x+44,g-17,9,17),{c:1})+C(ell(x+44,g-17,9,17),'#e9c79a',{c:1,off:0}),L([l[5],l[0],l[1],l[2],l[3]],{w:3.6,g:120})+ring(x+44,g-17,9,17,{w:3,k:1})+ring(x+44,g-17,4,8,{w:2,k:1})+L([[x-36,g-24],[x+4,g-25]],{w:2.2})+L([[x-26,g-12],[x+22,g-12]],{w:2.2})+L([[x-16,g-h],[x-24,g-h-16]],{w:4}),{d:.6}); }
 if(o.k==='crate'){ var c=box(x-32,g-h,64,h); put('near',x-34,P0(c)+C(c,'#d9a55c'),L(c,{w:3.6,g:130})+L([[x-32,g-h*.66],[x+32,g-h*.66]],{w:2.4})+L([[x-32,g-h*.33],[x+32,g-h*.33]],{w:2.4})+L([[x-22,g-h],[x-22,g]],{w:2.4})+L([[x+22,g-h],[x+22,g]],{w:2.4}),{d:.6}); }
 if(o.k==='puddle'){ var e=ell(x,g+9,66,9); put('near',x-66,C(e,'#8fc1cc',{c:1,off:0}),ring(x,g+9,66,9,{w:2.8,g:60})+L([[x-30,g+8],[x-6,g+7]],{w:2.4,s:PAPER,k:1})+L([[x+10,g+12],[x+30,g+11]],{w:2.4,s:PAPER,k:1}),{d:.6}); } });

/* small cats. They look up as he passes, and come over if he stops */
var CATS=[{x:930,c:'#ff9d4a',d:-1},{x:3560,c:'#8f8a99',d:-1},{x:5690,c:'#3a3540',d:-1},{x:9240,c:'#ff9d4a',d:-1}];
function cat(q,t){ var c=q.c,s='',h='',W='#fffdf8'; function P(p,f,o){ var d=curve(p,true); h+=d; s+='<path d="'+d+'" fill="'+f+'"/>'+(o?'':'<path d="'+d+'" class="l" stroke-width="3"/>'); } function S(d,w,f){ s+='<path d="'+d+'" class="l" stroke-width="'+(w||3)+'"'+(f?' style="stroke:'+f+'"':'')+'/>'; }
 function head(x,y,r,eyes){ function H(u,v){ var a=r*R; return [x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)]; } var p=[H(-13,2),H(-13,-6),H(-12,-18),H(-4,-12),H(4,-12),H(12,-18),H(13,-6),H(13,3),H(6,10),H(-6,10)]; var d=poly(p.slice(0,8).concat([H(9,9),H(0,11),H(-9,9)])); h+=d; s+='<path d="'+d+'" fill="'+c+'"/><path d="'+curve([H(-6,2),H(6,2),H(7,8),H(0,10.500),H(-7,8)],true)+'" fill="'+W+'"/><path d="'+d+'" class="l" stroke-width="3"/>'; var a=H(-5,-2),b=H(5,-2),m=H(0,4); if(eyes) S('M'+n(a[0]-2.500)+' '+n(a[1])+'q2.500 3 5 0M'+n(b[0]-2.500)+' '+n(b[1])+'q2.500 3 5 0',2,c==='#3a3540'?W:null); else s+='<circle cx="'+n(a[0])+'" cy="'+n(a[1])+'" r="1.900" fill="'+(c==='#3a3540'?'#ffc52e':INK)+'"/><circle cx="'+n(b[0])+'" cy="'+n(b[1])+'" r="1.900" fill="'+(c==='#3a3540'?'#ffc52e':INK)+'"/>'; s+='<circle cx="'+n(m[0])+'" cy="'+n(m[1])+'" r="1.700" fill="#e8694a"/>'; }
 var w=Math.sin(t*3)*6,f;
 if(q.st==='play'){ /* on its back, batting at his hand */ var k=Math.sin(t*7)*5,k2=Math.sin(t*7+1.600)*5; S('M-36-6q-16 2-20-'+n(8+w)+'q-1-8 5-10',5,INK); S('M-36-6q-16 2-20-'+n(8+w)+'q-1-8 5-10',1.500,c); 
  [[-22,-20,-26+k2*.5,-38],[-12,-22,-8+k*.5,-40]].forEach(function(l){ S('M'+l[0]+' '+l[1]+'L'+n(l[2])+' '+n(l[3]),10); S('M'+l[0]+' '+l[1]+'L'+n(l[2])+' '+n(l[3]),5,W); });
  P([[-38,-4],[-36,-18],[-20,-25],[4,-24],[18,-16],[18,-3],[0,0],[-24,0]],c); s+='<path d="'+curve([[-28,-20],[-14,-24],[6,-22],[10,-16],[-8,-13],[-26,-14]],true)+'" fill="'+W+'"/>';
  [[6,-21,10+k,-40+k2*.6],[14,-18,22+k2,-36+k*.6]].forEach(function(l){ S('M'+l[0]+' '+l[1]+'L'+n(l[2])+' '+n(l[3]),10); S('M'+l[0]+' '+l[1]+'L'+n(l[2])+' '+n(l[3]),5,W); }); head(28,-13,100,1); }
 else if(q.st==='walk'){ [[-16,0],[-10,Math.PI],[10,Math.PI*.5],[16,Math.PI*1.500]].forEach(function(l){ f=Math.sin(t*13+l[1])*7; S('M'+l[0]+' -16L'+n(l[0]+f)+' -1',9); S('M'+l[0]+' -16L'+n(l[0]+f)+' -2',4,c); }); S('M-20-26q-12-8-9-'+n(24+w*.5),8); S('M-20-26q-12-8-9-'+n(24+w*.5),3,c); P([[-24,-18],[-20,-31],[0,-32],[18,-32],[24,-20],[16,-12],[-16,-12]],c); head(25,-37+Math.sin(t*13)*1,0); }
 else { S('M-12-3q-18 2-22-10q-2-7 '+n(5+w*.6)+'-11',8); S('M-12-3q-18 2-22-10q-2-7 '+n(5+w*.6)+'-11',3,c); P([[-15,0],[-18,-18],[-8,-36],[6,-38],[13,-24],[14,0]],c); s+='<path d="'+curve([[4,-30],[11,-24],[11,-4],[3,-3],[1,-16]],true)+'" fill="'+W+'"/>'; S('M4-2V-15M13-1h-7',2.200); head(6,-45,q.look||0); }
 return '<g transform="translate('+n(q.at)+' '+n(gy(q.at)+(q.st==='play'?4:2))+') scale('+(q.d*.92)+' .92)"><path d="'+h+'" fill="#fffdf8" stroke="#fffdf8" stroke-width="10" stroke-linejoin="round"/>'+s+'</g>'; }

/* Ghatkopar: a tea cart, and a wave */
cast_(0);
cart(470,'चहा','#2f8f7c','#e5604a',(function(){ var y=GY-94,k=[[432,y],[428,y-20],[436,y-32],[458,y-32],[466,y-20],[462,y]]; return [P0(k,{c:0})+C(k,'#cfc9d6')+[494,508,522].map(function(x){ return C(box(x-5,y-15,10,15),'#c9793c',{off:1}); }).join(''),L(k.concat([k[0]]),{w:3,k:1})+L([[466,y-22],[478,y-30]],{w:3.4})+L([[436,y-33],[447,y-46],[458,y-33]],{c:1,w:2.8})+[494,508,522].map(function(x){ return L(box(x-5,y-16,10,16),{w:2.2,k:1,wob:.3}); }).join('')+L([[480,y-36],[476,y-46],[482,y-54]],{c:1,w:2.4})+L([[490,y-34],[487,y-42],[493,y-50]],{c:1,w:2.4})]; })());
put('near',560,'',person({fit:'chaiw',pose:act('wave',.1),x:586,y:GY-2,h:226,pack:false,face:-1})+'<path class="i" pathLength="1" d="M520 508l-9-7M516 522l-12-2M528 497l-4-11" stroke-width="3"/>',{d:.7});

/* the tea hills: a second picker, and a man on a rock with his tea */
cast_(1);
(function(){ var q=reach([26,8]),q2=reach([22,18]); put('mid',1880,'',person({fit:who({},{top:'#3f7bd0',sl:'short',leg:'lungi',bc:'#ffd98a',shoe:'#8a5433',sandal:1,hat:'cloth',cloth:'#f28f6a',skin:'#8d5636',skin2:'#78472b'}),pose:pose({a:q[0],b:q[1],c:q2[0],d:q2[1],lean:10,head:10,nx:12,fx:-8}),x:1902,y:712,h:146,pack:false,back:function(c){ var b=[c.T([-9,-52]),c.T([-30,-50]),c.T([-27,-16]),c.T([-11,-16])]; c.part(poly(b),'#d9a55c',c.pen(b.concat([b[0]]),[[.3,.34]])); c.part(curve([c.T([-9,-52]),c.T([-14,-60]),c.T([-21,-56]),c.T([-27,-60]),c.T([-31,-50])],true),'#7fb95a',c.pen([c.T([-9,-52]),c.T([-14,-60]),c.T([-21,-56]),c.T([-27,-60]),c.T([-31,-50])])); }}),{d:.8});
 var x=1150,r=[[x-46,GY+2],[x-50,GY-34],[x-30,GY-60],[x+14,GY-62],[x+34,GY-40],[x+40,GY+2]]; put('near',x-50,P0(r,{c:0})+C(r,'#c8c2cc'),L(r,{w:3.6,g:120})+L([[x-30,GY-38],[x-14,GY-46]],{w:2.4})+L([[x-34,GY-18],[x-24,GY-22]],{w:2.4})); put('near',x-20,'',person({fit:'fisher',pose:seat_([22,12],[10,34],{head:2}),x:x,y:GY,h:226,pack:false,prop:chai}),{d:.7}); })();

/* Pamban: a man fishing off the edge, and a cat waiting for the fish */
cast_(2);
(function(){ var x=560,c=box(x-38,GY-62,70,62); put('near',x-40,P0(c)+C(c,'#3f7bd0'),L(c,{w:3.6,g:150})+L([[x-38,GY-42],[x+32,GY-42]],{w:2.4})+L([[x-38,GY-22],[x+32,GY-22]],{w:2.4}));
 put('near',x-10,'',person({fit:'fisher',pose:seat_([30,12],[26,16],{head:6}),x:x,y:GY,h:226,pack:false,prop:function(q){ var p=q.H(1,6); q.stroke('M'+n(p[0]-16)+' '+n(p[1]+12)+'L'+n(p[0]+92)+' '+n(p[1]-62),q.line*1.1); q.stroke('M'+n(p[0]+92)+' '+n(p[1]-62)+'q10 40 6 92',q.thin*.8); q.stroke('M'+n(p[0]+90)+' '+n(p[1]+32)+'q8-4 16 0',q.thin); }}),{d:.8});
 var a=470,y=GY+2,b=[[a-16,y],[a-20,y-22],[a-12,y-40],[a-3,y-48],[a-2,y-60],[a+5,y-53],[a+13,y-53],[a+19,y-60],[a+21,y-44],[a+14,y-34],[a+12,y-16],[a+16,y]]; put('near',a-20,P0(b,{c:0})+C([[a-16,y-2],[a-20,y-22],[a-12,y-40],[a-3,y-46],[a-4,y-24],[a-8,y-2]],'#ff9d4a',{off:1})+C([[a-2,y-60],[a+5,y-53],[a+8,y-44],[a-2,y-46]],'#ff9d4a',{off:1}),L(b.concat([b[0]]),{c:0,w:3,k:1,st:12,wob:.7})+L([[a-16,y-3],[a-34,y-4],[a-40,y-18],[a-34,y-26]],{c:1,w:3})+'<path class="i" pathLength="1" d="M'+(a+6)+' '+(y-44)+'v.1M'+(a+15)+' '+(y-44)+'v.1" stroke-width="4"/>'+L([[a+9,y-39],[a+12,y-38],[a+15,y-39]],{w:2,k:1})); })();

/* Jaipur: a kite seller, and a boy who wants the blue one */
cast_(3);
(function(){ var x=738,y=GY-3; put('near',x-30,'',person({fit:'raja',pose:stand([16,-34],[6,46],{head:-3}),x:x,y:y,h:228,pack:false,face:-1,prop:function(c){ var p=c.H(0,7); [[-4,-34,'#d9406a','#ffc52e',-16],[18,-22,'#2456d6','#fff3cf',18]].forEach(function(q){ var X=p[0]+q[0],Y=p[1]+q[1],a=q[4]*R,f=function(u,v){ return [X+u*Math.cos(a)-v*Math.sin(a),Y+u*Math.sin(a)+v*Math.cos(a)]; },k=[f(0,-24),f(19,0),f(0,24),f(-19,0)]; c.part(poly(k),q[2],c.pen(k.concat([k[0]]),[[.3,.34]],1)); c.fill(poly([k[0],k[3],k[2]]),q[3]); c.stroke(c.pen(k.concat([k[0]]),[],1),c.line); c.stroke(c.pen([k[0],k[2]],[],1),c.thin); }); c.stroke('M'+n(p[0])+' '+n(p[1]+6)+'V'+n(p[1]-14),c.line); }}),{d:.8});
 put('near',x-110,'',person({fit:'school',pose:stand([20,-26],[3,46],{head:-20,lean:-2}),x:x-84,y:y,h:150}),{d:.8}); })();

/* the snow: a man with a mug outside his tent, and a small fire */
cast_(4);
(function(){ var x=1076,y=climb(1076)+5,l=[[x-52,y-4],[x-54,y-44],[x-44,y-54],[x+20,y-54],[x+30,y-44],[x+28,y-4]]; put('near',x-60,P0(l,{c:0})+C(l,'#a06a42'),L(l.concat([l[0]]),{w:3.6,g:130})+ring(x-46,y-29,9,24,{w:3})+ring(x-46,y-29,4,11,{w:2.2,k:1})+L([[x-28,y-36],[x+6,y-37]],{w:2.2})+L([[x-24,y-20],[x-2,y-20]],{w:2.2}));
 put('near',x-20,'',person({fit:'camp',pose:seat_([22,8],[18,14],{head:4}),x:x,y:y+1,h:222,pack:false,prop:chai}),{d:.8}); var f=x+84,z=climb(f)+6,a=[[f-15,z-4],[f-18,z-20],[f-8,z-32],[f-4,z-50],[f+8,z-34],[f+16,z-22],[f+14,z-4]],b=[[f-7,z-4],[f-8,z-14],[f,z-28],[f+7,z-14],[f+6,z-4]]; put('near',f-20,P0(a,{c:1})+C(a,'#ff7a3d',{c:1,off:1})+C(b,'#ffc52e',{c:1,off:1}),L(a.concat([a[0]]),{c:1,w:3,g:70})+L([[f-26,z+2],[f+24,z-7]],{w:5})+L([[f-22,z-8],[f+27,z+2]],{w:5})); })();

/* Marine Drive: roasted corn, and two people who came for the sunset too */
cast_(5);
cart(560,'भुट्टा','#e5604a','#ffc52e',(function(){ var y=GY-94,g='',h=''; [522,546,570,594].forEach(function(x,i){ var p=[[x-9,y-2],[x-7,y-12],[x+8,y-20],[x+14,y-16],[x+6,y-3]]; g+=P0(p,{c:1})+C(p,'#ffc52e',{c:1,off:1}); h+=L(p.concat([p[0]]),{c:1,w:2.6,k:1})+L([[x-9,y-3],[x-16,y-9]],{w:3.4,s:'#3f9a7a'}); }); return [g,h+L([[546,y-28],[542,y-37],[548,y-45]],{c:1,w:2.4})+L([[572,y-28],[569,y-37],[575,y-45]],{c:1,w:2.4})]; })());
put('near',640,'',person({fit:'corn',pose:stand([27,6],[24,14],{head:5}),x:668,y:GY-2,h:226,pack:false,face:-1,prop:function(c){ var p=c.H(0,8),f=rr(p[0]+3,p[1]-10,20,22,12); c.part(poly(f),'#d9a55c',c.pen(f.concat([f[0]]),[],1),c.pen([mixp(f[0],f[1],.5),mixp(f[2],f[3],.5)],[],1)); }}),{d:.7});
put('near',1240,'',person({fit:'her',pose:seat_([12,30],[18,26],{head:-4}),x:1262,y:GY,h:232,pack:false})+person({fit:'his',pose:seat_([16,30],[12,34],{head:-2}),x:1312,y:GY,h:236,pack:false}),{d:.8});

/* the ones who walk: where they start, which way, how fast, how tall */
var WALK_=[
 {f:'office',x:1340,d:-1,v:76,h:226,tote:'#fff3cf'},
 {f:'dabba',x:1180,d:1,v:84,h:226,p:function(c){ var p=c.H(0,8),x=p[0],y=p[1],i; c.stroke('M'+n(x-7)+' '+n(y+9)+'V'+n(y+1)+'h14v8',c.thin*1.2); for(i=0;i<3;i++){ var b=[[x-9,y+9+i*11],[x+9,y+9+i*11],[x+9,y+19+i*11],[x-9,y+19+i*11]]; c.part(poly(b),i%2?'#e6e1ea':'#cfc9d6',c.pen(b.concat([b[0]]),[],1)); } }},
 {f:'hiker',x:2760,d:-1,v:70,h:228,pack:1},
 {f:'school',x:3420,d:-1,v:88,h:156,pack:1},{f:'school2',x:3482,d:-1,v:88,h:148,pack:1},
 {f:'raincoat',x:4860,d:-1,v:66,h:222,p:brolly,arm:'brolly'},
 {f:'tour',x:6290,d:-1,v:64,h:226,pack:1},
 {f:'trek1',x:8120,d:-1,v:62,h:226,pack:1,p:pole,arm:'pole'},{f:'trek2',x:8240,d:-1,v:62,h:218,pack:1,p:pole,arm:'pole'},
 {f:'skate',x:8760,d:1,v:190,h:226,skate:1},
 {f:'jog',x:9700,d:-1,v:250,h:226,run:1}];
