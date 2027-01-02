/* ── what is in his way, the cats, and the people on the move ──
   The people who belong to a place are drawn with it in world.js. */
REG=PEO;
function cast_(i){ now=SC[i]; now.dx=0; }
var OBS=[{x:X_(690),w:58,h:50,k:'case'},{x:X_(1790),w:84,h:36,k:'rock'},{x:X_(3400),w:104,h:34,k:'log'},{x:X_(4560),w:130,h:0,k:'puddle'},{x:X_(5140),w:66,h:42,k:'crate'},{x:X_(6960),w:84,h:34,k:'rock'},{x:X_(7700),w:104,h:34,k:'log'},{x:X_(8850),w:66,h:42,k:'crate'}];
var JUMP=pose({nx:38,ny:34,np:16,fx:-34,fy:30,fp:-52,hy:104,lean:9,a:-58,b:-10,c:62,d:104,head:-4,sw:5,bp:-4});
OBS.forEach(function(o){ var i=SC.filter(function(q){ return o.x>=q.x; }).length-1,x=o.x-SC[i].x,g=(i===4?climb(x):GY)+4,h=o.h; cast_(i); var s='';
 if(o.k==='case'){ s=L([[x-10,g-h],[x-10,g-h-24],[x+10,g-h-24],[x+10,g-h]],{w:3.4})+fl(box(x-26,g-h,52,h-6),'#e5604a',{w:3.6})+[-14,0,14].map(function(d){ return L([[x+d,g-h+7],[x+d,g-13]],{w:2.2}); }).join('')+dot(x-17,g-3,4.5,'#3a3540',2.6)+dot(x+17,g-3,4.5,'#3a3540',2.6); }
 if(o.k==='rock') s=fl([[x-42,g],[x-38,g-22],[x-20,g-h],[x+14,g-h-2],[x+34,g-22],[x+43,g]],'#c2bcc8',{w:3.6})+cl([[x+14,g-h],[x+32,g-21],[x+40,g-2],[x+12,g-2],[x+8,g-16]],'#9a93a3')+L([[x-22,g-20],[x-8,g-25]],{w:2.4});
 if(o.k==='log') s=L([[x-16,g-h],[x-24,g-h-16]],{w:7})+fl([[x-50,g],[x-54,g-17],[x-48,g-h],[x+44,g-h],[x+44,g]],'#a06a42',{w:3.6})+fl(ell(x+44,g-17,9,17),'#e9c79a',{c:1,w:3.2})+ld(curve(ell(x+44,g-17,4,8),true),{w:2})+ld('M'+(x-36)+' '+(g-24)+'h40M'+(x-26)+' '+(g-11)+'h48',{w:2.2});
 if(o.k==='crate') s=fl(box(x-32,g-h,64,h),'#d9a55c',{w:3.6})+ld('M'+(x-32)+' '+n(g-h*.66)+'h64M'+(x-32)+' '+n(g-h*.33)+'h64M'+(x-22)+' '+(g-h)+'v'+h+'M'+(x+22)+' '+(g-h)+'v'+h,{w:2.4});
 if(o.k==='puddle') s=fl(ell(x,g+9,66,9),'#c9e2ec',{c:1,w:2.8})+ld('M'+(x-30)+' '+(g+8)+'h24M'+(x+10)+' '+(g+12)+'h20',{w:2.6,s:'#fffdf8'});
 put('near',x-44,s,{d:.6}); });

function seat_(a,b,o){ var p=reach(a),q=reach(b||a); o=o||{}; return pose({a:p[0],b:p[1],c:q[0],d:q[1],head:o.head||0,lean:o.lean==null?2:o.lean,tw:0},SIT); }
function stand(a,b,o){ var p=reach(a),q=reach(b||[3,50]),z={a:p[0],b:p[1],c:q[0],d:q[1]}; for(var k in o||{}) z[k]=o[k]; return pose(z); }

