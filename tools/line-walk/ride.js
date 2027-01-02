/* ── who gives him a lift ──
   Each vehicle faces right, in scene units, with the road at y 0 and his seat at x 0. `back` goes behind him, `front` over him. */
function kit(){ var h='',s='',K_={
 part:function(p,c,o){ o=o||{}; var d=o.c?curve(p,true):poly(p); if(o.halo!==false) h+=d; s+=P0(p,{c:o.c})+(c?C(p,c,{c:o.c,off:o.off==null?2:o.off}):''); if(o.ink!==0) s+=L(p.concat([p[0]]),{c:o.c,w:o.w||3.6,g:o.g||190,wob:.5}); return K_; },
 line:function(p,w,o){ o=o||{}; s+=L(p,{c:o.c,w:w||3,k:o.g?0:1,g:o.g,wob:.35,s:o.s}); return K_; },
 tube:function(p,w,c,curved){ var d=curved?curve(p):'M'+p.map(function(q){ return q[0]+' '+q[1]; }).join('L'); s+='<path d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="'+(w+6)+'" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'; return K_; },
 dot:function(x,y,r,c,w){ s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+INK+'" stroke-width="'+(w||3.2)+'"/>'; return K_; },
 wheel:function(x,y,r,o){ o=o||{}; h+='M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0-'+2*r+' 0Z'; var g='',t=o.t||8,i,a,q=r-t-1; for(i=0;i<(o.n||10);i++){ a=i/(o.n||10)*Math.PI*2; g+='M'+n(5*Math.cos(a+.5))+' '+n(5*Math.sin(a+.5))+'L'+n(q*Math.cos(a))+' '+n(q*Math.sin(a)); }
  s+='<g transform="translate('+x+' '+y+')"><g class="wh" data-r="'+r+'"><circle r="'+r+'" fill="#46414e" stroke="'+INK+'" stroke-width="3.6"/><circle r="'+q+'" fill="'+(o.c||'#fffdf8')+'" stroke="'+INK+'" stroke-width="2.6"/><path d="'+g+'" stroke="'+INK+'" stroke-width="'+(o.sw||1.8)+'" stroke-linecap="round"/><circle r="6" fill="#d9d4de" stroke="'+INK+'" stroke-width="2.6"/></g></g>'; return K_; },
 raw:function(x){ s+=x; return K_; },
 out:function(){ return '<path d="'+h+'" fill="#fffdf8" stroke="#fffdf8" stroke-width="12" stroke-linejoin="round"/>'+s; } }; return K_; }
function rp(hy,foot,hand,o){ /* a seated pose from where the foot and the hand must be, both from the hip line on the road */ o=o||{}; var ln=o.lean||0,sx=1+46.8*Math.sin(ln*R),sy=hy+46.8*Math.cos(ln*R),h=reach([hand[0]-sx,sy-hand[1]]); return pose({hy:hy,nx:foot[0],ny:foot[1]+7,np:o.np||0,fx:foot[0]+4,fy:foot[1]+8,fp:0,lean:ln,a:h[0],b:h[1],c:h[0]+5,d:h[1]+3,head:o.head||0}); }
var U=1.25; /* scene units in one body unit */
function drv(fit,x,p,o){ o=o||{}; return man({fit:fit,pose:p,x:x,y:0,h:250,pack:false,far:false,halo:true,tote:o.tote,prop:o.prop}); }
function waver(p){ var q=p.slice(); q[9]=132; q[10]=172; q[13]=-6; return q; }

