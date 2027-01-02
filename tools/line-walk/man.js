/* The man, in broken ink line and flat colour. 200 units tall, feet at y 0, facing right.
   Each part is three things: white paper, colour that sits a little off the line, then the line with its gaps. */
var R=Math.PI/180, INK='#17151a', SKIN='#c98a5c', SKIN2='#b57648', HAIR='#17151a', SUN='#ffc52e';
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

/* ── what he wears ── */
var PATS='<pattern id="p-leaf" width="17" height="19" patternUnits="userSpaceOnUse" patternTransform="rotate(14)"><rect width="17" height="19" fill="#1f8f74"/><path d="M2 8q4-6 9-3-3 6-9 3z" fill="#ffe08a"/><path d="M10 17q0-5 6-6-.5 6-6 6z" fill="#fff6e2"/><path d="M4 15.500q1.500-1.500 3 0" stroke="#0d4f43" stroke-width="1.300" fill="none" stroke-linecap="round"/><circle cx="14" cy="3" r="1.300" fill="#ff8a5c"/></pattern>'+
'<pattern id="p-block" width="13" height="13" patternUnits="userSpaceOnUse"><rect width="13" height="13" fill="#2456d6"/><path d="M3.200 .6l2.600 2.800-2.600 2.800-2.600-2.800z" fill="#fff"/><path d="M9.700 7.100l2.600 2.800-2.600 2.800-2.600-2.800z" fill="#fff"/><circle cx="9.700" cy="3.400" r="1.150" fill="#ffc52e"/><circle cx="3.200" cy="9.900" r="1.150" fill="#ffc52e"/></pattern>'+
'<pattern id="p-eve" width="22" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(-10)"><rect width="22" height="20" fill="#f2694a"/><path d="M2 8c0-4 4-6 7-3 3-3 7-1 7 3-3 5-11 5-14 0z" fill="#ffe3c2"/><circle cx="18" cy="16" r="2" fill="#ffc52e"/><path d="M4 17q2-2 5 0" stroke="#7a2338" stroke-width="1.500" fill="none" stroke-linecap="round"/></pattern>'+
'<pattern id="p-lungi" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-3)"><rect width="18" height="18" fill="#fff6e6"/><path d="M0 4.500h18M4.500 0v18" stroke="#3f7bd0" stroke-width="5" opacity=".5"/><path d="M0 12.500h18M12.500 0v18" stroke="#d9503f" stroke-width="1.500"/></pattern>'+
'<pattern id="p-tee" width="10" height="9" patternUnits="userSpaceOnUse"><rect width="10" height="9" fill="#fffdf8"/><path d="M0 4.500h10" stroke="#2456d6" stroke-width="2"/></pattern>';
var FIT={
 city:{top:'url(#p-tee)',sl:'short',leg:'shorts',bc:'#2f4f8f',bd:'#213b70',sock:'#fffdf8',shoe:'#e5493f'},
 south:{top:'url(#p-leaf)',open:1,collar:1,sl:'short',leg:'lungi',bc:'url(#p-lungi)',shoe:'#8a5433',sandal:1},
 rain:{top:'url(#p-leaf)',open:1,collar:1,sl:'short',leg:'half',bc:'url(#p-lungi)',shoe:'#8a5433',sandal:1},
 block:{top:'url(#p-block)',collar:1,sl:'short',leg:'wide',bc:'#e6cf9f',bd:'#c9ab72',shoe:'#fffdf8'},
 snow:{top:'#ee5a32',puff:1,sl:'long',leg:'wide',slim:1,bc:'#33456f',bd:'#24345a',shoe:'#7a4f30',boot:1,hat:'beanie',scarf:'#ffc52e',glove:'#24345a'},
 /* people he passes */
 clerk:{top:'#a9cdf0',collar:1,sl:'short',leg:'wide',slim:.6,bc:'#4a4656',bd:'#35323f',shoe:'#17151a',hat:'none',specs:1,skin:'#b87a4d',skin2:'#a0663c'},
 student:{top:'#fff3cf',sl:'long',leg:'lungi',bc:'#2f8f7c',shoe:'#8a5433',sandal:1,hat:'none',bun:1,skin:'#d79d70',skin2:'#c2875a'},
 picker:{top:'#d9406a',sl:'short',leg:'lungi',bc:'#f5b3c4',shoe:'#8a5433',sandal:1,hat:'cloth',cloth:'#fff3cf',skin:'#a86a42',skin2:'#925835'},
 eve:{top:'url(#p-eve)',open:1,collar:1,sl:'short',leg:'wide',bc:'#f3ead6',bd:'#d8c9a8',shoe:'#17151a'}
};
/* the people on the road */
var S1={skin:'#c98a5c',skin2:'#b57648'},S2={skin:'#a86a42',skin2:'#925835'},S3={skin:'#dfa77a',skin2:'#c99063'},S4={skin:'#8d5636',skin2:'#78472b'};
function who(s,o){ for(var k in s) if(o[k]==null) o[k]=s[k]; return o; }
FIT.rider=who(S1,{top:'#6f9bd1',collar:1,sl:'long',leg:'wide',slim:.8,bc:'#4a4656',bd:'#35323f',shoe:'#7a4f30',boot:1,hat:'helmet',cap:'#e5493f',beard:'#2b1d18'});
FIT.scooty=who(S3,{top:'#d9406a',sl:'short',leg:'wide',slim:1,bc:'#fff3cf',bd:'#e2d2a4',shoe:'#8a5433',sandal:1,hat:'helmet',cap:'#ffc52e',braid:1});
FIT.kaka=who(S2,{top:'#fffdf8',collar:1,sl:'short',leg:'wide',bc:'#c9b08a',bd:'#ab9068',shoe:'#8a5433',sandal:1,hat:'topi',hair:'#d8d3cf',tash:'#e9e4df'});
FIT.autod=who(S1,{top:'#c9a66b',collar:1,sl:'short',leg:'wide',bc:'#8a7350',bd:'#705c3e',shoe:'#8a5433',sandal:1,hat:'none',tash:'#17151a'});
FIT.chaiw=who(S2,{top:'#fff3cf',sl:'short',leg:'wide',bc:'#4f6fb0',bd:'#3c5791',shoe:'#8a5433',sandal:1,hat:'curls',tash:'#17151a',apron:'#e5604a'});
FIT.office=who(S3,{top:'#f2b134',sl:'long',leg:'wide',bc:'#6f9bd1',bd:'#5580b6',shoe:'#fffdf8',hat:'long',shades:1});
FIT.dabba=who(S2,{top:'#fffdf8',collar:1,sl:'short',leg:'wide',slim:.6,bc:'#e9e2d2',bd:'#cfc6b0',shoe:'#8a5433',sandal:1,hat:'topi',tash:'#17151a'});
FIT.hiker=who(S3,{top:'#8a9a5b',collar:1,sl:'long',leg:'shorts',bc:'#c9b08a',bd:'#ab9068',sock:'#e5493f',shoe:'#7a4f30',boot:1,hat:'beanie',cap:'#e5793f',beard:'#8a4a2a',curly:1,packc:'#3f7bd0'});
FIT.school=who(S1,{top:'#fffdf8',collar:1,sl:'short',leg:'shorts',bc:'#2f4f8f',bd:'#213b70',sock:'#fffdf8',shoe:'#17151a',hat:'none',packc:'#e5493f'});
FIT.school2=who(S2,{top:'#fffdf8',collar:1,sl:'short',leg:'half',bc:'#2f4f8f',sock:'#fffdf8',shoe:'#17151a',hat:'none',bun:1,packc:'#3f9a7a'});
FIT.raincoat=who(S3,{top:'#ffc52e',sl:'long',leg:'lungi',bc:'#2f8f7c',shoe:'#e5493f',boot:1,hat:'long'});
FIT.fisher=who(S4,{top:'#7fb0d8',sl:'short',leg:'half',bc:'#f2e6c8',shoe:'#8a5433',sandal:1,hat:'cloth',cloth:'#e5604a',beard:'#d8d3cf'});
FIT.raja=who(S2,{top:'#fffdf8',sl:'long',leg:'wide',bc:'#fff3e0',bd:'#e0cfae',shoe:'#a8502f',hat:'turban',cap:'#e5493f',tash:'#17151a'});
FIT.tour=who({skin:'#eebd9a',skin2:'#d9a27c'},{top:'#3f9a7a',sl:'short',leg:'shorts',bc:'#fff3cf',bd:'#e2d2a4',sock:'#fffdf8',shoe:'#e5493f',hat:'cap',cap:'#f28f6a',hair:'#8a4a2a',shades:1});
FIT.camp=who(S3,{top:'#3f6fb5',sl:'long',puff:1,leg:'wide',bc:'#7c6a58',bd:'#63533f',shoe:'#4a3a30',boot:1,hat:'beanie',cap:'#e5793f',beard:'#4a2f20',curly:1});
FIT.trek1=who(S1,{top:'#8d6bc9',puff:1,sl:'long',leg:'wide',slim:1,bc:'#3d3a46',bd:'#2b2933',shoe:'#7a4f30',boot:1,hat:'beanie',cap:'#3f9a7a',glove:'#2b2933',packc:'#e5493f'});
FIT.trek2=who(S3,{top:'#3f9a7a',puff:1,sl:'long',leg:'wide',slim:1,bc:'#4f6fb0',bd:'#3c5791',shoe:'#7a4f30',boot:1,hat:'long',glove:'#e5493f',scarf:'#f28f6a',packc:'#ffb07a'});
FIT.jog=who(S4,{top:'#a2e8b0',sl:'short',leg:'shorts',bc:'#17151a',bd:'#2b2933',sock:'#fffdf8',shoe:'#ff7a3d',hat:'curls',phones:'#e5493f'});
FIT.skate=who(S3,{top:'#2f4f8f',sl:'short',leg:'wide',bc:'#c9b08a',bd:'#ab9068',shoe:'#fffdf8',hat:'cap',cap:'#e5493f',beard:'#4a2f20'});
FIT.her=who(S3,{top:'#f28f6a',sl:'short',leg:'lungi',bc:'#8d6bc9',shoe:'#8a5433',sandal:1,hat:'long'});
FIT.his=who(S2,{top:'#3f7bd0',collar:1,sl:'short',leg:'wide',bc:'#e9e2d2',bd:'#cfc6b0',shoe:'#17151a',hat:'curls',specs:0,beard:'#17151a'});
FIT.corn=who(S2,{top:'#3f9a7a',sl:'short',leg:'wide',bc:'#7c6a58',bd:'#63533f',shoe:'#8a5433',sandal:1,hat:'cloth',cloth:'#fff3cf',tash:'#17151a',apron:'#ffc52e'});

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

