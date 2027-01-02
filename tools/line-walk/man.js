/* The man and everyone he meets: one bold unbroken line, flat colour, thick dark hair. */
var R=Math.PI/180, INK='#17151a', SKIN='#c98a5c', SKIN2='#b57648', HAIR='#17151a', SEP='rgba(23,21,26,.4)', SUN='#ffc52e';
function n(v){ return (+v).toFixed(1); }
function lerp(a,b,t){ return a+(b-a)*t; }
function mixp(p,q,t){ return [lerp(p[0],q[0],t),lerp(p[1],q[1],t)]; }
function at(p,l,a){ return [p[0]+l*Math.sin(a*R),p[1]+l*Math.cos(a*R)]; }
/* points → one smooth curve */
function curve(p,closed){ var m=p.length,d='M'+n(p[0][0])+' '+n(p[0][1]),e=closed?m:m-1; for(var i=0;i<e;i++){ var a=closed?p[(i-1+m)%m]:p[Math.max(0,i-1)],b=p[i],c=p[(i+1)%m],q=closed?p[(i+2)%m]:p[Math.min(m-1,i+2)]; d+='C'+n(b[0]+(c[0]-a[0])/6)+' '+n(b[1]+(c[1]-a[1])/6)+' '+n(c[0]-(q[0]-b[0])/6)+' '+n(c[1]-(q[1]-b[1])/6)+' '+n(c[0])+' '+n(c[1]); } return d+(closed?'Z':''); }
function dense(p,k){ var o=[],m=p.length; k=k||5; for(var i=0;i<m-1;i++){ var a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],q=p[Math.min(m-1,i+2)]; for(var j=0;j<k;j++){ var t=j/k,t2=t*t,t3=t2*t; o.push([.5*(2*b[0]+(c[0]-a[0])*t+(2*a[0]-5*b[0]+4*c[0]-q[0])*t2+(3*b[0]-a[0]-3*c[0]+q[0])*t3),.5*(2*b[1]+(c[1]-a[1])*t+(2*a[1]-5*b[1]+4*c[1]-q[1])*t2+(3*b[1]-a[1]-3*c[1]+q[1])*t3)]); } } o.push(p[m-1]); return o; }
/* a line that lifts off the paper where the gaps are: [from,to] along its length, 0 to 1 */
function pen(p,gaps,raw){ var q=raw?p:dense(p),L=[0],i; for(i=1;i<q.length;i++) L.push(L[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1])); var T=L[L.length-1]||1,cuts=[0]; (gaps||[]).forEach(function(g){ cuts.push(g[0],g[1]); }); cuts.push(1); var d='';
 function pt(u){ var l=u*T; for(var j=1;j<L.length-1&&L[j]<l;j++); var s=L[j]-L[j-1]||1; return mixp(q[j-1],q[j],(l-L[j-1])/s); }
 for(i=0;i<cuts.length;i+=2){ var a=cuts[i],b=cuts[i+1]; if(b-a<.01) continue; var s=pt(a); d+='M'+n(s[0])+' '+n(s[1]); for(var j=1;j<q.length-1;j++) if(L[j]>a*T+.3&&L[j]<b*T-.3) d+='L'+n(q[j][0])+' '+n(q[j][1]); var e=pt(b); d+='L'+n(e[0])+' '+n(e[1]); } return d; }
/* a limb: one soft bend, with its own front and back width */
function limb(a,k,b,wf,wb,from,to){ var m1=mixp(a,k,.55),m2=mixp(k,b,.45),kk=mixp(k,mixp(m1,m2,.5),.34),c=dense([a,m1,kk,m2,b],4),N=c.length,f=[],r=[],i; from=from||0; to=to==null?1:to;
 for(i=0;i<N;i++){ var t=i/(N-1); if(t<from-.001||t>to+.001) continue; var p=c[Math.max(0,i-1)],q=c[Math.min(N-1,i+1)],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,nx=dy/l,ny=-dx/l,u=(t-from)/(to-from||1); f.push([c[i][0]+nx*wf(u),c[i][1]+ny*wf(u)]); r.push([c[i][0]-nx*wb(u),c[i][1]-ny*wb(u)]); } return {f:f,b:r,c:c}; }
function shape(l){ var p=l.f.concat(l.b.slice().reverse()); return 'M'+p.map(function(q){ return n(q[0])+' '+n(q[1]); }).join('L')+'Z'; }
function keys(a){ return function(t){ for(var i=1;i<a.length-1&&a[i][0]<t;i++); var p=a[i-1],q=a[i],u=(t-p[0])/(q[0]-p[0]); u=u*u*(3-2*u); return lerp(p[1],q[1],u); }; }

/* ── what everyone wears ──
   sl sleeve · leg wide, shorts, lungi, half (a lungi folded up), saree · hair see HAIR_ · everything flat, one shade darker at the back */
var PATS='<pattern id="p-leaf" width="17" height="19" patternUnits="userSpaceOnUse" patternTransform="rotate(14)"><rect width="17" height="19" fill="#1f8f74"/><path d="M2 8q4-6 9-3-3 6-9 3z" fill="#ffe08a"/><path d="M10 17q0-5 6-6-.5 6-6 6z" fill="#fff6e2"/><path d="M4 15.500q1.500-1.500 3 0" stroke="#0d4f43" stroke-width="1.300" fill="none" stroke-linecap="round"/><circle cx="14" cy="3" r="1.300" fill="#ff8a5c"/></pattern>'+
'<pattern id="p-block" width="13" height="13" patternUnits="userSpaceOnUse"><rect width="13" height="13" fill="#2456d6"/><path d="M3.200 .6l2.600 2.800-2.600 2.800-2.600-2.800z" fill="#fff"/><path d="M9.700 7.100l2.600 2.800-2.600 2.800-2.600-2.800z" fill="#fff"/><circle cx="9.700" cy="3.400" r="1.150" fill="#ffc52e"/><circle cx="3.200" cy="9.900" r="1.150" fill="#ffc52e"/></pattern>'+
'<pattern id="p-eve" width="22" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(-10)"><rect width="22" height="20" fill="#f2694a"/><path d="M2 8c0-4 4-6 7-3 3-3 7-1 7 3-3 5-11 5-14 0z" fill="#ffe3c2"/><circle cx="18" cy="16" r="2" fill="#ffc52e"/><path d="M4 17q2-2 5 0" stroke="#7a2338" stroke-width="1.500" fill="none" stroke-linecap="round"/></pattern>'+
'<pattern id="p-lungi" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-3)"><rect width="18" height="18" fill="#fff6e6"/><path d="M0 4.500h18M4.500 0v18" stroke="#3f7bd0" stroke-width="5" opacity=".5"/><path d="M0 12.500h18M12.500 0v18" stroke="#d9503f" stroke-width="1.500"/></pattern>'+
'<pattern id="p-tee" width="10" height="9" patternUnits="userSpaceOnUse"><rect width="10" height="9" fill="#fffdf8"/><path d="M0 4.500h10" stroke="#2456d6" stroke-width="2"/></pattern>';
var S1={skin:'#c98a5c',skin2:'#b0744a'},S2={skin:'#a86a42',skin2:'#8f5734'},S3={skin:'#dfa77a',skin2:'#c78f63'},S4={skin:'#8d5636',skin2:'#74442a'};
function who(s,o){ for(var k in s) if(o[k]==null) o[k]=s[k]; return o; }
var FIT={
 city:who(S1,{watch:1,top:'#2c4270',td:'#21335a',open:1,tee:'#fffdf8',collar:1,sl:'short',leg:'wide',bc:'#d9b98c',bd:'#b9966a',shoe:'#fffdf8',sole:'#cfc9bf'}),
 south:who(S1,{watch:1,top:'url(#p-leaf)',open:1,tee:'#fffdf8',collar:1,sl:'short',leg:'lungi',bc:'url(#p-lungi)',shoe:'#8a5433',sandal:1}),
 rain:who(S1,{watch:1,top:'url(#p-leaf)',open:1,tee:'#fffdf8',collar:1,sl:'short',leg:'half',bc:'url(#p-lungi)',shoe:'#8a5433',sandal:1}),
 block:who(S1,{watch:1,top:'url(#p-block)',collar:1,sl:'short',leg:'wide',bc:'#efe2c4',bd:'#cdbb93',shoe:'#a8502f',sole:'#fffdf8'}),
 snow:who(S1,{top:'#ee5a32',td:'#c9421f',puff:1,sl:'long',leg:'wide',slim:1,bc:'#33456f',bd:'#24345a',shoe:'#a8733f',boot:1,hat:'beanie',cap:'#ffc52e',scarf:'#3f8f7c',glove:'#24345a'}),
 eve:who(S1,{watch:1,top:'url(#p-eve)',open:1,tee:'#fffdf8',collar:1,sl:'short',leg:'wide',bc:'#f3ead6',bd:'#cdbf9f',shoe:'#fffdf8',sole:'#cfc9bf'}),
 /* who gives him a lift */
 rider:who(S1,{top:'#6f9bd1',td:'#5580b6',collar:1,sl:'long',leg:'wide',slim:1,bc:'#4a4656',bd:'#35323f',shoe:'#7a4f30',boot:1,hat:'helmet',cap:'#e5493f',beard:'#2b1d18'}),
 scooty:who(S3,{top:'#d9406a',td:'#b52d54',sl:'short',leg:'wide',slim:1,bc:'#fff3cf',bd:'#dccb9a',shoe:'#8a5433',sandal:1,hat:'helmet',cap:'#ffc52e',braid:1}),
 kaka:who(S2,{top:'#fffdf8',td:'#e2dccf',collar:1,sl:'short',leg:'wide',bc:'#c9b08a',bd:'#a68c64',shoe:'#8a5433',sandal:1,hat:'topi',hc:'#d8d3cf',tash:'#f1ece6'}),
 autod:who(S1,{top:'#c9a66b',td:'#a98750',collar:1,sl:'short',leg:'wide',bc:'#8a7350',bd:'#6a563a',shoe:'#8a5433',sandal:1,hair:'side',tash:'#17151a'}),
 /* people on the way */
 office:who(S3,{top:'#f2b134',td:'#cf9020',sl:'long',leg:'wide',bc:'#5b88c4',bd:'#4470aa',shoe:'#fffdf8',hair:'long',shades:1}),
 dabba:who(S2,{top:'#fffdf8',td:'#e2dccf',collar:1,sl:'short',leg:'wide',slim:.6,bc:'#e9e2d2',bd:'#c9bfa6',shoe:'#8a5433',sandal:1,hat:'topi',tash:'#17151a'}),
 clerk:who(S2,{top:'#a9cdf0',td:'#84addb',collar:1,sl:'short',leg:'wide',slim:.6,bc:'#4a4656',bd:'#35323f',shoe:'#17151a',hair:'side',specs:1}),
 student:who(S3,{top:'#e5604a',td:'#c04630',sl:'short',leg:'wide',bc:'#4f6fb0',bd:'#3c5791',shoe:'#fffdf8',hair:'bun'}),
 hiker:who(S3,{top:'#8a9a5b',td:'#6d7d42',collar:1,sl:'long',leg:'shorts',bc:'#c9b08a',bd:'#a68c64',sock:'#e5493f',shoe:'#7a4f30',boot:1,hat:'bucket',cap:'#e5a23f',beard:'#6a3a22',packc:'#3f7bd0'}),
 school:who(S1,{top:'#fffdf8',td:'#e2dccf',collar:1,sl:'short',leg:'shorts',bc:'#2f4f8f',bd:'#213b70',sock:'#fffdf8',shoe:'#17151a',hair:'side',packc:'#e5493f'}),
 school2:who(S2,{top:'#fffdf8',td:'#e2dccf',collar:1,sl:'short',leg:'half',bc:'#2f4f8f',sock:'#fffdf8',shoe:'#17151a',hair:'plaits',packc:'#3f9a7a'}),
 raincoat:who(S3,{top:'#ffc52e',td:'#dca010',sl:'long',leg:'wide',slim:1,bc:'#2f8f7c',bd:'#216b5d',shoe:'#e5493f',boot:1,hair:'long'}),
 fisher:who(S4,{top:'#7fb0d8',td:'#5f92bd',sl:'short',leg:'half',bc:'#f2e6c8',shoe:'#8a5433',sandal:1,hat:'cloth',cap:'#e5604a',beard:'#ece7e2'}),
 raja:who(S2,{top:'#fffdf8',td:'#e2dccf',sl:'long',leg:'wide',bc:'#fff3e0',bd:'#d8c6a0',shoe:'#a8502f',hat:'turban',cap:'#e5493f',tash:'#17151a'}),
 tour:who({skin:'#eebd9a',skin2:'#d49c76'},{top:'#3f9a7a',td:'#2c7a5f',sl:'short',leg:'shorts',bc:'#fff3cf',bd:'#dccb9a',sock:'#fffdf8',shoe:'#e5493f',hair:'bun',hc:'#8a4a2a',shades:1}),
 camp:who(S3,{top:'#3f6fb5',td:'#2c5491',sl:'long',puff:1,leg:'wide',bc:'#7c6a58',bd:'#5d4e3f',shoe:'#4a3a30',boot:1,hat:'beanie',cap:'#e5793f',beard:'#4a2f20'}),
 trek1:who(S1,{top:'#8d6bc9',td:'#6f4fab',puff:1,sl:'long',leg:'wide',slim:1,bc:'#3d3a46',bd:'#2b2933',shoe:'#7a4f30',boot:1,hat:'beanie',cap:'#3f9a7a',glove:'#2b2933',packc:'#e5493f'}),
 trek2:who(S3,{top:'#3f9a7a',td:'#2c7a5f',puff:1,sl:'long',leg:'wide',slim:1,bc:'#4f6fb0',bd:'#3c5791',shoe:'#7a4f30',boot:1,hair:'long',glove:'#e5493f',scarf:'#f28f6a',packc:'#ffb07a'}),
 jog:who(S4,{top:'#a2e8b0',td:'#79c78a',sl:'short',leg:'shorts',bc:'#4a4656',bd:'#35323f',sock:'#fffdf8',shoe:'#ff7a3d',hair:'curls',phones:'#e5493f'}),
 skate:who(S3,{top:'#3f6fb5',td:'#2c5491',sl:'short',leg:'wide',bc:'#c9b08a',bd:'#a68c64',shoe:'#fffdf8',hat:'cap',cap:'#e5493f',beard:'#4a2f20'}),
 her:who(S3,{top:'#f28f6a',td:'#d06a45',sl:'short',leg:'wide',bc:'#8d6bc9',bd:'#6f4fab',shoe:'#8a5433',sandal:1,hair:'long'}),
 his:who(S2,{top:'#3f9a7a',td:'#2c7a5f',collar:1,sl:'short',leg:'wide',bc:'#e9e2d2',bd:'#c9bfa6',shoe:'#fffdf8',hair:'curls',beard:'#17151a'})};