var VEH={};
VEH.bike=(function(){ var G='#1f6f5c',k=kit(),p=rp(92,[14,28],[39,100],{lean:10,head:-2});
 k.tube([[-20,-44],[6,-92]],5,'#8a8592').wheel(-22,-43,43).wheel(190,-43,43)
 .part([[-72,-54],[-62,-84],[-34,-98],[6,-94],[24,-78],[14,-74],[-8,-84],[-34,-86],[-54,-74],[-62,-52]],G,{c:1,g:120})
 .tube([[142,-126],[190,-43]],6,'#d9d4de')
 .part([[142,-62],[152,-84],[180,-98],[214,-92],[236,-66],[226,-64],[206,-82],[182,-86],[162,-76],[152,-60]],G,{c:1,g:120})
 .tube([[18,-64],[58,-32],[112,-34],[142,-110]],5,'#8a8592')
 .part([[52,-88],[110,-90],[114,-62],[102,-34],[56,-32],[44,-58]],'#cfc9d6',{g:130}).line([[56,-78],[108,-79]],2.4).line([[54,-69],[109,-70]],2.4).line([[54,-60],[106,-61]],2.4).dot(80,-44,9,'#fffdf8',2.8)
 .part([[-2,-96],[48,-94],[44,-60],[12,-58]],G,{g:110}).line([[10,-82],[36,-81]],2.4,{s:'#fff3cf'})
 .part([[90,-38],[20,-34],[-80,-44],[-84,-28],[18,-18],[92,-24]],'#e6e1ea',{g:150}).line([[-60,-37],[10,-29]],2)
 .part([[-52,-100],[-46,-112],[10,-106],[66,-102],[84,-96],[76,-88],[10,-90],[-44,-94]],'#8a5433',{c:1,g:150})
 .part([[78,-96],[88,-118],[112,-126],[138,-120],[146,-104],[134,-92],[84,-88]],G,{c:1,g:170}).line([[94,-106],[128,-108]],4,{s:'#fff3cf'})
 .line([[132,-122],[126,-140],[106,-134]],5.5).line([[112,-136],[100,-133]],9).line([[122,-138],[114,-160]],3).dot(112,-166,8,'#bfe0ff')
 .dot(152,-122,13,'#ffe08a').line([[148,-106],[160,-104]],4).dot(-56,-102,6,'#e5493f',2.8);
 return {n:'bike',back:k.out(),front:drv('rider',56,p),hi:drv('rider',56,waver(p)),pass:rp(94,[12,24],[26,104],{lean:3}),top:-250,tail:-86,nose:236}; })();
VEH.scooty=(function(){ var G='#5fb7d6',k=kit(),p=rp(88,[24,36],[40,104],{lean:3});
 k.wheel(-4,-28,28,{t:9,n:5,c:'#d9d4de',sw:3}).wheel(170,-28,28,{t:9,n:5,c:'#d9d4de',sw:3})
 .tube([[146,-96],[170,-30]],6,'#8a8592')
 .part([[36,-50],[132,-50],[138,-36],[120,-30],[40,-32]],'#4a4656',{g:140})
 .part([[-60,-42],[-62,-72],[-40,-94],[24,-96],[48,-88],[52,-52],[40,-36],[28,-38],[18,-56],[-4,-64],[-26,-56],[-36,-36]],G,{c:0,g:190}).line([[-44,-70],[-20,-76],[14,-76]],2.6).line([[-50,-80],[-58,-84]],3)
 .part([[120,-44],[126,-92],[134,-128],[148,-130],[154,-98],[150,-58],[138,-38]],G,{g:150}).line([[140,-112],[140,-64]],2.6)
 .part([[134,-50],[150,-66],[176,-66],[198,-48],[200,-36],[190,-40],[172,-52],[152,-48],[142,-38]],G,{c:1,g:120})
 .part([[-52,-96],[-44,-106],[8,-101],[66,-98],[76,-92],[60,-88],[-44,-90]],'#3a3540',{c:1,g:140})
 .line([[138,-130],[130,-142],[108,-137]],5.5).line([[116,-139],[102,-135]],9).line([[132,-142],[126,-162]],3).dot(125,-168,8,'#bfe0ff').dot(146,-138,11,'#ffe08a').dot(-62,-82,6,'#e5493f',2.8).line([[-66,-98],[-44,-102]],4.5);
 return {n:'scooty',back:k.out(),front:drv('scooty',54,p),hi:drv('scooty',54,waver(p)),pass:rp(90,[15,26],[25,98],{lean:2}),top:-246,tail:-70,nose:200}; })();