function man(o){
 var f=typeof o.fit==='string'?FIT[o.fit]:o.fit,SKIN=f.skin||'#c98a5c',SKIN2=f.skin2||'#b57648',v=o.pose||STAND,h=o.h||200,k=h/200,sit=v[17],S='',HL='',line=3.100/Math.min(1.1,Math.max(.62,k*1.0)); line=Math.min(3.700,Math.max(2.700,line)); var thin=line*.66;
 var hip=[v[6],-v[7]],ln=v[8];
 function T(p,z){ var a=ln*R,x=p[0],y=p[1]*(p[1]<0?.955:1); return [hip[0]+x*Math.cos(a)-y*Math.sin(a),hip[1]+x*Math.sin(a)+y*Math.cos(a)]; } /* body space → page */
 function part(d,col,lines,fine,noOff){ HL+=d; S+='<path d="'+d+'" fill="#fffdf8"/>'; if(col) S+='<path'+(col===INK?'':' class="c"')+' d="'+d+'" fill="'+col+'"'+(noOff?'':' transform="translate(1.700 1.300)"')+'/>'; if(lines) S+='<path d="'+lines+'" class="l" stroke-width="'+n(line)+'"/>'; if(fine) S+='<path d="'+fine+'" class="l" stroke-width="'+n(thin)+'"/>'; }
 function fill(d,c,off){ S+='<path'+(c===INK||c==='#fffdf8'?'':' class="c"')+' d="'+d+'" fill="'+c+'"'+(off?' transform="translate(1.700 1.300)"':'')+'/>'; }
 function stroke(d,w,c){ S+='<path d="'+d+'" class="l" stroke-width="'+n(w)+'"'+(c?' style="stroke:'+c+'"':'')+'/>'; }
 function knee(H,A){ var dx=A[0]-H[0],dy=A[1]-H[1],d=Math.hypot(dx,dy),r=Math.min(.997,d/(TH+SH)),s=Math.max(0,Math.min(1,(r-.82)/.11)),r2=r+(.988-r)*s*s*(3-2*s)*.8,th=d/r2*TH/(TH+SH),sh=d/r2-th,B=Math.acos(Math.max(-1,Math.min(1,(th*th+d*d-sh*sh)/(2*th*d))))/R; return at(H,th,Math.atan2(dx,dy)/R+B); }

 function shoe(A,tilt,far){ var a=-tilt*R,c=Math.cos(a),s=Math.sin(a); function Q(x,y){ return [A[0]+x*c-y*s,A[1]+x*s+y*c]; } function M(l){ return l.map(function(q){ return Q(q[0],q[1]); }); }
  if(f.sandal){ var ft=M([[-5,-3],[-6.500,3],[-5,5],[5,4.800],[15,5],[16,2.800],[11,.5],[5,-2.500]]); part(curve(ft,true),far?SKIN2:SKIN,pen(M([[-5,-3],[-6.800,2.500],[-5,5]]))+pen(M([[5,-2.500],[11,.3],[16,2.800]]),[[.5,.58]])); stroke(pen(M([[-6.500,6.600],[17,6.600]])),line*1.500); stroke(pen(M([[2,-3],[7,3],[9,5]])),line*.95,f.shoe); stroke(pen(M([[-4,0],[3,1]])),line*.8,f.shoe); return; }
  var up=f.boot?[[-6,-12],[-7,0],[-7.500,6],[6,6.800],[17,6.800],[18.500,3],[14,-.8],[7,-3.500],[6,-12]]:[[-5.500,-4.500],[-7,1],[-7.500,6],[5,6.800],[17,6.800],[19,3.500],[15.500,0],[9,-2.800],[5,-5.500]];
  part(curve(M(up),true),f.shoe,pen(M(up.slice(0,3)))+pen(M(up.slice(5)),[[.34,.4]]),pen(M(f.boot?[[1,-5],[6,-6]]:[[7,-2],[9.500,.8]]))+pen(M(f.boot?[[3,-1.500],[8,-3]]:[[10.500,-.8],[13,1.800]])));
  if(f.shoe!==INK) stroke(pen(M([[-7,3.600],[6,4.400],[18.500,4]]),[[.62,.68]]),thin); stroke(pen(M([[-8,7],[18.500,7.200]])),line*1.150); }
 function leg(A,tilt,far){ var K=knee(hip,A),sk=far?SKIN2:SKIN,bend=Math.max(0,1-(Math.hypot(A[0]-hip[0],A[1]-hip[1]))/93);
  if(f.leg==='wide'){ shoe(A,tilt,far); var w=f.slim?1.5:0,drag=v[15]*.5; var L=limb(hip,K,[A[0]-Math.sin(tilt*R)*1.500,A[1]-(f.boot?6:1)],keys([[0,11.500],[.5,11-w],[1,10.500-w*2]]),keys([[0,13.500],[.5,10.500-w],[1,12.500-w*2]])),N=L.f.length-1,hb=L.b[N],hf=L.f[N];
   L.b[N]=[hb[0]-drag*.6,hb[1]-.5]; part(shape(L),far?f.bd:f.bc,pen(L.f,far?[[.24,.28],[.72,.75]]:[[.38,.42],[.83,.86]],1)+pen(L.b,far?[[.5,.55]]:[[.22,.26],[.66,.7]],1)+pen([L.b[N],[(hb[0]+hf[0])/2,(hb[1]+hf[1])/2+1.800],hf]),
    far?'':pen([mixp(L.f[1],L.b[1],.3),mixp(L.f[3],L.b[3],.42),mixp(L.f[5],L.b[5],.5)])+(bend>.05?pen([L.b[8],mixp(L.b[8],L.f[7],.42),mixp(L.b[7],L.f[7],.62)])+pen([L.b[10],mixp(L.b[9],L.f[9],.34)]):pen([L.b[N-3],mixp(L.b[N-3],L.f[N-4],.34)]))+pen([mixp(L.f[N-3],L.b[N-3],.4),mixp(L.f[N-1],L.b[N-1],.46)]));
   if(!far){ S+='<path d="M'+[L.b[2],L.b[5],L.b[8],L.b[N],mixp(L.b[N],L.f[N],.34),mixp(L.b[8],L.f[8],.2),mixp(L.b[4],L.f[4],.16)].map(function(q){ return n(q[0])+' '+n(q[1]); }).join('L')+'Z" fill="'+f.bd+'" opacity=".55"/>'; stroke(pen(L.b,[[.22,.26],[.66,.7]],1),line); } return; }
  var B=limb(hip,K,A,keys([[0,8],[.5,6.300],[.72,5.200],[1,3.700]]),keys([[0,8],[.48,5.200],[.68,7.200],[1,3.800]])),M=B.f.length-1; 
  part(shape(B),sk,pen(B.f,[[.42,.47],[.8,.83]],1)+pen(B.b,[[.5,.54],[.86,.88]],1),pen([mixp(B.f[8],B.b[8],.12),mixp(B.f[9],B.b[9],.3)]));
  if(f.sock){ var g={f:B.f.slice(M-4),b:B.b.slice(M-4)}; g.f=g.f.map(function(q,i){ return mixp(q,B.b[M-4+i],-.14); }); g.b=g.b.map(function(q,i){ return mixp(q,B.f[M-4+i],-.14); }); part(shape(g),f.sock,pen(g.f,[[.5,.58]],1)+pen(g.b,[],1)+pen([g.b[0],g.f[0]]),pen([mixp(g.b[1],g.f[1],.1),mixp(g.b[1],g.f[1],.9)])); }
  shoe(A,tilt,far);
  if(f.leg==='shorts'){ var L2=limb(hip,K,A,keys([[0,11.500],[1,13]]),keys([[0,13.500],[1,14]]),0,.5),q=L2.f.length-1,a1=L2.b[q],b1=L2.f[q]; a1[0]-=v[15]*.5; part(shape(L2),far?f.bd:f.bc,pen(L2.f,far?[]:[[.5,.56]],1)+pen(L2.b,[[.4,.46]],1)+pen([a1,[(a1[0]+b1[0])/2,(a1[1]+b1[1])/2+1.500],b1],far?[]:[[.62,.68]]),far?'':pen([mixp(L2.b[q],L2.f[q],.26),mixp(L2.b[q-2],L2.f[q-2],.34)])+pen([mixp(L2.b[q],L2.f[q],.62),mixp(L2.b[q-3],L2.f[q-3],.6)])); } }

 function arm(sh,a,b,far){ var E=at(sh,UP,a),W=at(E,FO,b),sk=far?SKIN2:SKIN,fa=b*R,hx=Math.sin(fa),hy=Math.cos(fa); function H(x,y){ return [W[0]+hx*y+hy*x,W[1]+hy*y-hx*x]; }
  if(far&&o.propFar) o.propFar({W:W,H:H,part:part,stroke:stroke,pen:pen,fill:fill,line:line,thin:thin});
  var gl=f.glove||sk,hd=[H(-3,-1),H(-3.800,4),H(-2.600,9),H(.5,10.500),H(3,8.500),H(3.600,3.500),H(3,-1)]; 
  if(o.prop&&!far&&o.prop.under) o.prop({W:W,H:H,part:part,stroke:stroke,pen:pen,fill:fill,line:line,thin:thin},1);
  part(curve(hd,true),gl,pen([H(-3,0),H(-3.900,4),H(-2.600,9),H(.5,10.500),H(3,8.500),H(3.800,4),H(3.200,0)],[[.3,.35]]),f.glove?'':pen([H(3.400,2),H(5.200,4.500),H(3.800,7)])+pen([H(-.4,10),H(-.6,6.800)]));
  if(f.sl==='long'){ var L=limb(sh,E,W,keys([[0,8.500],[.5,7.500],[1,5.500]]),keys([[0,9],[.5,8.500],[1,5.800]])),N=L.f.length-1; part(shape(L),f.top,pen(L.f,[[.3,.34],[.74,.77]],1)+pen(L.b,[[.58,.62]],1)+pen([L.b[N],L.f[N]]),[3,6,9,12].map(function(i){ return pen([mixp(L.b[i],L.f[i],.08),mixp(L.b[i],L.f[i],.8)]); }).join('')); }
  else { var B=limb(sh,E,W,keys([[0,5.500],[.5,4.600],[1,3]]),keys([[0,5.500],[.5,4.700],[.7,4.600],[1,3]])); part(shape(B),sk,pen(B.f,[[.56,.6]],1)+pen(B.b,[[.7,.74]],1)); 
   var Sx=limb(sh,E,W,keys([[0,8],[1,10.500]]),keys([[0,9.500],[1,11]]),0,.44),q=Sx.f.length-1; part(shape(Sx),f.top,pen(Sx.f,far?[]:[[.3,.36]],1)+pen(Sx.b,[[.55,.6]],1)+pen([Sx.b[q],[(Sx.b[q][0]+Sx.f[q][0])/2+hx*.5,(Sx.b[q][1]+Sx.f[q][1])/2+1.200],Sx.f[q]],far?[]:[[.66,.72]])); if(!far) S+='<path d="'+curve([Sx.f[0],Sx.f[1],mixp(Sx.f[1],Sx.b[1],.5),Sx.b[0]],true)+'" fill="'+f.top+'"/>'; }
  if(o.prop&&!far&&!o.prop.under) o.prop({W:W,H:H,part:part,stroke:stroke,pen:pen,fill:fill,line:line,thin:thin}); }

 var nf=[v[0],-v[1]],ff=[v[3],-v[4]],tw=v[14],sn=T([1+tw,-49]),sf=T([5-tw,-49.500]),sw=v[15],hemF=T([15.500+sw*.35,8]),hemB=T([-15+sw*.8,8.500+Math.abs(sw)*.2]);
 arm(sf,v[11],v[12],true);
 if(o.back) o.back({T:T,part:part,stroke:stroke,pen:pen,fill:fill,line:line,thin:thin});
 if(o.far!==false) leg(ff,v[5],true);
 if(o.pack!==false){ var b=v[16],pk=function(x,y){ return T([x,y+b]); }; part(curve([pk(-10,-53),pk(-22,-54),pk(-31,-46),pk(-33,-26),pk(-31,-7),pk(-20,-3),pk(-9,-5)],true),f.packc||SUN,pen([pk(-10,-54),pk(-22,-55),pk(-31.500,-46),pk(-33.500,-26),pk(-31,-7),pk(-20,-3),pk(-9,-5)],[[.28,.31],[.62,.66]]),pen([pk(-32,-30),pk(-24,-28.500),pk(-14,-29)])+pen([pk(-27,-29),pk(-27,-22)])+pen([pk(-18,-55),pk(-20,-60),pk(-15,-60.500),pk(-13,-55)])); }
 leg(nf,v[2],false);
 if(f.leg==='lungi'||f.leg==='half'){ var half=f.leg==='half',u=half?.98:1.620,KN=knee(hip,nf),KF=knee(hip,ff); function down(K,A){ return u<=1?mixp(hip,K,u):mixp(K,A,u-1); } var a1=down(KN,nf),a2=down(KF,ff),lo=a1[0]<a2[0]?a1:a2,hi=a1[0]<a2[0]?a2:a1,kb=Math.min(KN[0],KF[0]),kf=Math.max(KN[0],KF[0]),yb=Math.max(a1[1],a2[1]);
  var bk=[T([-13,-2]),[Math.min(hip[0]-15,kb-8),(hip[1]+Math.max(KN[1],KF[1]))/2-4],[Math.min(kb-9,(lo[0]+kb)/2-9),KN[1]],[lo[0]-10-sw*.8,lo[1]-1]],fr=[T([13,-2]),[Math.max(hip[0]+14,kf*.7+6),(hip[1]+KF[1])/2-6],[Math.max(kf+8,hip[0]+12),Math.min(KN[1],KF[1])+3],[hi[0]+11,hi[1]]]; if(half){ bk=[bk[0],bk[1],bk[3]]; fr=[fr[0],fr[1],[fr[2][0]*.5+(hi[0]+12)*.5,hi[1]-2]]; }
  var bb=bk[bk.length-1],ft=fr[fr.length-1],mid=[(bb[0]+ft[0])/2,Math.max(yb,(bb[1]+ft[1])/2)+3],d=curve(bk.concat([mid],fr.slice().reverse()),true);
  part(d,f.bc,pen(bk,[[.34,.38],[.78,.81]])+pen(fr,[[.5,.55]])+pen([bb,[lerp(bb[0],mid[0],.5),mid[1]-.6],mid,[lerp(mid[0],ft[0],.5),(mid[1]+ft[1])/2+1],ft],[[.4,.44]]),pen([T([6,0]),[lerp(hip[0]+8,ft[0],.4),lerp(hip[1],mid[1],.5)],[lerp(mid[0],ft[0],.45),mid[1]-2]],[[.6,.64]])+pen([T([1,2]),[lerp(hip[0],mid[0],.5)-2,lerp(hip[1],mid[1],.6)],[lerp(bb[0],mid[0],.66),mid[1]-6]],[[0,.42]])+(half?pen([T([12,4]),T([2,13]),T([-10,7])]):'')); }

 /* shirt */
 var F=[T([6,-57]),T([12.500,-46]),T([15,-26]),T([15.500,-8]),hemF],K2=[T([-4,-59]),T([-13,-52]),T([-16.500,-36]),T([-15.500,-14]),hemB],mid2=[(hemF[0]+hemB[0])/2,(hemF[1]+hemB[1])/2+2.200];
 if(f.puff){ F=[T([7,-59]),T([16,-47]),T([18.500,-28]),T([18,-10]),T([14,2])]; K2=[T([-4,-60]),T([-15,-53]),T([-19,-36]),T([-18,-12]),T([-14,2])]; mid2=T([0,4]); }
 var body=curve(F.concat([mid2],K2.slice().reverse()),true);
 part(body,f.top,pen(F,[[.5,.54]])+pen(K2,[[.3,.33],[.7,.74]])+pen([K2[4],mid2,F[4]],[[.3,.36]]), f.puff?[-44,-30,-16].map(function(y,i){ return pen([T([-17.500,y]),T([0,y+4]),T([17.500,y+1])],[[.44+i*.1,.5+i*.1]]); }).join(''):'');
 if(f.open){ var tee=[T([5,-58]),T([11,-46]),T([13.500,-26]),[hemF[0]-.5,hemF[1]-4],[lerp(hemF[0],hemB[0],.36),hemF[1]-1],T([4,-26]),T([2.500,-45]),T([1,-56])]; fill(curve(tee,true),'#fffdf8'); stroke(pen([T([.5,-56]),T([2.500,-45]),T([4.500,-26]),[lerp(hemF[0],hemB[0],.36)+.5,hemF[1]]],[[.56,.61]]),line); stroke(pen(F,[[.5,.54]]),line); }
 else if(f.collar) stroke(pen([T([7,-53]),T([10.500,-36]),T([11,-14]),T([10.500,6])],[[.42,.46]]),thin);
 if(!f.puff) stroke(pen([T([-13,-9]),T([-6,-4])])+pen([T([-14,-20]),T([-8,-17])]),thin);

 if(f.apron){ var ap=[T([3,-50]),T([12,-47]),T([16,-26]),[hemF[0]+2.5,hemF[1]+4],[hemF[0]+3,hemF[1]+40],[lerp(hemF[0],hemB[0],.62),hemF[1]+42],T([-3,-6]),T([1,-30])]; part(poly(ap),f.apron,pen(ap.concat([ap[0]]),[[.3,.34]],1),pen([T([0,-16]),T([15,-15])])); stroke(pen([T([3,-50]),T([-3,-58])]),line); }
 if(o.tote){ var tg=[T([-21,-12]),T([2,-10]),T([4,17]),T([-24,15])]; stroke(pen([T([2,-55]),T([-4,-34]),T([-15,-12])]),thin*1.4); stroke(pen([T([5,-53]),T([1,-32]),T([-3,-11])]),thin*1.4); part(poly(tg),o.tote,pen(tg.concat([tg[0]]),[[.3,.35]],1),pen([T([-14,0]),T([-9,5]),T([-4,-2])])); }

 /* neck and head */
 var hb2=T([1.500,-57]),ha=(v[13]+ln*.35)*R,hc=Math.cos(ha),hs=Math.sin(ha); function Z(x,y){ x*=.93; y*=.93; return [hb2[0]+x*hc-y*hs,hb2[1]+x*hs+y*hc]; } function ZM(l){ return l.map(function(q){ return Z(q[0],q[1]); }); }
 part(curve([T([-4,-56]),Z(-4,-9),Z(6,-8),T([6.500,-55]),T([2,-51])],true),SKIN2,pen([T([-4.500,-57]),Z(-4.500,-9)])+pen([Z(6.300,-6),T([7,-56])]));
 if(f.collar){ stroke(pen([T([-6,-59.500]),T([0,-55]),T([5,-50]),T([8.500,-56])]),line*1.000); var co=[T([-6.500,-61]),T([-1,-57]),T([5,-49.500]),T([-2,-49]),T([-8,-54])]; part(curve(co,true),f.top,pen([co[0],co[1],co[2],co[3],co[4]],[[.72,.78]])); }
 else if(f.scarf){ var sc=[T([-8,-63]),T([2,-58]),T([10.500,-63]),T([11.500,-55]),T([2,-49]),T([-9,-54])]; var tl=[T([-6,-58]),T([-15-sw,-50]),T([-21-sw*1.600,-37]),T([-13-sw*1.500,-35]),T([-5,-50])]; part(curve(tl,true),f.scarf,pen(tl.concat([tl[0]]),[[.5,.55]])); part(curve(sc,true),f.scarf,pen(sc.concat([sc[0]]),[[.4,.44]]),pen([T([-3,-58]),T([-1,-52])])+pen([T([5,-57]),T([4,-52])])); }
 else if(!f.puff) stroke(pen([T([-5.500,-58.500]),T([1,-54]),T([7.500,-56.500])]),line*.9);
 var face=ZM([[10.500,-31],[13.200,-24],[13.600,-21],[17.600,-15.800],[14.200,-13.800],[14.400,-10.500],[12,-5.600],[5.500,-3.800],[-2.500,-8.500],[-6.500,-16],[-7,-28],[2,-34]]);
 part(curve(face,true),SKIN,pen(ZM([[13,-25],[13.500,-21.500],[17.600,-15.800],[14.200,-13.600]]))+pen(ZM([[14.400,-11],[12,-5.600],[5.500,-3.800],[-2,-8]]),[[.62,.69]]));
 fill(curve(ZM([[-9.500,-30],[-10.500,-20],[-8,-10],[-4.500,-7.500],[-4,-12],[-1,-14],[1.500,-20],[4.500,-23],[6,-30]]),true),HAIR);
 var ear=ZM([[-3.500,-19],[0,-21],[2,-18],[.5,-13.500],[-2.500,-12.500]]); fill(curve(ear,true),SKIN); stroke(pen(ZM([[-3,-20],[.5,-21.300],[2.300,-18],[.8,-13.500],[-2,-12]])),thin);
 var ey=Z(9.800,-18.300); S+=v[13]>7?'':'<circle cx="'+n(ey[0])+'" cy="'+n(ey[1])+'" r="1.650" fill="'+INK+'"/>'; if(v[13]>7) stroke(pen(ZM([[8,-18],[10,-17.200],[11.800,-18.200]])),thin);
 stroke(pen(ZM([[7.300,-22.300],[9.500,-23.300],[12,-22.600]])),thin); stroke(pen(ZM([[8.200,-10.300],[10.300,-8.900],[12.800,-9.800]])),thin); S+='<ellipse cx="'+n(Z(6,-13.500)[0])+'" cy="'+n(Z(6,-13.500)[1])+'" rx="2.600" ry="1.700" fill="#e8694a" opacity=".38"/>';
 if(f.beard){ var bd=f.curly?ZM([[-6.5,-19],[-3,-13],[1,-13.5],[6,-14.5],[11,-13.5],[15,-12.5],[16.5,-7],[14,-3],[15,2],[10,4],[8,8.5],[3,6.5],[-1,8],[-4,3.5],[-8.5,2],[-7.5,-4],[-10,-9],[-8,-14]]):ZM([[-6.5,-19],[-3,-12.5],[1,-12.5],[6,-14.5],[11,-13.5],[15,-12],[15.5,-5],[11.5,2],[5,4.5],[-3,1],[-7.5,-7]]); part(curve(bd,true),f.beard,pen(bd.concat([bd[0]]),[[.66,.69]])); stroke(pen(ZM([[8.5,-9],[10.5,-8.2],[12.8,-9]])),thin,'#fffdf8'); }
 if(f.tash){ var mu=ZM([[6.5,-10],[9,-13.6],[13.5,-13.8],[17,-10.4],[13,-10.6],[10,-9.4]]); part(curve(mu,true),f.tash,pen(mu.concat([mu[0]]))); }
 if(f.shades){ stroke(pen([Z(6,-18.5),Z(0,-19.5)]),thin*1.2); fill(curve(ell_(Z(10,-17.8),4.1),true),INK); }
 if(f.hat==='helmet'){ var hm=ZM([[-9,-5],[-13.5,-14],[-14.5,-27],[-9,-39],[2,-44.5],[12.5,-40],[17.5,-30],[16,-26],[8,-27],[5,-22.5],[4.5,-13],[1.5,-5.5]]); part(curve(hm,true),f.cap||SUN,pen(hm.concat([hm[0]]),[[.3,.34],[.58,.61]]),pen(ZM([[-12,-31],[-3,-33.5],[8,-32.5],[15.5,-31]]))+pen(ZM([[-11.5,-34.5],[-3,-37],[7,-36.5],[13.5,-35]]))); stroke(pen(ZM([[2,-6],[7,-2.5],[10.5,-4.5]])),thin); if(f.braid){ var bz=ZM([[-10,-7],[-15,0],[-19,12],[-16,22],[-12,21],[-12,10],[-6,-3]]); part(curve(bz,true),f.hair||HAIR,pen(bz.concat([bz[0]]))); } }
 else if(f.hat==='turban'){ var tb=ZM([[-13,-22],[-16,-32],[-11,-43],[1,-48],[13,-43],[17.5,-33],[14.5,-26],[4,-29],[-5,-25]]); var tt=ZM([[-12,-24],[-19,-14],[-21,-2],[-14,-1],[-10,-12],[-7,-22]]); part(curve(tt,true),f.cap,pen(tt.concat([tt[0]]),[[.4,.45]])); part(curve(tb,true),f.cap,pen(tb.concat([tb[0]]),[[.36,.39]]),pen(ZM([[-13,-27],[-2,-33],[9,-44]]))+pen(ZM([[-9,-23],[3,-31],[15,-38]]))+pen(ZM([[-15,-33],[-7,-38],[1,-47]]))); }
 else if(f.hat==='topi'){ fill(curve(ZM([[-9.5,-30],[-11.5,-22],[-8,-13],[-4,-16],[-3,-25],[3,-29]]),true),f.hair||HAIR); var to=ZM([[-12,-28],[-9,-40],[2,-43],[12,-39],[15.5,-29],[3,-30]]); part(curve(to,true),f.cap||'#fffdf8',pen(to.concat([to[0]]),[[.5,.54]]),pen(ZM([[-10,-36],[2,-38],[13,-35]]))); }
 else if(f.hat==='curls'){ var cu2=ZM([[14,-28],[17.5,-34],[13,-40],[9,-46],[2,-44.5],[-4,-48],[-9,-42],[-16,-40],[-15,-32],[-19,-26],[-14,-20],[-13,-13],[-7,-14],[-4,-18],[-3,-25],[3,-26],[6,-31],[10,-29]]); part(curve(cu2,true),f.hair||HAIR,pen(cu2.concat([cu2[0]]))); }
 else if(f.hat==='long'){ var lg=ZM([[14,-27],[15.5,-34],[9,-42],[-2,-44],[-11.5,-38],[-15,-24],[-18-v[15]*.3,-7],[-20-v[15]*.7,8],[-12-v[15]*.5,10],[-5,-2],[-4,-16],[-3,-25],[3,-26],[6,-32],[10,-30]]); part(curve(lg,true),f.hair||HAIR,pen(lg.concat([lg[0]]),[[.42,.45]])); }
 else if(f.hat==='beanie'){ var be=ZM([[-11,-24],[-11,-35],[-3,-42.500],[7,-41.500],[13.500,-34],[14,-25]]); part(curve(be.concat(ZM([[2,-24]])),true),f.cap||SUN,pen(be,[[.34,.38],[.7,.73]]),pen(ZM([[-4,-30],[-3,-38]]))+pen(ZM([[3,-30],[3.500,-38.500]]))+pen(ZM([[9,-30],[8.500,-37]]))); var cu=ZM([[-12.500,-29.500],[1,-28.500],[15,-31],[15.300,-24.500],[1,-21.500],[-12.300,-23]]); part(curve(cu,true),'#fff3cf',pen(cu.concat([cu[0]]),[[.3,.34],[.8,.83]])); var pm=Z(2,-46); part('M'+n(pm[0]-5)+' '+n(pm[1])+'a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z','#fff3cf',pen([[pm[0]-4.500,pm[1]+2.500],[pm[0]-4.500,pm[1]-2.500],[pm[0]+1,pm[1]-5],[pm[0]+5,pm[1]-1],[pm[0]+4,pm[1]+3]])); }
 else if(f.hat==='cloth'){ var cl=ZM([[14,-29],[10,-39],[0,-43],[-10,-39],[-14.500,-28],[-14,-14],[-17,-2],[-6,-3],[-5,-14],[-3,-24],[4,-31]]); part(curve(cl,true),f.cloth,pen(cl.concat([cl[0]]),[[.2,.23],[.6,.63]]),pen(ZM([[-9,-34],[-9.500,-20]]))); }
 else if(f.hat==='none'){ var ha2=ZM([[14,-27],[15,-34],[9,-41.500],[-2,-43],[-10.500,-37],[-12,-25],[-10,-15],[-5,-16],[-3,-25],[3,-26],[6,-32],[10,-30]]); part(curve(ha2,true),f.hair||HAIR,pen(ha2.concat([ha2[0]]))); if(f.bun){ var bn=ZM([[-9,-34],[-17,-36],[-20,-29],[-15,-24],[-10,-27]]); part(curve(bn,true),f.hair||HAIR,pen(bn.concat([bn[0]]))); } if(f.specs) stroke(curve(ell_(Z(10.500,-18),4.200),true)+pen([Z(6.300,-18.500),Z(0,-19.500)]),thin); }
 else { var cp=ZM([[-10.800,-23.500],[-10.800,-32],[-5,-39.500],[4,-41],[11.500,-36.500],[14,-27.500]]); part(curve(cp.concat(ZM([[3,-25.500]])),true),f.cap||SUN,pen(cp,[[.3,.34],[.74,.77]])+pen(ZM([[-10.500,-23.500],[-3,-24.500],[6,-27]]),[[.5,.58]]),pen(ZM([[3,-40.500],[2,-34],[4,-28]]),[[.5,.6]])); var br=ZM([[6,-28.500],[14,-29.500],[24,-26.500],[28,-23.300],[24,-22.800],[14,-25.500],[6,-25]]); part(curve(br,true),f.cap||SUN,pen(ZM([[12,-29.700],[20,-28.300],[28,-23.500],[24,-22.500],[14,-25.400],[6,-25]]),[[.66,.72]])); }
 if(o.phones&&!f.phones) f=Object.assign({},f,{phones:o.phones});
 if(f.phones){ stroke(pen(ZM([[-1,-17],[-5,-30],[1,-44],[8,-43]])),line*1.5,f.phones); var hp=ell_(Z(-.5,-17),5.2); part(curve(hp,true),f.phones,pen(hp.concat([hp[0]]))); }
 /* strap, then the near arm over everything */
 if(o.pack!==false){ var st=[T([4,-55]),T([7.500,-44]),T([3,-30]),T([-9,-20])]; stroke(pen(st),line*2.450); stroke(pen(st),line*1.050,f.packc||SUN); }
 arm(sn,v[9],v[10],false);
 return '<g class="me" transform="translate('+n(o.x||0)+' '+n(o.y||0)+') scale('+((o.face<0?-1:1)*(o.turn||1)*k).toFixed(4)+' '+k.toFixed(4)+')">'+(o.halo===false?'':'<path d="'+HL+'" fill="#fffdf8" stroke="#fffdf8" stroke-width="'+n(line*3.600)+'" stroke-linejoin="round"/>')+S+'</g>';
}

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
function brolly(c){ var p=c.H(0,6),x=p[0],y=p[1],t=-216,e=[]; c.stroke('M'+n(x)+' '+n(y+12)+'q0 6-5 5',c.line); c.stroke('M'+n(x)+' '+n(y+12)+'V'+(t+4)+'M'+n(x-1)+' '+t+'v-8',c.line);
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
 case 'press': p=a([24,-40]); return pose({a:p[0],b:p[1],head:-20,nx:12,ny:13,np:-22,fx:-4});
 case 'strap': p=a([11,12]); return pose({a:p[0],b:p[1]});
 case 'wave': return pose({a:126+6*s,b:168+24*s,head:-7,lean:-2});
 case 'brolly': p=a([17,2]); return pose({a:p[0],b:p[1],head:-3});
 case 'pole': p=a([25,21]); return pose({a:p[0],b:p[1],lean:2}); }
 return STAND; }