FIT.chaiw=who(S2,{top:'#fff3cf',td:'#dccb9a',sl:'short',leg:'wide',bc:'#4f6fb0',bd:'#3c5791',shoe:'#8a5433',sandal:1,hair:'curls',tash:'#17151a',apron:'#e5604a'});
FIT.kirana=who(S1,{top:'#8fbf9a',td:'#6fa27b',collar:1,sl:'short',leg:'wide',bc:'#4a4656',bd:'#35323f',shoe:'#8a5433',sandal:1,hair:'side',specs:1,w:3});
FIT.aunty=who(S2,{top:'#e5a23f',td:'#c4842a',sl:'short',leg:'saree',bc:'#c2386b',pallu:'#c2386b',edge:'#ffc52e',shoe:'#8a5433',sandal:1,hair:'bun',bindi:1,w:2});
FIT.didi=who(S3,{top:'#3f9a7a',td:'#2c7a5f',sl:'short',leg:'saree',bc:'#f2b134',pallu:'#f2b134',edge:'#d9303c',shoe:'#8a5433',sandal:1,hair:'bun',bindi:1});
FIT.lassi=who(S2,{top:'#fffdf8',td:'#e2dccf',collar:1,sl:'short',leg:'wide',bc:'#8a7350',bd:'#6a563a',shoe:'#8a5433',sandal:1,hat:'turban',cap:'#f2b134',tash:'#17151a',apron:'#3f7bd0'});
FIT.pahadi=who(S3,{top:'#7a4f8f',td:'#5f3a73',sl:'long',leg:'wide',bc:'#4a4656',bd:'#35323f',shoe:'#4a3a30',boot:1,hat:'topi',cap:'#3f9a7a',beard:'#ece7e2'});
FIT.irani=who(S3,{top:'#fffdf8',td:'#dfe3f2',collar:1,sl:'long',leg:'wide',bc:'#4a4656',bd:'#35323f',shoe:'#17151a',hair:'side',specs:1,tash:'#4a4656',hc:'#8a8592',apron:'#c2386b'});
FIT.mate=who(S1,{top:'#ffc52e',td:'#dca010',sl:'short',leg:'shorts',bc:'#4f6fb0',bd:'#3c5791',sock:'#fffdf8',shoe:'#e5493f',hair:'curls',specs:1});
FIT.pal=who(S3,{top:'#fffdf8',td:'#e2dccf',sl:'short',leg:'wide',bc:'#4f7fbf',bd:'#3c68a4',shoe:'#17151a',hair:'long'});
FIT.kid=who(S2,{top:'#3f7bd0',td:'#2c62b0',sl:'short',leg:'shorts',bc:'#e5604a',bd:'#c04630',shoe:'#8a5433',sandal:1,hair:'side',w:1});
FIT.picker=who(S2,{top:'#d9406a',td:'#b52d54',sl:'short',leg:'lungi',bc:'#f5b3c4',shoe:'#8a5433',sandal:1,hat:'cloth',cap:'#fff3cf'});

/* ── how he stands and walks ──
   a pose is 18 numbers: near foot x,y,tilt · far foot x,y,tilt · hip x,y · lean · near arm, forearm · far arm, forearm · head · twist · cloth · pack · seat */
function foot(k){ return function(p){ p=(p%1+1)%1; for(var i=1;i<k.length-1&&k[i][0]<p;i++); var a=k[Math.max(0,i-2)],b=k[i-1],c=k[i],d=k[Math.min(k.length-1,i+1)],u=(p-b[0])/(c[0]-b[0]); return [1,2,3].map(function(j){ var m1=i>1?(c[j]-a[j])/(c[0]-a[0]):(c[j]-k[k.length-2][j])/(c[0]+1-k[k.length-2][0]),m2=i<k.length-1?(d[j]-b[j])/(d[0]-b[0]):(k[1][j]-b[j])/(1+k[1][0]-b[0]),h=c[0]-b[0],u2=u*u,u3=u2*u; return (2*u3-3*u2+1)*b[j]+(u3-2*u2+u)*h*m1+(-2*u3+3*u2)*c[j]+(u3-u2)*h*m2; }); }; }
var WALK=foot([[0,44,11,24],[.09,29,7,2],[.2,13,7,0],[.32,-5,7,0],[.43,-19,11,-18],[.53,-32,21,-44],[.61,-39,31,-64],[.71,-29,38,-66],[.81,0,29,-34],[.91,31,17,6],[1,44,11,24]]),
 RUN=foot([[0,34,9,10],[.1,2,7,0],[.2,-27,13,-26],[.33,-58,36,-72],[.45,-62,62,-98],[.6,-24,68,-84],[.74,26,50,-34],[.88,50,25,8],[1,34,9,10]]);
function gait(ph,run,ease){ /* run 0..1, ease 0..1 = how relaxed the step is */
 var k=lerp(1,.66,ease||0),p=(ph%1+1)%1,a=WALK(p),b=WALK(p+.5),c=Math.cos(2*Math.PI*p),c2=Math.cos(4*Math.PI*p),s2=Math.sin(4*Math.PI*p+.6);
 var w=[a[0]*k,7+(a[1]-7)*lerp(1,.72,ease||0),a[2]*k, b[0]*k,7+(b[1]-7)*lerp(1,.72,ease||0),b[2]*k, 0,lerp(101,104,ease||0)-2.600*c2, lerp(4,1,ease||0), -27*k*c+2,-27*k*c+20-10*c, 27*k*c+2,27*k*c+20+10*c, 1.200*c2, -3.600*k*c, 2.400*s2, 1.300*s2, 0];
 if(!run) return w; a=RUN(p); b=RUN(p+.5); var f=Math.cos(4*Math.PI*(p-.42)), q=[a[0],a[1],a[2],b[0],b[1],b[2],0,95+5*f,15,-46*c-4,-46*c+78-16*c,46*c-4,46*c+78+16*c,-3+1.500*f,-5*c,5*Math.sin(4*Math.PI*p),3.500*Math.sin(4*Math.PI*p+1),0];
 return w.map(function(v,i){ return lerp(v,q[i],run); }); }