/* small cats. They look up as he passes, and come over if he stops */
var CATS=[{x:X_(905),c:'#ff9d4a',d:-1},{x:X_(3560),c:'#8f8a99',d:-1},{x:X_(5690),c:'#3a3540',d:-1},{x:X_(9160),c:'#ff9d4a',d:-1}];
function cat(q,t){ var c=q.c,s='',h='',W='#fffdf8'; function P(p,f,o){ var d=curve(p,true); h+=d; s+='<path d="'+d+'" fill="'+f+'"/>'+(o?'':'<path d="'+d+'" class="l" stroke-width="3.2"/>'); } function S(d,w,f){ s+='<path d="'+d+'" class="l" stroke-width="'+(w||3)+'"'+(f?' style="stroke:'+f+'"':'')+'/>'; }
 function head(x,y,r,eyes){ function H(u,v){ var a=r*R; return [x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)]; } var p=[H(-13,2),H(-13,-6),H(-12,-18),H(-4,-12),H(4,-12),H(12,-18),H(13,-6),H(13,3),H(6,10),H(-6,10)]; var d=poly(p.slice(0,8).concat([H(9,9),H(0,11),H(-9,9)])); h+=d; s+='<path d="'+d+'" fill="'+c+'"/><path d="'+curve([H(-6,2),H(6,2),H(7,8),H(0,10.500),H(-7,8)],true)+'" fill="'+W+'"/><path d="'+d+'" class="l" stroke-width="3"/>'; var a=H(-5,-2),b=H(5,-2),m=H(0,4); if(eyes) S('M'+n(a[0]-2.500)+' '+n(a[1])+'q2.500 3 5 0M'+n(b[0]-2.500)+' '+n(b[1])+'q2.500 3 5 0',2,c==='#3a3540'?W:null); else s+='<circle cx="'+n(a[0])+'" cy="'+n(a[1])+'" r="1.900" fill="'+(c==='#3a3540'?'#ffc52e':INK)+'"/><circle cx="'+n(b[0])+'" cy="'+n(b[1])+'" r="1.900" fill="'+(c==='#3a3540'?'#ffc52e':INK)+'"/>'; s+='<circle cx="'+n(m[0])+'" cy="'+n(m[1])+'" r="1.700" fill="#e8694a"/>'; }
 var w=Math.sin(t*3)*6,f;
 if(q.st==='play'){ /* on its back, batting at his hand */ var k=Math.sin(t*7)*5,k2=Math.sin(t*7+1.600)*5; S('M-36-6q-16 2-20-'+n(8+w)+'q-1-8 5-10',5,INK); S('M-36-6q-16 2-20-'+n(8+w)+'q-1-8 5-10',1.500,c); 
  [[-22,-20,-26+k2*.5,-38],[-12,-22,-8+k*.5,-40]].forEach(function(l){ S('M'+l[0]+' '+l[1]+'L'+n(l[2])+' '+n(l[3]),10); S('M'+l[0]+' '+l[1]+'L'+n(l[2])+' '+n(l[3]),5,W); });
  P([[-38,-4],[-36,-18],[-20,-25],[4,-24],[18,-16],[18,-3],[0,0],[-24,0]],c); s+='<path d="'+curve([[-28,-20],[-14,-24],[6,-22],[10,-16],[-8,-13],[-26,-14]],true)+'" fill="'+W+'"/>';
  [[6,-21,10+k,-40+k2*.6],[14,-18,22+k2,-36+k*.6]].forEach(function(l){ S('M'+l[0]+' '+l[1]+'L'+n(l[2])+' '+n(l[3]),10); S('M'+l[0]+' '+l[1]+'L'+n(l[2])+' '+n(l[3]),5,W); }); head(28,-13,100,1); }
 else if(q.st==='walk'){ [[-16,0],[-10,Math.PI],[10,Math.PI*.5],[16,Math.PI*1.500]].forEach(function(l){ f=Math.sin(t*13+l[1])*7; S('M'+l[0]+' -16L'+n(l[0]+f)+' -1',9); S('M'+l[0]+' -16L'+n(l[0]+f)+' -2',4,c); }); S('M-20-26q-12-8-9-'+n(24+w*.5),8); S('M-20-26q-12-8-9-'+n(24+w*.5),3,c); P([[-24,-18],[-20,-31],[0,-32],[18,-32],[24,-20],[16,-12],[-16,-12]],c); head(25,-37+Math.sin(t*13)*1,0); }
 else { S('M-12-3q-18 2-22-10q-2-7 '+n(5+w*.6)+'-11',8); S('M-12-3q-18 2-22-10q-2-7 '+n(5+w*.6)+'-11',3,c); P([[-15,0],[-18,-18],[-8,-36],[6,-38],[13,-24],[14,0]],c); s+='<path d="'+curve([[4,-30],[11,-24],[11,-4],[3,-3],[1,-16]],true)+'" fill="'+W+'"/>'; S('M4-2V-15M13-1h-7',2.200); head(6,-45,q.look||0); }
 return '<g transform="translate('+n(q.at)+' '+n(gy(q.at)+(q.st==='play'?4:2))+') scale('+(q.d*.92)+' .92)">'+s+'</g>'; }