VEH.cycle=(function(){ var k=kit(),B='#2b2733';
 k.wheel(-18,-45,45,{t:5,n:14,sw:1.5}).wheel(152,-45,45,{t:5,n:14,sw:1.5})
 .line([[-18,-45],[56,-38]],4.4).line([[-18,-45],[42,-106]],4.4).line([[56,-38],[40,-116]],5).line([[43,-102],[118,-106]],5).line([[56,-38],[120,-96]],5).line([[116,-124],[122,-94],[152,-45]],5)
 .line([[-64,-58],[-52,-84],[-18,-98],[16,-84]],3.6,{c:1}).line([[104,-66],[120,-90],[150,-98],[186,-82]],3.6,{c:1})
 .line([[-46,-94],[-18,-45]],3).line([[18,-94],[-18,-45]],3).part([[-54,-98],[30,-97],[30,-90],[-54,-91]],'#a8502f',{g:120})
 .part([[20,-120],[26,-127],[58,-122],[62,-117],[40,-114],[24,-114]],'#8a5433',{c:1})
 .line([[116,-122],[112,-136],[92,-134]],4.6,{c:1}).line([[98,-135],[86,-133]],8)
 .part([[124,-132],[168,-131],[162,-98],[130,-98]],'#d9a55c',{g:110}).line([[127,-121],[166,-120]],2).line([[129,-110],[164,-109]],2).line([[138,-131],[140,-99]],2).line([[153,-131],[152,-99]],2)
 .part([[122,-134],[130,-146],[142,-142],[152,-149],[164,-142],[170,-133]],'#ff9d2e',{c:1,g:90}).dot(70,-96,5,'#ffe08a',2.4);
 function ped(a,hi){ var c=[13,31],x=c[0]+11*Math.cos(a),y=c[1]+11*Math.sin(a),p=rp(100,[x-4,y-6],[38,108],{lean:13,np:8*Math.cos(a)}); p[3]=c[0]-11*Math.cos(a)-4; p[4]=c[1]-11*Math.sin(a)+1; return man({fit:'kaka',pose:hi?waver(p):p,x:40,y:0,h:250,pack:false,halo:true,back:function(q){ var s='M'+n(c[0])+' '+n(-c[1])+'L'; q.stroke(s+n(x)+' '+n(-y),q.line*1.3); q.stroke(s+n(2*c[0]-x)+' '+n(y-2*c[1]),q.line*1.3); }}); }
 return {n:'cycle',back:k.out()+'<circle cx="56" cy="-39" r="10" fill="#fffdf8" stroke="'+INK+'" stroke-width="3"/>',live:ped,pass:rp(84,[13,16],[24,92],{lean:2}),top:-262,tail:-66,nose:200}; })();
VEH.auto=(function(){ var Y='#ffc52e',D='#3a3540',k=kit(),f=kit(),p=rp(70,[24,34],[43,86],{lean:6});
 k.part([[-84,-44],[-84,-196],[-66,-226],[150,-228],[204,-112],[206,-40]],'#f3e6cf',{g:400}).line([[-60,-208],[138,-210]],2.4)
 .part([[-56,-158],[-38,-160],[-26,-92],[46,-90],[46,-66],[-50,-66]],'#4f6fb0',{g:130}).part([[92,-88],[140,-88],[140,-70],[92,-70]],'#4f6fb0',{g:90})
 .line([[70,-220],[70,-90]],4.4).line([[172,-96],[152,-116]],4).line([[158,-112],[146,-108]],8);
 f.part([[-50,-58],[176,-58],[176,-38],[-50,-38]],Y,{g:220})
 .part([[-90,-38],[-88,-136],[-64,-138],[-54,-84],[-48,-38]],Y,{g:170}).line([[-84,-112],[-62,-113]],2.6).part([[62,-106],[84,-106],[90,-56],[62,-56]],D,{g:120})
 .part([[166,-38],[166,-100],[184,-118],[212,-104],[228,-66],[222,-44]],Y,{g:150}).dot(216,-84,10,'#fffdf8').line([[176,-76],[196,-76]],2.6).line([[176,-68],[192,-68]],2.6)
 .raw('<path d="M186-118L154-216" stroke="#bfe0ff" stroke-width="9" opacity=".75" stroke-linecap="round"/>').line([[186,-118],[154,-218]],4.4)
 .part([[-94,-134],[-94,-198],[-74,-232],[146,-234],[164,-220],[150,-212],[-54,-208],[-62,-190],[-62,-134]],D,{g:260}).line([[-86,-166],[-68,-166]],2.4,{s:'#fffdf8'}).line([[-70,-222],[130,-224]],2.2,{s:'#8a8592'})
 .wheel(-34,-27,27,{t:9,n:5,c:'#d9d4de',sw:3}).wheel(204,-25,25,{t:9,n:5,c:'#d9d4de',sw:3})
 .part([[178,-38],[186,-54],[206,-58],[228,-46],[234,-30],[222,-36],[204,-46],[190,-34]],D,{c:1,g:100}).dot(-92,-66,6,'#e5493f',2.8);
 var fr=f.out(),bk=k.out(); return {n:'auto',back:bk+drv('autod',112,p),front:fr,hi:fr,split:1,pass:rp(72,[32,34],[28,84],{lean:-2}),top:-262,tail:-96,nose:236}; })();
/* which one comes, and where there is a road for it */
var ROAD=[[1130,6330],[8600,9320]];
function onRoad(x){ return ROAD.some(function(q){ return x>q[0]&&x<q[1]; }); }
function kindAt(x){ return x<3760?'bike':x<5080?'auto':x<6400?'scooty':'cycle'; }