var STRIDE=[104,150,330]; /* how far one full cycle carries him: stroll, walk, run */
var STAND=[7,7,0,-8,7,0,0,105,0,-4,10,3,13,0,0,0,0,0], SIT=[44,10,16,33,7,0,0,56,2,34,74,-26,-8,-4,0,0,0,1];
function pose(o,base){ var v=(base||STAND).slice(); for(var k in o) v[{nx:0,ny:1,np:2,fx:3,fy:4,fp:5,hx:6,hy:7,lean:8,a:9,b:10,c:11,d:12,head:13,tw:14,sw:15,bp:16}[k]]=o[k]; return v; }
var UP=28.500,FO=25.500,TH=51,SH=48;
function reach(t){ /* hand target from the shoulder → two arm angles, elbow behind */ var d=Math.min(UP+FO-.4,Math.max(8,Math.hypot(t[0],t[1]))),A=Math.acos(Math.max(-1,Math.min(1,(UP*UP+d*d-FO*FO)/(2*UP*d))))/R,a=Math.atan2(t[0],t[1])/R-A,e=at([0,0],UP,a); return [a,Math.atan2(t[0]-e[0],t[1]-e[1])/R]; }

/* ── the figure ──
   200 units tall, feet at y 0, facing right. Every part is a flat shape inside one bold, unbroken line. */