/* the snow: a man with a mug outside his tent, and a small fire */
cast_(4);
(function(){ var x=1040,y=climb(1040)+5; put('near',x-60,fl([[x-50,y],[x-54,y-28],[x-46,y-54],[x+24,y-54],[x+30,y-28],[x+24,y]],'#a06a42',{w:3.6})+fl(ell(x-46,y-27,9,26),'#e9c79a',{c:1,w:3})+ld('M'+(x-28)+' '+(y-36)+'h34M'+(x-24)+' '+(y-18)+'h24',{w:2.2})); side(x,{fit:'camp',pose:seat_([22,8],[18,14],{head:4}),y:y+1,h:226,prop:chai});
 var f=x+88,z=climb(f)+6; put('near',f-20,fl([[f-15,z-4],[f-18,z-20],[f-8,z-32],[f-4,z-52],[f+8,z-34],[f+16,z-22],[f+14,z-4]],'#ff7a3d',{c:1,w:3})+fl([[f-7,z-4],[f-8,z-14],[f,z-28],[f+7,z-14],[f+6,z-4]],'#ffc52e',{c:1,w:2.2})+ld('M'+(f-26)+' '+(z+2)+'L'+(f+24)+' '+(z-7)+'M'+(f-22)+' '+(z-8)+'L'+(f+27)+' '+(z+2),{w:6})); })();
/* the hoardings: Invesco and Kotak over the sea, then ICICI Ozone, Shapoorji and Kingdom over the bay */
cast_(2); board(940,558); board(1680,558); cast_(5); board(200,558); board(920,558); board(1640,558);
folk(1560,{fit:'pal',h:216,grin:1,look:1}); folk(838,{fit:'mate',h:214,look:-1}); 
/* Marine Drive: roasted corn, and two people who came for the sunset too */
cast_(5); now.dx=2250;
put('mid',520,cart(560,{t:'भुट्टा',z:27,c:'#e5604a',r:'#ffc52e',r2:'#fffdf8',who:{fit:'lassi',look:1,l:[-14,40],r:[16,34]},on:[520,540,580,602].map(function(x){ return fl([[x-10,GY-100],[x-8,GY-112],[x+8,GY-120],[x+14,GY-116],[x+6,GY-101]],'#ffc52e',{c:1,w:2.4})+L([[x-8,GY-103],[x-16,GY-109]],{w:4,s:'#2c8a76'}); }).join('')}));
folk(660,{fit:'pal',look:-1,l:[-8,4],r:[26,48],grin:1,hold:function(q){ return '<path d="M'+(q.l[0]-11)+' '+(q.l[1]-4)+'l20-9q5 5 0 9l-18 7Z" fill="#ffc52e" stroke="'+INK+'" stroke-width="2.4"/>'; }}); folk(730,{fit:'kid',h:150,look:-1});
side(1176,{fit:'her',pose:seat_([12,30],[18,26],{head:-4}),y:GY-10,h:230}); now.dx=0;

REG=null;
/* the ones who walk: where they start, which way, how fast, how tall */
var WALK_=[
 
 {f:'dabba',x:X_(1180),d:1,v:84,h:226,p:function(c){ var p=c.H(0,8),x=p[0],y=p[1],i; c.stroke('M'+n(x-7)+' '+n(y+9)+'V'+n(y+1)+'h14v8',c.thin*1.2); for(i=0;i<3;i++){ var b=[[x-9,y+9+i*11],[x+9,y+9+i*11],[x+9,y+19+i*11],[x-9,y+19+i*11]]; c.part(poly(b),i%2?'#e6e1ea':'#cfc9d6',c.pen(b.concat([b[0]]),[],1)); } }},
 {f:'hiker',x:X_(2760),d:-1,v:70,h:228,pack:1},
 {f:'school',x:X_(3420),d:-1,v:88,h:156,pack:1},{f:'school2',x:X_(3482),d:-1,v:88,h:148,pack:1},
 {f:'raincoat',x:X_(4860),d:-1,v:66,h:222,p:brolly,arm:'brolly'},
 
 {f:'trek1',x:X_(8120),d:-1,v:62,h:226,pack:1,p:pole,arm:'pole'},
 {f:'skate',x:X_(8760),d:1,v:190,h:226,skate:1},
 {f:'jog',x:X_(9700),d:-1,v:250,h:226,run:1}];
