var WW=1440;
var R=Math.PI/180, INK='#151515', FAR='#565656', SUN='#ffc721', GY=690;
function $(i){ return document.getElementById(i); }
function n(v){ return (+v).toFixed(1); }
function rnd(s){ return function(){ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }
function lin(id,st,h){ return '<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(h?1:0)+'" y2="'+(h?0:1)+'">'+st.map(function(s){ return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'"'+(s[2]!=null?' stop-opacity="'+s[2]+'"':'')+'/>'; }).join('')+'</linearGradient>'; }
function rad(id,c,o){ return '<radialGradient id="'+id+'"><stop offset="0" stop-color="'+c+'" stop-opacity="'+o+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>'; }
function rect(x,y,w,h,f,e){ return '<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" fill="'+f+'" '+(e||'')+'/>'; }
function circ(x,y,r,f,e){ return '<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+n(r)+'" fill="'+f+'" '+(e||'')+'/>'; }
function line(x1,y1,x2,y2,c,w,e){ return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+(e||'')+'/>'; }
function path(d,f,s,w,e){ return '<path d="'+d+'" fill="'+(f||'none')+'"'+(s?' stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"':'')+' '+(e||'')+'/>'; }
function ridge(y,a,seed,f){ var r=rnd(seed), p=[r()*6,r()*6,r()*6,r()*6]; f=f||1; return function(x){ return y-a*(.5*Math.sin(x/260*f+p[0])+.3*Math.sin(x/120*f+p[1])+.14*Math.sin(x/51*f+p[2])+.06*Math.sin(x/23*f+p[3])); }; }
function crest(fn,x0,x1,dy){ var d=''; for(var x=x0;x<=x1;x+=8) d+=(d?'L':'M')+x+' '+n(fn(x)+(dy||0)); return d; }
function under(fn,x0,x1,yb,f,e){ return path(crest(fn,x0,x1)+'L'+x1+' '+yb+'L'+x0+' '+yb+'Z',f,null,0,e); }

function mix(a,b){ var o={}; for(var k in a)o[k]=a[k]; for(k in b)o[k]=b[k]; return o; }
/* ── scenery ── */
function cloud(x,y,s,c,o){ return '<g fill="'+c+'" opacity="'+(o||1)+'" transform="translate('+x+' '+y+') scale('+s+')"><circle cx="0" cy="0" r="30"/><circle cx="38" cy="-20" r="42"/><circle cx="92" cy="-28" r="52"/><circle cx="146" cy="-12" r="40"/><circle cx="184" cy="4" r="26"/><rect x="-30" y="0" width="240" height="30" rx="15"/></g>'; }
function city(x0,x1,y,hmin,hmax,c,seed,lit,pl2){ var r=rnd(seed),s='',x=x0; while(x<x1){ var w=26+r()*48,h=hmin+r()*(hmax-hmin),t=r(); s+=rect(x,y-h,w+1,h+2,c); if(t<.25) s+=rect(x+w*.3,y-h-12,w*.4,13,c); else if(t<.4) s+=line(x+w*.5,y-h,x+w*.5,y-h-26,c,2); else if(t<.5) s+=rect(x+4,y-h-7,10,8,c);
    if(lit) for(var a=x+6;a<x+w-6;a+=9) for(var b=y-h+10;b<y-8;b+=13) if(r()<(pl2||.4)) s+=rect(a,b,4,6,lit,'opacity="'+n(.45+r()*.55)+'"'); x+=w; } return s; }
function board(x,y,a,b,s){ s=s||1; var w=Math.max(a.length*17,b.length*13.5)+44; return '<g transform="translate('+x+' '+y+') scale('+s+')">'+rect(-w/2+20,0,5,92,INK)+rect(w/2-25,0,5,92,INK)+'<rect x="'+(-w/2)+'" y="-76" width="'+w+'" height="80" rx="5" fill="'+SUN+'" stroke="'+INK+'" stroke-width="3"/><text x="0" y="-42" text-anchor="middle" font-family="Kohinoor Devanagari,Devanagari MT,sans-serif" font-weight="600" font-size="23" fill="'+INK+'">'+a+'</text><text x="0" y="-13" text-anchor="middle" font-family="PP Neue Montreal,Helvetica,sans-serif" font-weight="700" font-size="22" fill="'+INK+'">'+b+'</text></g>'; }
function local(x,y,cars,o){ var s='',w=430,h=116; o=o||{}; for(var i=0;i<cars;i++){ var a=x+i*(w+8); s+='<rect x="'+a+'" y="'+(y-h)+'" width="'+w+'" height="'+(h-14)+'" rx="'+(i===0?20:7)+'" fill="#f3eef6"/>'+rect(a,y-44,w,16,'#6a4a9c')+rect(a+(i===0?18:6),y-h+2,w-(i===0?28:12),7,'#cfc4dc')+rect(a+6,y-14,w-12,7,'#3a3346');
    for(var k=0;k<3;k++){ var dx=a+58+k*138; s+=rect(dx,y-92,38,78,'#2c2438')+line(dx+19,y-92,dx+19,y-14,'#b9aecb',2)+rect(dx+2,y-90,15,40,'#ffdf93','opacity=".55"'); }
    for(k=0;k<9;k++){ var wx=a+14+k*46; if((k-1)%3===0) continue; s+='<rect x="'+wx+'" y="'+(y-90)+'" width="34" height="32" rx="3" fill="#ffdf93"/>'+path('M'+wx+' '+(y-80)+'h34M'+wx+' '+(y-70)+'h34',null,'#a08fb8',1.5); }
    if(i===0) s+='<rect x="'+(a+7)+'" y="'+(y-94)+'" width="14" height="38" rx="5" fill="#33415c"/>'+circ(a+13,y-36,4,'#fff6d0');
    for(k=0;k<4;k++) s+=circ(a+50+k*16+(k>1?w-162:0),y-5,7,'#26212e'); } return s; }

function board2(x,y,b){ var w=b.length*14+44; return '<g transform="translate('+x+' '+y+')">'+rect(-w/2+16,0,5,92,INK)+rect(w/2-21,0,5,92,INK)+'<rect x="'+(-w/2)+'" y="-50" width="'+w+'" height="54" rx="5" fill="'+SUN+'" stroke="'+INK+'" stroke-width="3"/><text x="0" y="-15" text-anchor="middle" font-family="PP Neue Montreal,Helvetica,sans-serif" font-weight="700" font-size="22" fill="'+INK+'">'+b+'</text></g>'; }
/* rows of tea, following the shape of the hill and opening out towards you */
function tea(id,fn,x0,x1,yb,c,sp,gr){ var s='<clipPath id="'+id+'"><path d="'+crest(fn,x0,x1)+'L'+x1+' '+yb+'L'+x0+' '+yb+'Z"/></clipPath><g clip-path="url(#'+id+')">'+rect(x0,0,x1-x0,yb,c[0]),o=sp*.3,i=0; while(o<yb){ var w=sp*.7; var g=(function(oo){ return function(x){ return fn(x)+oo*(1+.1*Math.sin(x/170+oo/90)); }; })(o);
    s+='<path d="'+crest(g,x0,x1)+'" fill="none" stroke="'+c[1]+'" stroke-width="'+n(w)+'" stroke-linecap="round" stroke-dasharray="0.1 '+n(w*.86)+'" stroke-dashoffset="'+((i*37)%50)+'"/><path d="'+crest(g,x0,x1,-w*.2)+'" fill="none" stroke="'+c[2]+'" stroke-width="'+n(w*.5)+'" stroke-linecap="round" stroke-dasharray="0.1 '+n(w*.86)+'" stroke-dashoffset="'+((i*37)%50)+'"/>';
    o+=sp; sp*=gr; i++; } return s+'</g>'; }
function silver(x,y,h,c,t){ var s=line(x,y,x+h*.02,y-h,t||'#6b6a5a',h*.022),r=rnd(Math.round(x)+7); for(var i=0;i<8;i++){ var q=.42+i*.075; s+='<ellipse cx="'+n(x+(r()-.5)*h*.16)+'" cy="'+n(y-h*q)+'" rx="'+n(h*(.13-.011*i))+'" ry="'+n(h*.052)+'" fill="'+c+'"/>'; } return s; }
function pine(x,y,h,c,sn){ var s=rect(x-h*.02,y-h*.12,h*.04,h*.12,'#3c3a45'); for(var i=0;i<4;i++){ var w=h*(.23-.045*i),b=y-h*(.08+.21*i),t=b-h*.34; s+=path('M'+n(x-w)+' '+n(b)+'L'+n(x)+' '+n(t)+'L'+n(x+w)+' '+n(b)+'Z',c); if(sn) s+=path('M'+n(x-w)+' '+n(b)+'L'+n(x)+' '+n(t)+'L'+n(x-w*.1)+' '+n(b-h*.06)+'L'+n(x-w*.5)+' '+n(b-h*.02)+'Z',sn); } return s; }
function crag(pts,seed,it){ var r=rnd(seed); for(var i=0;i<it;i++){ var q=[pts[0]]; for(var j=1;j<pts.length;j++){ var a=pts[j-1],b=pts[j],L=Math.hypot(b[0]-a[0],b[1]-a[1]); q.push([(a[0]+b[0])/2+(r()-.5)*L*.1,(a[1]+b[1])/2+(r()-.5)*L*.2],b); } pts=q; } return pts; }
/* a snow range: warm lit faces, blue shadow faces */
function range(keys,seed,yb,lit,shade){ var p=crag(keys,seed,4), s=path('M'+keys[0][0]+' '+yb+'L'+p.map(function(a){return n(a[0])+' '+n(a[1]);}).join('L')+'L'+keys[keys.length-1][0]+' '+yb+'Z',lit), r=rnd(seed+3);
  for(var k=1;k<keys.length-1;k+=2){ var S=keys[k],V=keys[k+1],seg=p.filter(function(a){return a[0]>=S[0]&&a[0]<=V[0];}), H=V[1]-S[1], z='', m=7; for(var i=1;i<=m;i++){ var t=1-i/m; z+='L'+n(S[0]+(i%2?-1:1)*H*.09*(t+.3)+(V[0]-S[0])*.1*(1-t)*-1+t*H*.1)+' '+n(S[1]+t*(yb-S[1])); }
    s+=path('M'+n(S[0])+' '+n(S[1])+'L'+seg.map(function(a){return n(a[0])+' '+n(a[1]);}).join('L')+'L'+n(V[0]+30)+' '+yb+z+'Z',shade); } return s; }
function mist(id,y,h,c,o){ return '<defs>'+lin(id,[[0,c,0],[.5,c,o],[1,c,0]])+'</defs>'+rect(0,y,WW,h,'url(#'+id+')'); }
function tuft(x,y,c){ return path('M'+x+' '+y+'q-2-9-8-12M'+x+' '+y+'q0-11 1-16M'+x+' '+y+'q3-9 9-11',null,c,2.4); }

var S={};
/* 1 · Ghatkopar, sunrise */
S.bombay=function(p,o){ o=o||{}; var s='<defs>'+lin(p+'s',[[0,'#f3b9b3'],[.34,'#f9d2bd'],[.66,'#ffe3c4'],[1,'#fff0d6']])+rad(p+'g','#ff9a4d',.75)+'</defs>'+rect(0,0,WW,810,'url(#'+p+'s)');
  s+=circ(930,470,330,'url(#'+p+'g)')+circ(930,470,82,'#ff8742');
  s+=path('M0 180q260-26 520 6t520-14q260-14 400 10v26q-200-22-420-4t-520 4q-280-22-500 0z','#fff3e4',null,0,'opacity=".5"');
  s+=city(760,WW,596,110,270,'#f0b7a2',41)+city(0,760,596,20,80,'#f0b7a2',43)+city(780,WW,606,70,200,'#d98f8c',87,'#ffe2a8',.16)+city(0,780,606,20,66,'#d98f8c',61,'#ffe2a8',.16)+city(700,WW,616,50,150,'#a8668a',133,'#ffd886',.34)+city(0,700,616,18,60,'#a8668a',77,'#ffd886',.3);
  s+=rect(0,600,WW,100,'#7d4f76');
  for(var x=60;x<WW;x+=230) s+=line(x,600,x,506,'#5b3b5e',4)+line(x,518,x+62,518,'#5b3b5e',3)+line(x,540,x+62,520,'#5b3b5e',2);
  s+=path('M0 526H1440M0 544q115 9 230 0t230 0t230 0t230 0t230 0t230 0t230 0',null,'#5b3b5e',1.6);
  if(o.train!==false) s+=local(o.tx==null?470:o.tx,GY-2,4);
  s+=rect(0,GY,WW,120,'#f1ddcb')+rect(0,GY,WW,13,SUN)+rect(0,GY+13,WW,3,'#c9a98f'); for(x=20;x<WW;x+=120) s+=line(x,GY+16,x-46,810,'#e0c6b1',2);
  if(o.stairs!==false){ var a=1110,i,st=''; for(i=0;i<9;i++) st+='L'+(a+i*26)+' '+(GY-i*21)+'L'+(a+i*26)+' '+(GY-(i+1)*21); s+=path('M'+a+' '+GY+st.slice(0)+'L1440 '+(GY-189)+'L1440 '+(GY-163)+'L'+(a+8*26+30)+' '+(GY-163)+'L'+(a+50)+' '+GY+'Z','#4b3452'); s+=path('M'+(a+6)+' '+(GY-52)+'L'+(a+8*26+6)+' '+(GY-52-176)+'L1440 '+(GY-52-176),null,'#4b3452',5); for(i=0;i<9;i+=2) s+=line(a+i*26+8,GY-i*21-18,a+i*26+8,GY-i*21-52,'#4b3452',3); for(x=1350;x<WW;x+=34) s+=line(x,GY-189,x,GY-228,'#4b3452',3); s+=rect(1392,GY-163,14,163,'#4b3452'); }
  if(o.board!==false) s+=board(o.bx||860,GY-92,'घाटकोपर','Ghatkopar',1);
  return s; };
/* 2 · tea hills, morning */
S.tea=function(p){ var s='<defs>'+lin(p+'s',[[0,'#a9d8e6'],[.5,'#d8efe6'],[1,'#fdf6d8']])+rad(p+'g','#fff3b8',.95)+'</defs>'+rect(0,0,WW,810,'url(#'+p+'s)')+circ(1290,230,230,'url(#'+p+'g)')+circ(1290,230,50,'#ffeb94');
  s+=under(ridge(330,110,11),0,WW,700,'#b4d5cf')+under(ridge(380,120,29),0,WW,700,'#8fc0b0')+mist(p+'m1',330,150,'#f4fbf0',.75);
  s+=tea(p+'t1',ridge(450,120,5,.8),0,WW,720,['#4f9464','#67ab6c','#86c27a'],11,1.08)+mist(p+'m2',440,130,'#f4fbf0',.5);
  [[60,580,190],[1180,520,200],[1236,532,150],[1392,540,220],[2420,540,210],[2476,552,160]].forEach(function(q,i){ s+=silver(q[0],q[1],q[2],i%2?'#4f8c60':'#5c9a6a'); });
  s+=tea(p+'t2',ridge(560,95,17,.9),0,WW,760,['#2f7a4d','#449257','#68b365'],17,1.13);
  s+=rect(0,GY,WW,120,'#c98d5b')+rect(0,GY,WW,7,'#e0aa75');
  if(WW>1600) s+=board2(1290,GY-92,'Tea hills'); return s; };
S.teaFront=function(p){ var f=ridge(760,16,3,1.4); return tea(p+"t3",f,-20,WW+20,830,['#1f5f3b','#2f7d49','#55a257'],40,1.1); };
/* 3 · Pamban Bridge, heavy rain */
S.rain=function(p){ var r=rnd(9),s='<defs>'+lin(p+'s',[[0,'#4b5c70'],[.5,'#7c8fa1'],[1,'#b7c4cc']])+lin(p+'w',[[0,'#8fa6b2'],[.4,'#56788a'],[1,'#2f5468']])+lin(p+'d',[[0,'#9aa5ad'],[1,'#6d7a85']])+'</defs>'+rect(0,0,WW,810,'url(#'+p+'s)'),x,i;
  s+=cloud(-60,190,1.7,'#3f4f62',.9)+cloud(300,150,2.1,'#46576b',.95)+cloud(760,180,1.8,'#3b4a5d',.9)+cloud(1120,150,2,'#435468',.95)+cloud(120,240,1.3,'#5f7184',.7)+cloud(940,240,1.5,'#5a6c80',.7);
  s+=rect(0,446,WW,260,'url(#'+p+'w)');
  /* the rail bridge: low piers, the lifting span */
  for(x=-10;x<WW;x+=44) if(x<770||x>1000) s+=rect(x,426,12,30,'#34465a'); s+=rect(0,418,770,8,'#2b3b4d')+rect(1004,418,436,8,'#2b3b4d')+rect(762,404,22,60,'#2b3b4d')+rect(990,404,22,60,'#2b3b4d');
  s+=path('M784 424V372L812 344H962L990 372V424Z',null,'#2b3b4d',5); for(x=812;x<980;x+=30) s+=path('M'+x+' 346V424M'+x+' 346L'+(x+30)+' 424M'+(x+30)+' 346L'+x+' 424',null,'#2b3b4d',2.4);
  for(i=0;i<46;i++){ var wy=462+i*4.6, wx=(r()*1500)-40, l=20+i*1.3; s+=path('M'+n(wx)+' '+n(wy)+'q'+n(l/4)+' -5 '+n(l/2)+' 0t'+n(l/2)+' 0',null,i%3?'#a9c0ca':'#dfeaee',1.3+i*.02,'opacity=".6"'); }
  /* fishing boats */
  function boat(bx,by,k,c,c2){ return '<g transform="translate('+bx+' '+by+') scale('+k+')">'+path('M-60-12Q0 14 74-22L58 8Q0 22-44 8Z',c)+path('M-60-12Q0 14 74-22',null,c2,5)+line(6,0,6,-64,'#26323f',3)+path('M6-60L44-10H6Z','#dfe5e6',null,0,'opacity=".8"')+'</g>'; }
  s+=boat(210,540,.9,'#1f6f8b','#e5484d')+boat(1190,572,1.15,'#c5463f','#f2f0e6');
  /* the deck he walks on, wet */
  s+=rect(0,GY-46,WW,8,'#dfe5e8')+rect(0,GY-38,WW,38,'#aab5bd'); for(x=14;x<WW;x+=64) s+=rect(x,GY-36,42,28,'#8996a1');
  s+=rect(0,GY,WW,120,'url(#'+p+'d)')+rect(0,GY,WW,4,'#d5dde1'); for(i=0;i<9;i++) s+='<ellipse cx="'+(70+i*168)+'" cy="'+(GY+34+(i%3)*24)+'" rx="'+(54+(i%4)*16)+'" ry="6" fill="#c3ced5" opacity=".5"/>';
  return s; };
S.drops=function(p,w,h,nn){ var r=rnd(23),s='<g stroke="#eaf2f6" stroke-linecap="round">',i; for(i=0;i<(nn||190);i++){ var x=r()*(w||1440)+30,y=r()*(h||800),l=20+r()*34; s+='<line x1="'+n(x)+'" y1="'+n(y)+'" x2="'+n(x-l*.28)+'" y2="'+n(y+l)+'" stroke-width="'+n(1+r()*1.1)+'" opacity="'+n(.25+r()*.5)+'"/>'; } s+='</g>'; return s; };
/* 4 · Jaipur, noon */
function hawa(x,y,k){ var s='',B=44,tiers=[[8,74],[8,74],[6,66],[4,58],[2,52]],yy=y,t,b; for(t=0;t<5;t++){ var c=tiers[t][0],h=tiers[t][1],w=c*B,x0=-w/2; s+=rect(x0-4,yy-h,w+8,h,'#d97f67')+rect(x0-8,yy-h-3,w+16,6,'#fbe4d2'); for(b=0;b<c;b++){ var bx=x0+b*B; s+=rect(bx+4,yy-h+17,B-8,h-20,'#eda28a')+path('M'+(bx+2)+' '+(yy-h+18)+'Q'+(bx+B/2)+' '+(yy-h-9)+' '+(bx+B-2)+' '+(yy-h+18)+'Z','#c9654f')+line(bx+B/2,yy-h+4,bx+B/2,yy-h-5,'#fbe4d2',2);
      s+=path('M'+(bx+11)+' '+(yy-8)+'V'+(yy-h+35)+'q0-10 11-11q11 1 11 11V'+(yy-8)+'Z','#8d3d35')+path('M'+(bx+11)+' '+(yy-h*.42)+'h22M'+(bx+22)+' '+(yy-h+25)+'V'+(yy-8),null,'#f6c7b0',1.6)+rect(bx+6,yy-9,B-12,4,'#fbe4d2'); } yy-=h; }
  s+=path('M-26 '+yy+'Q0 '+(yy-44)+' 26 '+yy+'Z','#c9654f')+line(0,yy-22,0,yy-44,'#fbe4d2',3)+circ(0,yy-46,4,SUN); return '<g transform="translate('+x+' '+y+') scale('+k+') translate(0 '+(-y)+')">'+s+'</g>'; }
S.jaipur=function(p){ var s='<defs>'+lin(p+'s',[[0,'#ffd88a'],[.45,'#ffe9b8'],[1,'#fff6de']])+rad(p+'g','#fffbe0',1)+'</defs>'+rect(0,0,WW,810,'url(#'+p+'s)'),x,i; s+=circ(1060,190,300,'url(#'+p+'g)')+circ(1060,190,118,'#fff3bf','opacity=".8"')+circ(1060,190,70,'#fffdf0');
  s+=under(ridge(500,70,61),0,WW,700,'#f3cf9a')+under(ridge(540,60,19,1.3),0,WW,700,'#eab883');
  /* fort wall on the ridge */ var f=ridge(500,70,61); for(x=0;x<700;x+=16) s+=rect(x,f(x)-14,17,18,'#e6ba85')+(x%32?'':rect(x+2,f(x)-20,9,7,'#e6ba85'));
  /* the pink street */ for(i=0;i<5;i++){ x=-30+i*212; s+=rect(x,480,206,212,i%2?'#e39a80':'#dd8d74')+rect(x-3,474,212,9,'#fbe4d2'); for(var a=0;a<4;a++){ var ax=x+12+a*48; s+=path('M'+ax+' 560v-34q0-16 18-18q18 2 18 18v34z','#a94f43')+path('M'+ax+' 690v-62q0-22 18-25q18 3 18 25v62z','#8d3d35'); } s+=rect(x,574,206,6,'#fbe4d2'); }
  s+=hawa(1206,GY,1.16);
  s+=rect(0,GY,WW,120,'#edc088')+rect(0,GY,WW,6,'#f8d9a8'); for(i=0;i<26;i++) s+=line((i*167)%WW,GY+22+(i*29)%84,(i*167)%WW+26,GY+22+(i*29)%84,'#d9a468',2.4);
  /* kites */ function kite(x,y,c,t){ return '<g transform="translate('+x+' '+y+') rotate('+t+')">'+path('M0-22L17 0L0 24L-17 0Z',c)+path('M0-22V24M-17 0Q0-11 17 0',null,'#fff',1.4)+path('M0 24q9 15-2 27t3 24',null,c,2)+'</g>'; } s+=kite(986,344,'#e5484d',18)+kite(1408,250,'#2456d6',-14)+kite(1342,120,'#13a150',10);
  return s; };
S.heat=function(){ var s='',i; for(i=0;i<9;i++) s+=path('M'+(40+i*166)+' '+(GY-13-(i%3)*9)+'q12-8 24 0t24 0t24 0',null,'#fffaf0',2.6,'opacity=".75"'); return s; };
/* 5 · Brahmatal, snow */
var climb=function(x){ function b(a,c){ return .5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,(x-a)/(c-a)))); } return 690-226*(b(110,1200)-b(1480,2120)); };
S.snow=function(p){ var s='<defs>'+lin(p+'s',[[0,'#5f8fc4'],[.42,'#a5c6e4'],[.75,'#f6ddd0'],[1,'#fbe9dc']])+lin(p+'n',[[0,'#ffffff'],[1,'#d5e3f2']])+'</defs>'+rect(0,0,WW,810,'url(#'+p+'s)'),x,i,r=rnd(31);
  s+=range([[-60,520],[120,330],[250,452],[400,286],[540,440],[650,372],[760,470],[1000,178],[1180,392],[1290,262],[1440,430],[1640,300],[1780,420],[1960,236],[2120,410],[2260,350],[2300,470]],15,640,'#ffe9da','#8fadd2');
  s+=mist(p+'m',400,190,'#f4ecec',.85)+under(ridge(580,60,71,1.5),0,WW,760,'#9fb9d6');
  var f=ridge(580,60,71,1.5); for(x=10;x<WW;x+=24+r()*22) s+=pine(x,f(x)+14,50+r()*44,'#3f6280','#e3edf7');
  s+=under(climb,0,WW,820,'url(#'+p+'n)')+path(crest(climb,0,WW),null,'#ffffff',5);
  s+=path('M0 800Q500 740 1000 640T'+WW+' 760V810H0Z','#c6d8ec',null,0,'opacity=".45"');
  s+=pine(36,climb(36)+10,190,'#274a63','#f4f8fc')+pine(112,climb(112)+16,132,'#31566f','#f4f8fc')+pine(1452,climb(1452)+10,180,'#274a63','#f4f8fc')+pine(1900,climb(1900)+14,150,'#31566f','#f4f8fc')+pine(2040,climb(2040)+12,200,'#274a63','#f4f8fc')+tent(1290,climb(1290)+10,.95,'#f2703f','#b9431f')+tent(1398,climb(1398)+10,.72,'#ffb52e','#c97a10');
  return s; };
S.flakes=function(w,h,c){ var r=rnd(77),s='',i; for(i=0;i<(c||150);i++) s+=circ(r()*(w||1440),r()*(h||800),1.2+r()*3.2,'#fff','opacity="'+n(.45+r()*.55)+'"'); return s; };
function tent(x,y,k,c,c2){ return '<g transform="translate('+x+' '+y+') scale('+k+')">'+path('M-62 0Q-44-62 0-66Q44-62 62 0Z',c)+path('M0-66Q-10-30-22 0H22Q12-30 0-66Z',c2)+path('M-62 0Q-44-62 0-66Q44-62 62 0',null,INK,2,'opacity=".5"')+'</g>'; }
/* 6 · Marine Drive, sunset */
S.marine=function(p,o){ o=o||{}; var r=rnd(53),s='<defs>'+lin(p+'s',[[0,'#1f2a56'],[.3,'#5b4684'],[.52,'#b95f86'],[.66,'#f28a62'],[.74,'#ffc873']])+lin(p+'w',[[0,'#f7a768'],[.35,'#a85f84'],[1,'#2d3566']])+rad(p+'g','#ffd27a',.9)+'</defs>'+rect(0,0,WW,810,'url(#'+p+'s)'),i,x;
  for(i=0;i<70;i++) s+=circ(r()*WW,80+r()*220,.8+r()*1.3,'#fff','opacity="'+n(.3+r()*.7)+'"');
  s+=path('M0 400q300-30 620 0t820-16v20q-420 30-820 10t-620 4z','#ff9f78',null,0,'opacity=".35"')+path('M200 456q260-20 520 2t720-10v12q-380 24-700 8t-540 2z','#ffd39a',null,0,'opacity=".4"');
  var hz=566, sx=o.sx||500; s+=circ(sx,hz-6,260,'url(#'+p+'g)')+circ(sx,hz-8,74,'#fff0b0');
  s+=under(ridge(hz-26,40,90,1.2),900,WW,hz+4,'#6b4778')+city(980,WW,hz+2,26,120,'#4a3567',19,'#ffdf93',.5)+city(820,1000,hz+2,10,44,'#5d4174',29,'#ffdf93',.4);
  s+=rect(0,hz,WW,130,'url(#'+p+'w)'); for(i=0;i<34;i++){ var y=hz+5+i*3.6,w=(16+i*4.4)*(.5+r()*.7); s+=rect(sx-w/2+(r()-.5)*26,y,w,2.3,'#ffe9a8','opacity="'+n(.85-i*.016)+'" rx="1"'); }
  for(i=0;i<40;i++) s+=line(r()*WW,hz+10+r()*110,0,0,'none',0); for(i=0;i<30;i++){ x=r()*WW; var yy=hz+14+r()*104; s+=rect(x,yy,18+r()*46,1.6,'#ffc59a','opacity=".28"'); }
  /* the necklace: lamps sweeping round the bay, and their light in the water */
  s+=path('M1460 660Q1200 612 850 '+(hz+3),null,'#3a2a55',7); for(i=0;i<26;i++){ var t=1-Math.pow(1-i/25,1.5), a=1-t, bx=a*a*1460+2*a*t*1200+t*t*850, by=a*a*660+2*a*t*612+t*t*(hz+3), k=1-t*.78; s+=line(bx,by,bx,by-30*k,'#2a2044',1.8*k)+circ(bx,by-32*k,9*k,'#ffd66b','opacity=".35"')+circ(bx,by-32*k,3.6*k,'#fff2c0')+rect(bx-1.4*k,by+8,2.8*k,34*k,'#ffd66b','opacity=".5"'); }
  /* tetrapods, then the sea wall and the promenade */
  for(x=-20;x<1460;x+=50) s+='<g transform="translate('+x+' '+(652+(x%100?6:0))+') rotate('+((x*7)%60-30)+')">'+path('M0 0L-20 16M0 0L20 14M0 0L-2-20',null,'#3b3158',13)+'</g>';
  s+=rect(0,GY-26,WW,10,'#f0c3a0')+rect(0,GY-16,WW,16,'#b77f86')+rect(0,GY,WW,120,'#5c466f')+rect(0,GY,WW,4,'#8a6584'); for(x=-40;x<WW;x+=90) s+=line(x+40,GY+4,x-10,810,'#6b5380',2);
  if(o.wire){ s+=lamp(130,GY,346)+lamp(1352,GY,346); var d='',X; for(X=130;X<=1352;X+=14) d+=(d?'L':'M')+X+' '+n(352+184*((X-130)/1222)*(1-(X-130)/1222)); s+=path(d,null,'#1c1733',2.6); } return s; };
function lamp(x,y,h,on){ return rect(x-2.5,y-h,5,h,'#1c1733')+path('M'+x+' '+(y-h)+'q0-16 18-16h10',null,'#1c1733',5)+(on===false?'':circ(x+32,y-h-10,46,'#ffd66b','opacity=".22"')+circ(x+32,y-h-10,24,'#ffd66b','opacity=".35"'))+path('M'+(x+22)+' '+(y-h-16)+'h20l-4 9h-12z','#1c1733')+circ(x+32,y-h-6,5,'#fff3c8'); }
/* Dal Lake */
S.dal=function(p){ var s='<defs>'+lin(p+'s',[[0,'#6d7fb8'],[.35,'#c79ac0'],[.56,'#ffc7a6'],[.6,'#ffe3bd']])+lin(p+'w',[[0,'#ffd9b8',.25],[1,'#33417a',.8]])+rad(p+'g','#ffe6a8',.9)+'</defs>',H=480,g=rect(0,0,WW,H,'url(#'+p+'s)')+circ(860,H-60,240,'url(#'+p+'g)')+circ(860,H-60,44,'#fff3c4');
  g+=range([[-60,420],[180,220],[360,360],[560,250],[700,388],[960,300],[1080,380],[1250,190],[1500,400]],44,H,'#f0c3c4','#8e86b8')+under(ridge(430,60,8,1.2),0,WW,H,'#6f6fa3')+under(ridge(462,40,28,2),0,WW,H,'#4d5688');
  function hb(x,w){ return rect(x,H-44,w,40,'#7a4a3f')+rect(x-8,H-52,w+16,9,'#a8654f')+rect(x-10,H-6,w+22,8,'#4e2f33')+Array.from({length:Math.floor(w/26)},function(_,i){return rect(x+10+i*26,H-34,13,20,'#ffdf93');}).join(''); } g+=hb(60,210)+hb(300,170)+hb(1110,230);
  for(var i=0;i<12;i++) g+=path('M'+(500+i*26)+' '+H+'q-6-'+(40+(i*17)%34)+' 0-'+(70+(i*23)%50)+'q8 40 2 '+(70+(i*23)%50)+'z','#3f4a7a');
  s+='<g id="'+p+'k">'+g+'</g><g transform="translate(0 '+(H*2)+') scale(1 -1)" opacity=".9"><use href="#'+p+'k"/></g>'+rect(0,H,WW,330,'url(#'+p+'w)'); var r=rnd(12); for(i=0;i<60;i++) s+=rect(r()*WW,H+6+Math.pow(r(),1.4)*310,30+r()*110,1.8,'#fff3e0','opacity="'+n(.12+r()*.3)+'"');
  return s; };
function shikara(x,y,k){ var b='<g transform="translate('+x+' '+y+') scale('+k+')">'; b+='<ellipse cx="0" cy="18" rx="250" ry="9" fill="#1d2450" opacity=".35"/>'; b+=path('M-262-34Q-180 6 0 8Q190 8 292-46Q226 30 60 30H-90Q-210 26-262-34Z','#8a4a32')+path('M-262-34Q-180 6 0 8Q190 8 292-46',null,SUN,5); b+=line(-96,4,-96,-116,'#5d2f28',5)+line(66,4,66,-116,'#5d2f28',5)+path('M-122-112Q-15-160 92-112V-98q-10 12-21 0q-11 12-22 0q-11 12-21 0q-11 12-22 0q-11 12-21 0q-11 12-22 0q-11 12-21 0q-11 12-22 0q-11 12-21 0q-10 12-21 0z','#d8433f')+path('M-122-112Q-15-160 92-112',null,SUN,5); b+=rect(-88,-14,146,20,'#d8433f','rx="8"')+rect(-88,-44,16,40,'#b73531','rx="7"'); return b+'</g>'; }


S.holi=function(p){ var C=['#e6267e','#ffb81c','#12a05f','#2f6bff','#ff6a1f','#8d3bd1'],r=rnd(88),s='<defs>'+lin(p+'h',[[0,'#fff0d6'],[1,'#fff8ec']])+'<filter id="'+p+'f" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="5" seed="4" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="210" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="2"/></filter>'+C.map(function(c,i){return '<radialGradient id="'+p+'c'+i+'"><stop offset="0" stop-color="'+c+'"/><stop offset=".62" stop-color="'+c+'" stop-opacity=".85"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>';}).join('')+'</defs>'+rect(0,0,WW,810,'url(#'+p+'h)'),i;
 for(i=0;i<5;i++){ var x=-20+i*310; s+=rect(x,270,300,420,i%2?'#f5d3ad':'#f0c69b')+rect(x-5,262,310,12,'#fff7e6')+path('M'+(x+90)+' 690v-170q0-60 60-66q60 6 60 66v170z','#d09a70')+rect(x+38,330,44,70,'#d09a70','rx="22"')+rect(x+218,330,44,70,'#d09a70','rx="22"'); }
 s+=rect(0,GY,WW,120,'#f6dfc0')+'<g filter="url(#'+p+'f)">'; [[300,330,260,0],[560,250,240,1],[900,300,280,4],[1150,400,250,3],[400,570,220,5],[760,520,240,0],[1060,610,210,2],[1290,260,200,1],[170,610,190,2],[690,690,210,1]].forEach(function(q){ s+=circ(q[0],q[1],q[2],'url(#'+p+'c'+q[3]+')'); }); s+='</g>';
 for(i=0;i<260;i++){ var a=r()*6.28,d=80+Math.pow(r(),.7)*680; s+=circ(740+Math.cos(a)*d,450+Math.sin(a)*d*.62,1.5+r()*r()*10,C[Math.floor(r()*6)]); } return s; };
S.dalboat=function(p){ return S.dal(p)+shikara(690,664,1.15); };