var REG=null; /* while the places are drawn: everyone in them, so they can dance later */
function reg_(kind,o,art){ if(!REG) return art; REG.push({k:kind,o:o,x:now.x+now.dx+o.x}); return '<g data-p="'+(REG.length-1)+'">'+art+'</g>'; }
function man(o){ var art=man_(o); return reg_('m',o,art); }
function facing(o){ var art=facing_(o); return reg_('f',o,art); }
function man_(o){
 var f=typeof o.fit==='string'?FIT[o.fit]:o.fit,SKIN=f.skin,SKIN2=f.skin2,HC=f.hc||HAIR,v=o.pose||STAND,h=o.h||200,k=h/200,S='',B='',FACE=0,line=(o.lw||Math.max(3,Math.min(4.3,1.3+h*.0125)))/k,thin=line*.62;
 var hip=[v[6],-v[7]],ln=v[8];
 function T(p){ var a=ln*R,x=p[0],y=p[1]; return [hip[0]+x*Math.cos(a)-y*Math.sin(a),hip[1]+x*Math.sin(a)+y*Math.cos(a)]; }
 /* the ink goes behind everything, so it only shows round the outside. Inside, a part ends in a soft thin edge */
 function out(d){ B+='<path d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="'+n(line*1.9)+'" stroke-linejoin="round"/>'; }
 function put(d,col,w){ if(!col){ S+='<path d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="'+n(line)+'" stroke-linecap="round"/>'; return; } out(d); S+='<path'+(col===INK?'':' class="c"')+' d="'+d+'" fill="'+col+'" stroke="'+SEP+'" stroke-width="'+n(thin*.62)+'" stroke-linejoin="round"/>'; }
 function fill(d,c){ S+='<path'+(c===INK?'':' class="c"')+' d="'+d+'" fill="'+c+'"/>'; }
 function pline(d,w,c){ S+='<path d="'+d+'" class="l" stroke-width="'+n(w||thin)+'"'+(c?' style="stroke:'+c+'"':'')+'/>'; }
 function stroke(d,w,c){ if(!d) return; if(c||FACE) pline(d,w,c); else pline(d,w>line*1.6?w*.66:thin*.62,SEP); }
 function part(d,col,lines,fine){ fill(d,col); if(lines) pline(lines,line); if(fine) pline(fine,thin); } /* for the things he holds */
 function tone(l,a,b,i0,i1,c){ var A=[],B=[],i; for(i=i0;i<=i1;i++){ A.push(mixp(l.b[i],l.f[i],a)); B.unshift(mixp(l.b[i],l.f[i],b)); } fill(poly(A.concat(B)),c); }
 var ctx=function(W,H){ return {W:W,H:H,part:part,stroke:pline,pen:pen,fill:fill,line:line,thin:thin}; };
 function knee(H,A){ var dx=A[0]-H[0],dy=A[1]-H[1],d=Math.hypot(dx,dy),r=Math.min(.997,d/(TH+SH)),s=Math.max(0,Math.min(1,(r-.82)/.11)),r2=r+(.988-r)*s*s*(3-2*s)*.8,th=d/r2*TH/(TH+SH),sh=d/r2-th,B=Math.acos(Math.max(-1,Math.min(1,(th*th+d*d-sh*sh)/(2*th*d))))/R; return at(H,th,Math.atan2(dx,dy)/R+B); }

 function shoe(A,tilt,far){ var a=-tilt*R,c=Math.cos(a),s=Math.sin(a),z=1.16; function Q(x,y){ x*=z; y=(y-7)*z+7; return [A[0]+x*c-y*s,A[1]+x*s+y*c]; } function M(l){ return l.map(function(q){ return Q(q[0],q[1]); }); }
  if(f.sandal){ put(curve(M([[-5.5,-5],[-7.5,2],[-6,5.5],[5,5.5],[16,5.8],[18,3],[12,0],[5.5,-4]]),true),far?SKIN2:SKIN); put(poly(M([[-8,5.2],[18.5,5.2],[18.5,8],[-8,8]])),f.shoe,thin); stroke(pen(M([[2.5,-3],[8,2],[9,5]])),line*1.1,f.shoe); stroke(pen(M([[13,1],[14,5]])),thin); return; }
  var up=f.boot?[[-7,-15],[-7.5,-2],[-8.5,5],[5,5.5],[19,5.5],[20,1],[14.5,-3],[8,-6],[7.5,-15]]:[[-6.5,-7],[-8,0],[-8.5,5],[5,5.5],[20,5.5],[21,1.5],[15,-1.5],[9,-5],[6,-8]];
  put(curve(M(up),true),f.shoe); put(poly(M([[-9.5,4.3],[20.8,4.3],[20.3,8],[-9,8]])),f.sole||(f.shoe==='#17151a'?'#4a4656':'#fffdf8'),thin); stroke(pen(M([[7.5,-3.2],[10.5,.6]]))+pen(M([[11,-1.8],[14,1.6]]))+(f.boot?pen(M([[4,-6.5],[8.5,-7]])):'')); }

 function leg(A,tilt,far){ var K=knee(hip,A),sk=far?SKIN2:SKIN,bent=Math.max(0,1-Math.hypot(A[0]-hip[0],A[1]-hip[1])/93);
  if(f.leg==='wide'){ shoe(A,tilt,far); var w=f.slim?2.2*f.slim:0,drag=v[15]*.6,L=limb(hip,K,[A[0]-Math.sin(tilt*R)*2,A[1]-(f.boot?8:1.5)],keys([[0,13],[.5,13.5-w],[1,12.5-w*1.5]]),keys([[0,16.5],[.5,13.5-w],[1,15.5-w*1.6]])),N=L.f.length-1; L.b[N]=[L.b[N][0]-drag,L.b[N][1]];
   var hem=[(L.b[N][0]+L.f[N][0])/2,(L.b[N][1]+L.f[N][1])/2+2.6],d='M'+L.f.map(function(q){ return n(q[0])+' '+n(q[1]); }).join('L')+'Q'+n(hem[0])+' '+n(hem[1])+' '+n(L.b[N][0])+' '+n(L.b[N][1])+'L'+L.b.slice().reverse().map(function(q){ return n(q[0])+' '+n(q[1]); }).join('L')+'Z';
   put(d,far?f.bd:f.bc); if(!far){ tone(L,.045,.3,3,N-1,f.bd); stroke(pen(L.b,[],1),line); }
   stroke((bent>.34?'':bent>.06?pen([mixp(L.b[8],L.f[7],.06),mixp(L.b[8],L.f[7],.5)])+pen([mixp(L.b[9],L.f[9],.06),mixp(L.b[9],L.f[8],.34)]):pen([mixp(L.f[7],L.b[7],.06),mixp(L.f[8],L.b[8],.36)]))+pen([mixp(L.f[N-1],L.b[N-1],.05),mixp(L.f[N-2],L.b[N-2],.45)])+(far?'':pen([mixp(L.b[N-1],L.f[N-1],.06),mixp(L.b[N-2],L.f[N-2],.3)]))); return; }
  var B=limb(hip,K,A,keys([[0,10],[.5,7.6],[.72,6.4],[1,4.6]]),keys([[0,10],[.48,6.4],[.68,8.6],[1,4.8]])),M=B.f.length-1; put(shape(B),sk); stroke(pen([mixp(B.f[8],B.b[8],.1),mixp(B.f[9],B.b[9],.34)]));
  if(f.sock){ var g={f:B.f.slice(M-5),b:B.b.slice(M-5)}; g={f:g.f.map(function(q,i){ return mixp(q,g.b[i],-.12); }),b:g.b.map(function(q,i){ return mixp(q,g.f[i],-.12); })}; put(shape(g),f.sock); stroke(pen([mixp(g.b[1],g.f[1],.1),mixp(g.b[1],g.f[1],.9)])); }
  shoe(A,tilt,far);
  if(f.leg==='shorts'){ var L2=limb(hip,K,A,keys([[0,13.5],[1,15.5]]),keys([[0,16.5],[1,17]]),0,.52),q=L2.f.length-1; L2.b[q][0]-=v[15]*.5; put(shape(L2),far?f.bd:f.bc); if(!far){ tone(L2,.05,.3,1,q,f.bd); stroke(pen(L2.b,[],1),line); } stroke(pen([mixp(L2.b[q-1],L2.f[q-1],.07),mixp(L2.b[q-1],L2.f[q-1],.93)])+pen([mixp(L2.f[q-3],L2.b[q-3],.1),mixp(L2.f[q-2],L2.b[q-2],.45)])); } }

 function sleeve(L,sh,a,far,i1){ /* round at the shoulder, and no line where it meets the body */ var N=L.f.length-1,cap=[at(sh,-8.5,a),mixp(L.f[0],at(sh,-5.5,a),.35),mixp(L.b[0],at(sh,-5.5,a),.35)],hem=mixp(L.f[N],L.b[N],.5),e=at(hem,2.2,Math.atan2(hem[0]-sh[0],hem[1]-sh[1])/R),d='M'+n(cap[0][0])+' '+n(cap[0][1])+'Q'+n(cap[1][0])+' '+n(cap[1][1])+' '+L.f.slice(1).map(function(q){ return n(q[0])+' '+n(q[1]); }).join('L')+'Q'+n(e[0])+' '+n(e[1])+' '+n(L.b[N][0])+' '+n(L.b[N][1])+'L'+L.b.slice(1,N).reverse().map(function(q){ return n(q[0])+' '+n(q[1]); }).join('L')+'Q'+n(cap[2][0])+' '+n(cap[2][1])+' '+n(cap[0][0])+' '+n(cap[0][1])+'Z',c=far?(f.td||f.top):f.top;
  if(far){ put(d,c); return; } out(d); fill(d,c); if(f.td) tone(L,.03,.3,1,i1,f.td); var s0=N>10?3:2; stroke(pen(L.f.slice(s0),[],1)+pen(L.b.slice(1),[],1)+'M'+n(L.f[N][0])+' '+n(L.f[N][1])+'Q'+n(e[0])+' '+n(e[1])+' '+n(L.b[N][0])+' '+n(L.b[N][1]),line); }
 function arm(sh,a,b,far){ var E=at(sh,UP,a),W=at(E,FO,b),sk=far?SKIN2:SKIN,fa=b*R,hx=Math.sin(fa),hy=Math.cos(fa),z=1.2; function H(x,y){ return [W[0]+(hx*y+hy*x)*z,W[1]+(hy*y-hx*x)*z]; }
  if(far&&o.propFar) o.propFar(ctx(W,H)); if(o.prop&&!far&&o.prop.under) o.prop(ctx(W,H),1);
  put(curve([H(-3.2,-2),H(-4.2,3.5),H(-3.4,8.5),H(0,10.8),H(3.2,9),H(4.2,4),H(3.2,-2)],true),f.glove||sk); if(!f.glove) stroke(pen([H(3.6,1.5),H(5.8,4.6),H(4.2,7.6),H(2.6,6)])+pen([H(-.6,10.4),H(-.9,6.6)]),thin);
  if(f.sl==='long'){ var L=limb(sh,E,W,keys([[0,10.5],[.5,10],[1,7]]),keys([[0,11.5],[.5,11.5],[1,7.5]])),N=L.f.length-1; sleeve(L,sh,a,far,N-1); stroke(f.puff?[4,7,10,13].map(function(i){ return pen([mixp(L.b[i],L.f[i],.05),mixp(L.b[i],L.f[i],.95)]); }).join(''):pen([mixp(L.f[8],L.b[8],.06),mixp(L.f[7],L.b[7],.5)])+pen([mixp(L.f[9],L.b[9],.06),mixp(L.f[9],L.b[9],.36)])+pen([mixp(L.b[N-2],L.f[N-2],.08),mixp(L.b[N-2],L.f[N-2],.92)]));  }
  else { var B=limb(sh,E,W,keys([[0,7],[.5,6],[1,4]]),keys([[0,7],[.5,6.2],[.7,6],[1,4]])); put(shape(B),sk);
   var X=limb(sh,E,W,keys([[0,10],[1,13]]),keys([[0,11.5],[1,13.5]]),0,.47),q=X.f.length-1; sleeve(X,sh,a,far,q); }
  if(f.watch&&!far) stroke(pen([mixp(W,H(-4.4,-2.4),1),H(4.4,-2.4)]),line*1.5);
  if(o.prop&&!far&&!o.prop.under) o.prop(ctx(W,H)); }

 var nf=[v[0],-v[1]],ff=[v[3],-v[4]],tw=v[14],sn=T([-1+tw,-48]),sf=T([7-tw,-48.5]),sw=v[15],wide=f.w||0,hemF=T([20+wide+sw*.35,10]),hemB=T([-19-wide+sw*.8,10.5+Math.abs(sw)*.2]);
 arm(sf,v[11],v[12],true);
 if(o.back) o.back({T:T,part:part,put:put,stroke:pline,pen:pen,fill:fill,line:line,thin:thin});
 if(o.far!==false) leg(ff,v[5],true);
 if(o.pack!==false){ var bp=v[16],pk=function(x,y){ return T([x,y+bp]); },pc=f.packc||SUN; put(curve([pk(-17,-62),pk(-20,-66),pk(-25,-65),pk(-27,-60)]),null); put(curve([pk(-12,-55),pk(-24,-61),pk(-37,-55),pk(-42,-36),pk(-41,-10),pk(-34,-1),pk(-14,-1)],true),pc); put(curve([pk(-22,-27),pk(-38,-28),pk(-43,-20),pk(-42,-7),pk(-34,-3),pk(-22,-4)],true),pc); stroke(pen([pk(-40,-22),pk(-24,-21.5)])+pen([pk(-39.5,-41),pk(-28,-39),pk(-18,-40)])+pen([pk(-30,-39),pk(-30,-33)])); }
 leg(nf,v[2],false);
 if(f.leg==='lungi'||f.leg==='half'){ var half=f.leg==='half',u=half?1:1.66,KN=knee(hip,nf),KF=knee(hip,ff),down=function(K,A){ return u<=1?mixp(hip,K,u):mixp(K,A,u-1); },a1=down(KN,nf),a2=down(KF,ff),lo=a1[0]<a2[0]?a1:a2,hi=a1[0]<a2[0]?a2:a1,kb=Math.min(KN[0],KF[0]),kf=Math.max(KN[0],KF[0]),yb=Math.max(a1[1],a2[1]);
  var bk=[T([-16,-2]),[Math.min(hip[0]-18.5,kb-11),(hip[1]+Math.max(KN[1],KF[1]))/2-4],[Math.min(kb-12,(lo[0]+kb)/2-12),KN[1]],[lo[0]-14-sw*.8,lo[1]-1]],fr=[T([16,-2]),[Math.max(hip[0]+17,kf*.7+9),(hip[1]+KF[1])/2-6],[Math.max(kf+11,hip[0]+15),Math.min(KN[1],KF[1])+3],[hi[0]+14,hi[1]]]; if(half){ bk=[bk[0],bk[1],bk[3]]; fr=[fr[0],fr[1],[fr[2][0]*.5+(hi[0]+15)*.5,hi[1]-2]]; }
  var bb=bk[bk.length-1],ft=fr[fr.length-1],mid=[(bb[0]+ft[0])/2,Math.max(yb,(bb[1]+ft[1])/2)+3.5]; put(curve(bk.concat([mid],fr.slice().reverse()),true),f.bc);
  var up5=function(q,d){ return [q[0],q[1]-d]; }; stroke(pen([mixp(up5(bb,8),up5(mid,8),.16),up5(mid,8),mixp(up5(ft,8),up5(mid,8),.16)]),line*1.2,f.bc.charAt(0)==='u'?'#3f7bd0':'#fff3cf');
  stroke(pen([T([5,2]),[lerp(hip[0]+8,ft[0],.4),lerp(hip[1],mid[1],.5)],[lerp(mid[0],ft[0],.45),mid[1]-3]])+pen([[lerp(hip[0],mid[0],.5)-5,lerp(hip[1],mid[1],.55)],[lerp(bb[0],mid[0],.6),mid[1]-5]])+(half?pen([T([15,6]),T([2,15]),T([-13,8])]):''),thin); }

 /* the top */
 var F=[T([8,-58]),T([17.5+wide,-47]),T([20.5+wide,-28]),T([20+wide,-8]),hemF],B2=[T([-6,-60]),T([-18-wide,-52]),T([-21.5-wide,-34]),T([-20-wide,-12]),hemB],m2=[(hemF[0]+hemB[0])/2,(hemF[1]+hemB[1])/2+2.6];
 if(f.puff){ F=[T([8,-60]),T([21,-48]),T([24,-28]),T([23.5,-10]),T([18,4])]; B2=[T([-6,-61]),T([-20,-53]),T([-24.500,-36]),T([-23.500,-12]),T([-18,4])]; m2=T([0,6.5]); }
 put(curve(F.concat([m2],B2.slice().reverse()),true),f.top);
 if(f.td) fill(curve([mixp(B2[1],F[1],.06),mixp(B2[2],F[2],.05),mixp(B2[3],F[3],.05),mixp(B2[4],F[4],.07),mixp(B2[4],F[4],.34),mixp(B2[3],F[3],.24),mixp(B2[2],F[2],.3)],true),f.td);
 if(f.puff) stroke([-44,-29,-14].map(function(y){ return pen([T([-22.5,y]),T([0,y+5]),T([22.5,y+1])]); }).join(''),thin*1.2);
 if(f.open){ var te=[T([6,-58]),T([15.5,-47]),T([18.5,-28]),[hemF[0]-2,hemF[1]-4],[lerp(hemF[0],hemB[0],.4),hemF[1]-.5],T([5,-26]),T([3,-45])]; put(curve(te,true),f.tee||'#fffdf8'); stroke(pen([F[1],F[2],F[3],F[4]]),line*1.6); stroke(pen([[lerp(hemF[0],hemB[0],.4)-3.4,hemF[1]-6],T([1.5,-27])]),thin); }
 else if(f.collar){ stroke(pen([T([10,-52]),T([14,-36]),T([14.5,-14]),T([14,8])]),thin); [-38,-25,-12].forEach(function(y){ var q=T([17,y]); S+='<circle cx="'+n(q[0])+'" cy="'+n(q[1])+'" r="1.1" fill="'+INK+'"/>'; }); }
 if(!f.puff) stroke(pen([T([-19,-12]),T([-10,-7])])+pen([T([-18,-4]),T([-11,-2])]),thin);
 if(f.apron){ var ap=[T([2,-46]),T([15,-44]),T([21.5,-22]),[hemF[0]+3,hemF[1]+4],[hemF[0]+4,hemF[1]+40],[lerp(hemF[0],hemB[0],.66),hemF[1]+42],T([-5,-6])]; put(poly(ap),f.apron); stroke(pen([T([3,-14]),T([18,-13])])+pen([T([2,-46]),T([-4,-58])]),line); }
 if(o.tote){ var tg=[T([-27,-14]),T([3,-12]),T([5,20]),T([-30,18])]; stroke(pen([T([2,-56]),T([-6,-34]),T([-20,-14])])+pen([T([6,-54]),T([1,-32]),T([-2,-13])]),line); put(poly(tg),o.tote); stroke(pen([T([-18,0]),T([-12,6]),T([-6,-2])]),thin); }

 /* neck and head */
 var hb=T([2,-57]),ha=(v[13]+ln*.3)*R,hc=Math.cos(ha),hs=Math.sin(ha),z=f.hz||1.06; function Z(x,y){ x*=z; y*=z; return [hb[0]+x*hc-y*hs,hb[1]+x*hs+y*hc]; } function ZM(l){ return l.map(function(q){ return Z(q[0],q[1]); }); } function cz(l){ return curve(ZM(l),true); } function lz(l){ return pen(ZM(l)); }
 put(curve([T([-5.5,-56]),Z(-6.5,-11),Z(6,-8),T([8.5,-54]),T([2,-50])],true),SKIN2);
 var hr=f.hat?(f.hat==='helmet'||f.hat==='cloth'||f.hat==='turban'?null:f.hair||'side'):f.hair||'wave';
 if(hr==='long') put(cz([[6,-37],[-4,-42],[-13,-37],[-17,-24],[-20-v[15]*.3,-7],[-22-v[15]*.7,11],[-12-v[15]*.5,14],[-3,2],[1,-14]]),HC); if(hr==='bun') put(cz([[-10,-37],[-18,-41],[-24,-34],[-20,-26],[-11,-27]]),HC);
 if(f.collar){ put(curve([T([-8,-62]),T([-1,-59]),T([8,-52]),T([4,-47.5]),T([-4,-51]),T([-11,-54])],true),f.top); if(!f.open) put(poly([T([8.5,-53]),T([12,-57.5]),T([15,-50]),T([11,-47.5])]),f.top,thin); }
 else if(f.scarf){ put(curve([T([-7,-58]),T([-17-sw,-50]),T([-25-sw*1.6,-35]),T([-15-sw*1.5,-32]),T([-5,-49])],true),f.scarf); put(curve([T([-10,-65]),T([2,-60]),T([12,-65]),T([14,-55]),T([2,-48]),T([-12,-54])],true),f.scarf); stroke(pen([T([-3,-59]),T([-1,-51])])+pen([T([6,-59]),T([5,-51])])); }
 else if(f.puff) put(curve([T([-10,-65]),T([2,-61]),T([11,-65]),T([12,-55]),T([2,-51]),T([-11,-55])],true),f.top); else put(curve([T([-7,-60.5]),T([1,-56]),T([9.5,-58]),T([9.5,-54.5]),T([1,-51.5]),T([-8.5,-56])],true),f.td||f.top,thin);
 /* face: one clean profile */ FACE=1;
 put(cz([[11,-35],[13.4,-28],[13.6,-24.5],[16.5,-20.5],[19.4,-16.6],[18,-14.3],[14.9,-14],[15.3,-11],[14.4,-9.2],[14.2,-6],[11,-3],[5.5,-3],[-3,-8],[-8,-15],[-9,-28],[0,-37]]),SKIN);
 fill(cz([[-7.5,-24],[-6.5,-15],[-2.5,-9],[4.500,-5],[3,-8.5],[-1,-12],[-1,-22]]),SKIN2);
 var ear=[[-4,-20.5],[0,-23.5],[3,-20],[1.6,-14.5],[-2.4,-13]];
 function hair(l){ put(cz(l),HC); } function shine(l){ stroke(l.map(lz).join(''),thin*.95,'#8a8592'); }
 var eye=Z(10.4,-20.4); if(f.shades){ put(cz([[6,-23.5],[14.6,-23.8],[15,-18.5],[11,-16],[6.5,-18]]),INK); stroke(lz([[6,-22],[0,-22.5]]),line); } else if(v[13]>9) stroke(lz([[8,-20],[10.2,-19],[12.5,-20]]),thin*1.2); else S+='<ellipse cx="'+n(eye[0])+'" cy="'+n(eye[1])+'" rx="1.55" ry="2.05" fill="'+INK+'"/>';
 if(!f.shades) stroke(lz([[7,-25.8],[10,-27.2],[13,-26]]),thin*1.5,f.hc&&f.hc!=='#d8d3cf'?f.hc:null);
 stroke(lz([[16.4,-14.6],[14.4,-15.6]]),thin); if(!f.beard&&!f.tash) stroke(lz([[9,-10.4],[11.5,-8.700],[14.3,-9.700]]),thin*1.1);
 if(f.beard){ put(cz([[-5,-19],[-1.500,-14],[4,-13.5],[9,-14.8],[14.500,-13.6],[16.400,-10],[15.5,-3],[12,4.5],[6,7],[-1,3.5],[-7,-5]]),f.beard); stroke(lz([[10,-9.5],[12.5,-8.3],[15,-9.3]]),thin*1.2,f.beard==='#ece7e2'?null:SKIN); }
 if(f.tash) put(cz([[7,-10],[9.5,-13.6],[14,-14.2],[18,-11],[14,-10.4],[10.5,-8.700]]),f.tash,f.tash==='#17151a'?1:thin);
 if(f.specs) stroke(curve(ell_(Z(11.4,-20.2),5),true)+lz([[6.4,-21],[0,-22]]),thin*1.35);
 if(hr==='wave'){ hair([[13.5,-29.5],[17.5,-34.5],[15.5,-41.5],[9.5,-43.5],[6,-48],[-1.500,-46.5],[-7,-48],[-13,-43],[-16.500,-37],[-16,-29],[-14.500,-21],[-10,-13.500],[-5.800,-15],[-4.500,-21],[-1,-22],[1,-28],[5,-32],[9.500,-31]]); fill(cz([[8,-33],[14,-31.5],[17,-28],[13.5,-29],[9.5,-30]]),HC); shine([[[-10,-40],[-4,-43.5],[2,-42.5]],[[6,-40.5],[11,-38.5]],[[-12.5,-33],[-9.5,-36.5]]]); }
 else if(hr==='side'){ hair([[14,-30],[16,-36],[11,-43],[0,-45],[-10,-41],[-14.5,-32],[-13,-20],[-9,-13.5],[-5.5,-15],[-4,-22],[0,-24],[2,-31],[8,-33]]); shine([[[-7,-37],[0,-40.500],[7,-39]]]); }
 else if(hr==='curls') hair([[14,-31],[18.500,-36],[15,-42],[11,-49],[3,-48],[-4,-51.500],[-10,-46],[-17.500,-44],[-17.500,-35],[-21,-28],[-16,-21],[-14,-14],[-8,-13.500],[-5,-20],[-1,-22],[1,-29],[6,-33],[10,-31]]);
 else if(hr==='long'){ hair([[14,-29],[16.5,-36],[10,-44],[-2,-46],[-12,-40],[-15.5,-28],[-14,-12],[-8,0],[-3,-6],[-4,-16],[-1,-23],[2,-31],[8,-34]]); shine([[[-9,-37],[-1,-41.500],[7,-39.500]]]); }
 else if(hr==='bun'||hr==='plaits'){ hair([[13.5,-30],[15,-36],[9,-43],[-2,-44.5],[-11.5,-39],[-14,-28],[-12,-18],[-8,-15],[-4,-21],[0,-24],[3,-32],[9,-34]]); if(hr==='plaits'){ put(cz([[-11,-18],[-17,-8],[-19,6],[-14,8],[-11,-4],[-7,-14]]),HC); put(cz([[-20,2],[-11,3],[-12,8],[-20,7]]),'#e5493f',thin); } }
 put(cz(ear),SKIN); stroke(lz([[-1.500,-19.5],[1,-19],[0,-16]]),thin);
 if(f.hat==='helmet'){ put(cz([[-10,-6],[-15,-15],[-16,-29],[-10,-42],[2,-47.5],[14,-43],[19,-32],[17,-28],[8,-29],[5,-24],[4.5,-14],[1.5,-6]]),f.cap); stroke(lz([[-14,-31],[-3,-34],[9,-33],[17.5,-33]])+lz([[-13,-35.5],[-3,-38.5],[8,-38],[16,-37.5]])+lz([[2,-7],[7.5,-2.5],[11.5,-4]]),thin*1.2); if(f.braid) put(cz([[-10,-8],[-16,0],[-21,13],[-17,24],[-12,22],[-12,10],[-6,-3]]),HC); }
 else if(f.hat==='turban'){ put(cz([[-12,-25],[-20,-14],[-22,0],[-14,1],[-10,-12],[-6,-22]]),f.cap); put(cz([[-14,-22],[-18,-34],[-12,-47],[1,-52],[15,-46],[19.5,-35],[15.5,-28],[4,-31],[-5,-26]]),f.cap); stroke(lz([[-15,-28],[-2,-35],[10,-48]])+lz([[-10,-24],[3,-33],[17,-41]])+lz([[-16,-36],[-7,-41],[1,-50]]),thin*1.2); }
 else if(f.hat==='topi'){ put(cz([[-14,-29],[-11,-43],[2,-46.5],[13,-42],[16.5,-31],[2,-32.5]]),f.cap||'#fffdf8'); stroke(lz([[-11.5,-37],[2,-40],[14.5,-37]])); }
 else if(f.hat==='beanie'){ put(cz([[-13,-27],[-13,-39],[-4,-48],[7,-47],[15,-39],[15.5,-28],[2,-28]]),f.cap); stroke(lz([[-5,-35],[-4,-44]])+lz([[3,-35],[3.5,-45]])+lz([[10,-35],[9,-43]])); put(cz([[-14.5,-34],[1,-33.5],[17,-35.5],[17.5,-27.5],[1,-25],[-14.5,-26.5]]),f.cap); stroke(lz([[-9,-32],[-9,-28]])+lz([[-3,-32],[-3,-27.500]])+lz([[4,-32],[4,-27.500]])+lz([[11,-33],[11,-28.500]])); }
 else if(f.hat==='cloth'){ put(cz([[-12,-26],[-19,-16],[-20,-3],[-12,-3],[-8,-13],[-5,-22]]),f.cap); put(cz([[15.500,-30],[12,-42],[1,-47],[-11,-42.500],[-16,-31],[-13,-20],[-5,-23],[4,-31]]),f.cap); stroke(lz([[-13,-29],[0,-37],[12,-39]])+lz([[-9,-24],[2,-33],[14,-33]])); }
 else if(f.hat==='bucket'){ put(cz([[-11,-31],[-9,-44],[3,-47],[13,-42],[15,-31]]),f.cap); put(cz([[-18,-25],[-11,-33],[2,-34.5],[16,-32.5],[23,-24],[12,-27],[-4,-27]]),f.cap); }
 else if(f.hat==='cap'){ put(cz([[-12.500,-26],[-12.500,-37],[-5,-45],[5,-46],[13,-41],[16,-31],[3,-29]]),f.cap); put(cz([[7,-33],[16,-34],[27,-30],[31,-26],[26,-25.500],[15,-28],[6,-28.500]]),f.cap); }
 var phn=f.phones||o.phones; if(phn){ stroke(lz([[0,-20],[-5,-36],[2,-51],[9,-49]]),line*2.1); stroke(lz([[0,-20],[-5,-36],[2,-51],[9,-49]]),line*1.0,phn); put(curve(ell_(Z(0,-18.5),6.4),true),phn); }
 FACE=0; if(o.pack!==false){ var st=[T([4,-57]),T([9,-46]),T([4,-31]),T([-12,-18])]; stroke(pen(st),line*3); stroke(pen(st),line*1.35,f.packc||SUN); }
 arm(sn,v[9],v[10],false);
 return '<g class="me fg" transform="translate('+n(o.x||0)+' '+n(o.y||0)+') scale('+((o.face<0?-1:1)*(o.turn||1)*k).toFixed(4)+' '+k.toFixed(4)+')">'+B+S+'</g>';
}

/* ── someone who faces you: behind a counter, on a balcony, waiting with a friend ──
   a pose here is where each hand goes, from the middle of the chest: l and r, [x,y]. cut: how far down to draw, in the same 200 units */
function facing_(o){ var d=o.dn,U='',f=typeof o.fit==='string'?FIT[o.fit]:o.fit,h=o.h||220,k=h/200,S='',B='',HD='',FACE=0,line=(o.lw||Math.max(2.8,Math.min(4,1.2+h*.0125)))/k,thin=line*.62,HC=f.hc||HAIR,SKIN=f.skin,SKIN2=f.skin2,tl=o.tilt||0,w=f.w||0,lx=d?d.lk:o.look||0;
 function out(d){ B+='<path'+(HD||U?' transform="'+U+' '+HD+'"':'')+' d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="'+n(line*1.9)+'" stroke-linejoin="round"/>'; }
 function put(d,c,w2){ out(d); S+='<path d="'+d+'" fill="'+(c||'none')+'" stroke="'+SEP+'" stroke-width="'+n(thin*.62)+'" stroke-linejoin="round"/>'; } function fill(d,c){ S+='<path d="'+d+'" fill="'+c+'"/>'; } function stroke(d,w2,c){ if(!c&&!FACE){ c=SEP; w2=thin*.62; } S+='<path d="'+d+'" class="l" stroke-width="'+n(w2||thin)+'"'+(c?' style="stroke:'+c+'"':'')+'/>'; }
 function P(l){ return curve(l,true); }
 var legs=f.leg,half=legs==='half'||legs==='lungi'||legs==='saree';
 [[-1,-9],[1,9]].forEach(function(q){ var s=q[0],x=q[1]+s*3,X=x+s*2.5; if(d||o.cut&&o.cut>60) return;
  if(legs==='shorts'||legs==='half'){ put('M'+(x-6)+' -60L'+n(X-4.6)+' -8H'+n(X+4.6)+'L'+(x+6)+' -60Z',s<0?SKIN:SKIN2); if(f.sock) put('M'+n(X-5.4)+' -24L'+n(X-4.8)+' -7H'+n(X+4.8)+'L'+n(X+5.4)+' -24Z',f.sock,thin); }
  put(P([[X-6.5,-13],[X-9+s*2,-4],[X-9+s*4,1],[X+9+s*4,1],[X+9+s*2,-4],[X+6.5,-13]]),f.sandal?SKIN:f.shoe); stroke('M'+n(X-8.5+s*3.5)+' -.4H'+n(X+8.5+s*3.5),line*1.2,f.sandal?f.shoe:f.sole||'#fffdf8'); if(f.sandal) stroke('M'+n(X-4+s*2)+' -5L'+n(X+4+s*2)+' -3.5',line,f.shoe);
  if(legs==='wide') { put('M'+(s<0?-18:0)+' -104L'+n(X-11)+' -9Q'+n(X)+' -6 '+n(X+11)+' -9L'+(s<0?0:18)+' -104Z',s<0?f.bc:f.bc); fill('M'+(s<0?-4:13)+' -100L'+n(X+4)+' -10.5L'+n(X+9.2)+' -10.500L'+(s<0?-1:16.500)+' -98Z',f.bd); stroke('M'+n(X-8)+' -13l6-5M'+n(X+1)+' -54l7-4'); }
  if(legs==='shorts') put('M'+(s<0?-19:0)+' -106L'+n(x-12)+' -54Q'+x+' -51 '+n(x+12)+' -54L'+(s<0?0:19)+' -106Z',f.bc); });
 if(d&&!(o.cut>60)) legs_();
 if(half&&!d&&!(o.cut>60)){ var b=legs==='half'?-52:-10; put(P([[-18,-106],[-21,(b-106)/2-10],[-21,b],[0,b+3],[21,b],[21,(b-106)/2-10],[18,-106]]),f.bc); stroke('M-19 '+(b-6)+'Q0 '+(b-2)+' 19 '+(b-6),line*1.2,f.edge||'#fff3cf'); stroke('M4-96Q8 '+n(b/2-46)+' 5 '+(b-8)+'M-7 '+n(b/2-50)+'Q-10 '+n(b/2-30)+' -9 '+(b-10)); }
 /* dancing: each leg bends at the knee and the foot goes where the step puts it */
 function legs_(){ var lk_=legs==='lungi'||legs==='saree'?.35:1,X=[d.lx,d.rx],H=[d.ll*lk_,d.rl*lk_],hp=[d.hx,-104+d.dy],lf=[],b; [-1,1].forEach(function(s,i){ var h=[hp[0]+s*(legs==='wide'?8:9),hp[1]],a=[X[i],-9-H[i]],dx=a[0]-h[0],dy=a[1]-h[1],D=Math.hypot(dx,dy),z=Math.max(1,D/97.5),th=50*z,sh=48*z,bd=Math.acos(Math.max(-1,Math.min(1,(th*th+D*D-sh*sh)/(2*th*D))))/R; /* most of the bend is towards us */ lf.push({h:h,a:a,k:mixp(mixp(h,a,.51),at(h,th,Math.atan2(dx,dy)/R+s*bd),.42),s:s}); });
  lf.sort(function(p,q){ return q.a[1]-p.a[1]; }).forEach(function(l){ var s=l.s,x=l.a[0],y=l.a[1]+9,L,N; function Y(v){ return v+y; }
   if(legs!=='wide'){ var long_=legs==='lungi'||legs==='saree'; put(shape(limb(long_?[x-s*2,Y(-34)]:l.h,long_?[x-s,Y(-20)]:l.k,[x,Y(-7)],keys([[0,7],[.5,5.6],[.7,6],[1,4.6]]),keys([[0,7],[.5,5.6],[.7,6],[1,4.6]]))),s<0?SKIN:SKIN2); if(f.sock) put('M'+n(x-5.4)+' '+n(Y(-24))+'L'+n(x-4.8)+' '+n(Y(-7))+'H'+n(x+4.8)+'L'+n(x+5.4)+' '+n(Y(-24))+'Z',f.sock); }
   put(P([[x-6.5,Y(-13)],[x-9+s*2,Y(-4)],[x-9+s*4,Y(1)],[x+9+s*4,Y(1)],[x+9+s*2,Y(-4)],[x+6.5,Y(-13)]]),f.sandal?SKIN:f.shoe); stroke('M'+n(x-8.5+s*3.5)+' '+n(Y(-.4))+'H'+n(x+8.5+s*3.5),line*1.2,f.sandal?f.shoe:f.sole||'#fffdf8'); if(f.sandal) stroke('M'+n(x-4+s*2)+' '+n(Y(-5))+'L'+n(x+4+s*2)+' '+n(Y(-3.5)),line,f.shoe);
   if(legs==='wide'||legs==='shorts'){ var sh_=legs==='shorts'; L=limb(l.h,l.k,[x,Y(sh_?-7:-8)],keys(sh_?[[0,10],[1,12]]:[[0,10],[.5,10.5],[1,11]]),keys(sh_?[[0,10],[1,12]]:[[0,10],[.5,10.5],[1,11]]),0,sh_?.5:1); N=L.f.length-1; put(shape(L),f.bc); var q=[],r=[]; for(var i=1;i<=N;i++){ q.push(mixp(L.b[i],L.f[i],.74)); r.unshift(mixp(L.b[i],L.f[i],.97)); } fill(poly(q.concat(r)),f.bd); } });
  if(half){ b=(legs==='half'?-52:-10)-Math.max(0,Math.min(H[0],H[1])); var l=Math.min(X[0],X[1])-9,r=Math.max(X[0],X[1])+9,t=hp[1]-2; if(legs==='half'){ l=(l+hp[0]-20)/2; r=(r+hp[0]+20)/2; } put(P([[hp[0]-17,t],[(l+hp[0]-20)/2-1,(t+b)/2],[l,b],[(l+r)/2,b+3],[r,b],[(r+hp[0]+20)/2+1,(t+b)/2],[hp[0]+17,t]]),f.bc); stroke('M'+n(l+2)+' '+n(b-6)+'Q'+n((l+r)/2)+' '+n(b-2)+' '+n(r-2)+' '+n(b-6),line*1.2,f.edge||'#fff3cf'); stroke('M'+n(hp[0]+4)+' '+n(t+10)+'Q'+n(hp[0]+8)+' '+n((t+b)/2)+' '+n(r-14)+' '+n(b-8)+'M'+n(hp[0]-6)+' '+n(t+10)+'Q'+n(hp[0]-9)+' '+n((t+b)/2)+' '+n(l+12)+' '+n(b-10)); } }
 function A(s,t,long){ var sh=[s*(18.5+w*.7),-147+(d?(s<0?d.sl:d.sr):0)],u=[s>0?sh[0]-t[0]:t[0]-sh[0],t[1]+1],up=t[1]<-4,m=up?s:-s,e=reach(up?[-u[0],u[1]]:u),E,W; if(d){ m=s; e=s<0?[d.la,d.lb]:[d.ra,d.rb]; } E=at(sh,UP,m*e[0]); W=at(E,FO,m*e[1]); var L=limb(sh,E,W,keys([[0,6.5],[.5,6],[1,4.4]]),keys([[0,6.5],[.5,6],[1,4.4]])),q,c=f.top; put(shape(L),SKIN); var hd_=at(W,5.5,Math.atan2(W[0]-E[0],W[1]-E[1])/R); put(P(ell_(hd_,6.2)),d&&f.glove||SKIN); if(d) hands[s<0?'l':'r']=hd_; 
  q=long?limb(sh,E,W,keys([[0,9.5],[.5,10],[1,7.5]]),keys([[0,9.5],[.5,10],[1,7.5]]),0,.97):limb(sh,E,W,keys([[0,9.5],[1,12]]),keys([[0,9.5],[1,12]]),0,.47); var N=q.f.length-1,k0=at(sh,-8,d?m*Math.max(12,e[0]*.8):s*12); var sd_='M'+n(k0[0])+' '+n(k0[1])+'L'+q.f.map(function(p){ return n(p[0])+' '+n(p[1]); }).join('L')+'L'+q.b.slice().reverse().map(function(p){ return n(p[0])+' '+n(p[1]); }).join('L')+'Z'; out(sd_); fill(sd_,c); var fold=d&&!long; stroke(pen(s>0?q.f.slice(1):[k0].concat(q.f.slice(1)),[],1)+pen(s>0?[k0].concat(q.b.slice(1)):q.b.slice(1),[],1)+pen([q.f[N],q.b[N]],[],1),line); if(fold){ L=limb(sh,E,W,keys([[0,6],[1,4.4]]),keys([[0,6],[1,4.4]]),.5,1); fill(shape(L),SKIN); stroke(pen(L.f,[],1)+pen(L.b,[],1)); fill(P(ell_(hd_,6.2)),SKIN); stroke(P(ell_(hd_,6.2))); } }
 function body(){ put(P([[-9,-159],[-21-w,-152],[-24-w,-138],[-20-w,-120],[-20-w,-98],[0,-95],[20+w,-98],[20+w,-120],[24+w,-138],[21+w,-152],[9,-159]]),f.top); if(f.td) fill(P([[12+w,-150],[20+w,-146],[17+w,-120],[17.500+w,-101],[9,-99],[11,-122]]),f.td); if(f.open){ put(P([[-6,-158],[-7,-130],[-8,-97],[8,-97],[7,-130],[6,-158]]),f.tee||'#fffdf8'); } else if(f.collar) stroke('M0-152V-98'); if(f.collar) put('M-10-160L0-151L-7-144L-14-155ZM10-160L0-151L7-144L14-155Z',f.top); else put(P([[-9,-159],[0,-151],[9,-159],[0,-154]]),SKIN,thin);
  if(legs==='saree'){ put(P([[14,-158],[22,-150],[4,-122],[-20,-100],[-21,-112],[-2,-136]]),f.pallu||f.bc); stroke('M17-152L-1-127L-20-106'); }
  if(f.apron){ put('M-11-140H11L18-108L20-58Q0-54-20-58L-18-108Z',f.apron); stroke('M-11-140L-9-158M11-140L9-158',line); stroke('M-9-96H9V-82H-9Z'); } if(o.strap) stroke('M15-154L-18-104',line*2.200,o.strap); }
 var R0=o.r||[28,49],L0=o.l||[-28,49],hands={};
 if(d){ U='translate('+n(d.hx)+' '+n(d.dy)+') rotate('+n(d.ln)+' 0 -100)'; S+='<g transform="'+U+'">'; }
 if(o.me) put(P([[-21,-156],[-30,-144],[-33,-118],[-27,-100],[27,-100],[33,-118],[30,-144],[21,-156]]),SUN);

 put(P([[-6.5,-166],[-7.5,-152],[0,-148],[7.5,-152],[6.5,-166]]),SKIN2);
 var hr=f.hat&&f.hat!=='cloth'?f.hair||'side':f.hat==='cloth'?null:f.hair||'side'; S='<g>'+S; var hd='translate('+n(lx*1.5)+' 0) rotate('+n(d?d.tl:tl)+' 0 -165)';
 if(hr==='long') S+='<path transform="'+hd+'" d="'+P([[-17,-190],[-20,-170],[-22,-140],[-8,-136],[8,-136],[22,-140],[20,-170],[17,-190]])+'" fill="'+HC+'" stroke="'+INK+'" stroke-width="'+n(line*1.9)+'"/>';
 body(); if(d&&f.puff) stroke('M-21-140Q0-134 21-140M-20-125Q0-119 20-125M-19-110Q0-104 19-110',thin*1.1); if(o.me){ [-1,1].forEach(function(s){ put('M'+(s*9)+' -158L'+(s*17)+' -155L'+(s*19)+' -122L'+(s*13)+' -120Z',SUN); }); } if(d&&f.scarf){ put(P([[4,-150],[13,-148],[14,-118],[5,-117]]),f.scarf); put(P([[-13,-160],[0,-155],[13,-160],[14,-149],[0,-144],[-14,-149]]),f.scarf); }
 S+='<g transform="'+hd+'">'; HD=hd; FACE=1; if(hr==='bun') put(P([[-7,-205],[-9,-213],[0,-218],[9,-213],[7,-205]]),HC);
 put(P([[-15,-180],[-19,-182],[-19.5,-176],[-15,-172]]),SKIN); put(P([[15,-180],[19,-182],[19.500,-176],[15,-172]]),SKIN);
 put(P([[-14.5,-196],[-15.5,-180],[-13.500,-168],[-7,-160],[0,-158],[7,-160],[13.500,-168],[15.500,-180],[14.500,-196],[0,-202]]),SKIN);
 var ex=lx*1.6; S+='<ellipse cx="'+n(-5.8+ex)+'" cy="-180" rx="1.5" ry="2" fill="'+INK+'"/><ellipse cx="'+n(5.8+ex)+'" cy="-180" rx="1.5" ry="2" fill="'+INK+'"/>'; stroke('M'+n(-9+ex)+' -186q3-2.500 6-.6M'+n(3+ex)+' -186.600q3-2 6 .6',thin*1.4); stroke('M'+n(.5+ex)+' -180q3.500 5.500-.8 6.500',thin);
 if(f.beard){ put(P([[-15.5,-182],[-12,-172],[-5,-172.500],[0,-171],[5,-172.500],[12,-172],[15.500,-182],[15,-166],[8,-155],[0,-152],[-8,-155],[-15,-166]]),f.beard); stroke('M-3.500-167.500q3.500 2 7 0',thin*1.2,SKIN); } else if(f.tash) put(P([[-8,-168.500],[-4,-172.500],[0,-171.500],[4,-172.500],[8,-168.500],[3,-168.500],[0,-169.500],[-3,-168.500]]),f.tash,1); else if(o.grin){ put('M'+n(-5+ex)+' -170H'+n(5+ex)+'q-1 6-5 6t-5-6Z','#fffdf8',thin); } else stroke('M'+n(-4+ex)+' -168.500q4 3.200 8 0',thin*1.2);
 if(f.beard&&f.tash!==0) stroke('M-7-172q3.500-2.500 7-.5q3.500-2 7 .5',thin*1.4,f.beard==='#ece7e2'?'#cfc9c3':null);
 if(f.specs) stroke('M-11-180a5 5 0 1 0 10 0a5 5 0 1 0-10 0M1-180a5 5 0 1 0 10 0a5 5 0 1 0-10 0M-1-181h2',thin*1.3); if(f.shades){ put('M-11.500-184h10v5q-1 4-5 4t-5-4ZM1.500-184h10v5q-1 4-5 4t-5-4Z',INK,1); stroke('M-2-183h4',line); } if(f.bindi) S+='<circle cx="0" cy="-189" r="1.3" fill="#d9303c"/>';
 if(o.me&&!f.hat){ put(P([[-16,-180],[-21,-190],[-21,-203],[-14,-213],[-5,-216],[3,-221],[13,-217],[20,-208],[22,-196],[17,-180],[14.5,-189],[9,-197],[1,-194],[-6,-199],[-13,-190]]),HC); stroke('M-15-203q5-7 12-7M4-214q7-1 11 6',thin,'#8a8592'); }
 else if(hr==='wave'||hr==='side') put(P([[-16,-182],[-18,-192],[-14,-204],[-6,-208],[4,-210],[13,-205],[18,-194],[16,-182],[13.500,-190],[7,-196],[-3,-193],[-12,-191]]),HC);
 if(hr==='curls') put(P([[-16,-180],[-21,-186],[-20,-196],[-16,-204],[-9,-211],[0,-210],[9,-212],[17,-205],[21,-196],[21,-186],[16,-180],[13,-190],[5,-195],[-5,-194],[-13,-190]]),HC);
 if(hr==='long'||hr==='bun'||hr==='plaits') put(P([[-16,-176],[-18,-190],[-12,-204],[0,-208],[12,-204],[18,-190],[16,-176],[13,-188],[3,-198],[0,-200],[-4,-197],[-13,-188]]),HC);
 if(hr==='plaits') [-1,1].forEach(function(s){ put(P([[s*15,-176],[s*20,-166],[s*19,-148],[s*15,-146],[s*13,-164]]),HC); stroke('M'+(s*14)+' -150h'+(s*6),line*1.3,'#e5493f'); });
 if(f.hat==='topi'){ put(P([[-16,-193],[-14,-206],[0,-211],[14,-206],[16,-193],[0,-196]]),f.cap||'#fffdf8'); } if(f.hat==='turban'){ put(P([[-17,-188],[-21,-200],[-14,-213],[0,-218],[14,-213],[21,-200],[17,-188],[8,-194],[0,-198],[-8,-194]]),f.cap); stroke('M-18-196Q-4-202 8-216M18-196Q6-200-4-214M-15-206Q-4-208 2-217',thin*1.2); } if(f.hat==='beanie'){ put(P([[-15,-194],[-14,-208],[0,-215],[14,-208],[15,-194]]),f.cap); put(P([[-17,-199],[0,-202],[17,-199],[17,-191],[0,-194],[-17,-191]]),f.cap); } if(f.hat==='cap'){ put(P([[-16,-193],[-14,-207],[0,-212],[14,-207],[16,-193],[0,-197]]),f.cap); put(P([[-13,-196],[0,-200],[13,-196],[15,-190],[0,-193.500],[-15,-190]]),f.cap); } if(f.hat==='cloth'){ put(P([[-16,-170],[-20,-186],[-16,-204],[0,-211],[16,-204],[20,-186],[16,-170],[14.500,-186],[6,-197],[-6,-197],[-14.500,-186]]),f.cap); }
 if(o.phones){ stroke('M-19-184C-22-228 22-228 19-184',line*2.3); stroke('M-19-184C-22-228 22-228 19-184',line*1.1,o.phones); put(P(ell_([-19.5,-178],6.2)),o.phones); put(P(ell_([19.5,-178],6.2)),o.phones); }
 S+='</g>'; HD=''; FACE=0; A(-1,L0,f.sl==='long'); A(1,R0,f.sl==='long'); if(d){ if(o.held) S+=o.held(hands,line,thin); S+='</g>'; } else if(o.hold) S+=o.hold({l:[L0[0],L0[1]-146],r:[R0[0],R0[1]-146]},line);
 S=B+S; var clip=''; if(o.cut){ var id='fc'+(facing.n=(facing.n||0)+1); clip='<clipPath id="'+id+'"><rect x="-90" y="-260" width="180" height="'+(260-o.cut)+'"/></clipPath>'; return clip+'<g class="fg" transform="translate('+n(o.x)+' '+n(o.y)+') scale('+((o.face<0?-1:1)*(o.turn||1)*k).toFixed(3)+' '+k.toFixed(3)+') translate(0 '+n(o.cut)+')"><g clip-path="url(#'+id+')">'+S+'</g></g></g>'; }
 return '<g class="fg" transform="translate('+n(o.x)+' '+n(o.y)+') scale('+((o.face<0?-1:1)*(o.turn||1)*k).toFixed(3)+' '+k.toFixed(3)+')">'+S+'</g></g>'; }

/* ── things he holds. c.W is his wrist, c.H places a point on his hand ── */
function ell_(c,r){ var o=[]; for(var i=0;i<8;i++) o.push([c[0]+r*Math.cos(i*Math.PI/4),c[1]+r*Math.sin(i*Math.PI/4)]); return o; }
function rr(x,y,w,h,a,c0){ var c=Math.cos(a*R),s=Math.sin(a*R); return [[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(function(q){ return [x+q[0]*c-q[1]*s,y+q[0]*s+q[1]*c]; }); }
function poly(p){ return 'M'+p.map(function(q){ return n(q[0])+' '+n(q[1]); }).join('L')+'Z'; }
function phone(c){ var p=c.H(1,9),q=rr(p[0]+3,p[1]-7,11,20,-24),i=rr(p[0]+3,p[1]-7,7,15,-24); c.part(poly(q),INK,c.pen(q.concat([q[0]]),[],1)); c.fill(poly(i),'#bfe0ff'); c.stroke(c.pen([c.H(3.500,6),c.H(-1.500,7.500)]),c.thin); }
function camera(c){ var p=c.H(0,8),x=p[0]+3,y=p[1]-2,b=[[x-8,y-7],[x-3,y-7],[x-1,y-10.500],[x+5,y-10.500],[x+7,y-7],[x+9,y-7],[x+9,y+7],[x-8,y+7]]; c.part(poly(b),INK,c.pen(b.concat([b[0]]),[],1)); var l=[[x+9,y-4.500],[x+16,y-5.500],[x+16,y+5.500],[x+9,y+4.500]]; c.part(poly(l),INK,c.pen(l.concat([l[0]]),[],1)); c.stroke('M'+n(x+12.500)+' '+n(y-3.500)+'V'+n(y+3.500),c.thin,'#fffdf8'); c.stroke('M'+n(x-5)+' '+n(y-3)+'h5',c.thin,'#fffdf8'); c.stroke(c.pen([[x-7,y+6],[x-12,y+20],[x-9,y+33],[x-3,y+30],[x-5,y+16],[x-5,y+7]],[[.3,.34]]),c.thin); }
function flash(c){ camera(c); var p=c.H(0,8),x=p[0]+22,y=p[1]-2; c.stroke('M'+n(x+2)+' '+n(y-10)+'l6-7M'+n(x+6)+' '+n(y-2)+'h10M'+n(x+2)+' '+n(y+7)+'l6 7',c.line); }
function bottle(c){ var p=c.H(0,7),a=54; function Q(x,y){ var s=Math.sin(a*R),k=Math.cos(a*R); return [p[0]+x*k-y*s,p[1]+x*s+y*k]; } var b=[Q(-5,-12),Q(5,-12),Q(5,9),Q(2.500,12),Q(2.500,17),Q(-2.500,17),Q(-2.500,12),Q(-5,9)]; c.part(poly(b),'#8fd3f2',c.pen(b.concat([b[0]]),[[.2,.24]],1)); c.stroke(c.pen([Q(-5,-3),Q(5,-3)]),c.thin); c.stroke(c.pen([c.H(3.500,3),c.H(3.500,9)]),c.thin); }
function chai(c){ var p=c.H(1,8),x=p[0]+2,y=p[1]-3,g=[[x-5,y-9],[x+6,y-9],[x+4.500,y+7],[x-3.500,y+7]]; c.part(poly(g),'#fffdf8',''); c.fill(poly([[x-4.500,y-4.500],[x+5.500,y-4.500],[x+4.300,y+6.500],[x-3.300,y+6.500]]),'#c9793c'); c.stroke(c.pen(g.concat([g[0]]),[[.3,.35]],1),c.thin*1.150); c.stroke(c.pen([[x-1,y-14],[x-3,y-18],[x,y-22],[x-2,y-26]]),c.thin); c.stroke(c.pen([[x+4,y-14],[x+2,y-18],[x+5,y-22]]),c.thin); c.stroke(c.pen([c.H(4,4),c.H(-1,7.500)]),c.thin); }
function bag(c){ var p=c.H(0,8),x=p[0]-1,y=p[1]+1,g=[[x-13,y+9],[x+13,y+9],[x+15,y+42],[x-15,y+42]]; c.stroke(c.pen([[x-6,y+9],[x-4,y],[x+4,y],[x+6,y+9]]),c.thin); c.part(poly(g),INK,c.pen(g.concat([g[0]]),[],1)); c.stroke(c.pen([[x-5,y+20],[x+1,y+17.500],[x-2,y+25],[x+5,y+30],[x-5,y+32]]),c.thin,'#fffdf8'); }
function pole(c){ var p=c.H(0,6); c.stroke('M'+n(p[0]-2)+' '+n(p[1]-9)+'L'+n(p[0]+9)+' 2',c.line); c.stroke('M'+n(p[0]-2)+' '+n(p[1]-9)+'L'+n(p[0]-.8)+' '+n(p[1]-1),c.line*2); c.stroke('M'+n(p[0]+4)+' -9h8',c.line); }
function brolly(c){ var p=c.H(0,6),x=p[0],y=p[1],t=-238,e=[]; c.stroke('M'+n(x)+' '+n(y+12)+'q0 6-5 5',c.line); c.stroke('M'+n(x)+' '+n(y+12)+'V'+(t+4)+'M'+n(x-1)+' '+t+'v-8',c.line);
 var b=x-8,w=66,top=[[b-w,t+28],[b-w*.86,t+12],[b-w*.45,t-8],[b+2,t-14],[b+w*.48,t-7],[b+w*.87,t+13],[b+w,t+29]],d=curve(top),i,low=''; for(i=0;i<4;i++){ var a=b+w-i*w/2; low+='Q'+n(a-w/4)+' '+(t+17)+' '+n(a-w/2)+' '+n(t+28+(i%2?0:3)); } c.part(d+low+'Z','#2456d6',c.pen(top,[[.3,.33],[.72,.75]])); c.stroke('M'+n(b+w)+' '+(t+29)+low,c.line); c.stroke(c.pen([[b+2,t-13],[b-w*.34,t+2],[b-w*.5,t+27]],[[.4,.46]]),c.thin); c.stroke(c.pen([[b+2,t-13],[b+w*.34,t+2],[b+w*.5,t+27]],[[.6,.66]]),c.thin); c.stroke('M'+n(b+2)+' '+(t+6)+'V'+(t+24),c.thin); }
brolly.under=1; pole.under=1; bag.under=1;
/* what he does when you stop */
function act(name,t){ var a=function(q){ return reach(q); },s=Math.sin((t||0)*9),p;
 switch(name){ case 'look': return pose({head:-15});
 case 'phone': p=a([25,8]); return pose({a:p[0],b:p[1],head:13,lean:2});
 case 'photo': p=a([21,-19]); var q=a([14,-14]); return pose({a:p[0],b:p[1],c:q[0],d:q[1],head:-1,nx:14,fx:-10,lean:1});
 case 'drink': p=a([23,-15]); return pose({a:p[0],b:p[1],head:-17,lean:-2});
 case 'warm': p=a([20,-5]); var w=a([13,-5]); return pose({a:p[0],b:p[1],c:w[0],d:w[1],head:8,lean:3});
 case 'pet': p=a([30+5*Math.sin((t||0)*5),36+3*s]); return pose({hx:-8,hy:45,nx:16,ny:7,fx:-20,fy:12,fp:-38,lean:30,a:p[0],b:p[1],c:30,d:62,head:-4});
 case 'press': p=a([14,-52]); return pose({a:p[0],b:p[1],head:-20,nx:12,ny:13,np:-22,fx:-4});
 case 'strap': p=a([11,12]); return pose({a:p[0],b:p[1]});
 case 'wave': return pose({a:106+5*s,b:166+20*s,head:-7,lean:-2});
 case 'brolly': p=a([17,2]); return pose({a:p[0],b:p[1],head:-3});
 case 'pole': p=a([25,21]); return pose({a:p[0],b:p[1],lean:2}); }
 return STAND; }
