/* new places, interiors and the map. Flat shapes in; paint.js turns them into watercolour */
function dress(x,y,k,c,kind){ var s='<g transform="translate('+n(x)+' '+n(y)+') scale('+k+')">'; s+=circ(0,-92,8,'#e9cdb0')+line(0,-84,0,-76,'#e9cdb0',5);
 if(kind===1) s+=path('M-16-78Q0-70 16-78L22-44L14-42L16 0H-16L-14-42L-22-44Z',c); else if(kind===2) s+=path('M-17-78Q0-70 17-78L24-42H14V-38H-14V-42H-24Z',c)+path('M-13-38H13L11 0H3L0-28L-3 0H-11Z','#4b5a78'); else s+=path('M-10-78Q0-70 10-78L14-50Q24-20 30 0H-30Q-24-20-14-50Z',c);
 return s+line(0,0,0,12,'#8a6a55',3)+rect(-14,11,28,4,'#8a6a55')+'</g>'; }
function rack(x,y,w,cs){ var s=line(x,y,x,y-78,'#7a5c4a',4)+line(x+w,y,x+w,y-78,'#7a5c4a',4)+line(x-6,y-78,x+w+6,y-78,'#7a5c4a',4),i,m=Math.floor((w-10)/18); for(i=0;i<m;i++) s+=path('M'+(x+8+i*18)+' '+(y-74)+'h13l3 46h-19z',cs[i%cs.length]); return s; }
function plant(x,y,k,c){ var s='<g transform="translate('+x+' '+y+') scale('+k+')">',a; for(a=-60;a<=60;a+=20) s+=path('M0-30Q'+(a*.5)+' -74 '+(a*.95)+' '+(-78+Math.abs(a)*.5)+'Q'+(a*.3)+' -56 0-30Z',a%40?c:'#3f7f5a'); return s+path('M-18-32H18L13 0H-13Z','#d98d5c')+'</g>'; }
function shopw(x,y,w,h,c,sign,ds){ var s=rect(x,y-h,w,h,c)+rect(x+12,y-h+38,w-24,h-50,'#fff3dc')+rect(x+12,y-h+38,w-24,12,'#fbe0b8')+rect(x,y-h,w,26,sign),i; for(i=0;i<ds.length;i++) s+=dress(x+12+(w-24)*(i+.5)/ds.length,y-28,(h-70)/112,ds[i][0],ds[i][1]); return s; }
function escal(x1,y1,x2,y2,c){ var dx=x2-x1,dy=y2-y1,s=path('M'+x1+' '+y1+'L'+x2+' '+y2+'L'+(x2+(dx>0?34:-34))+' '+y2+'L'+(x2+(dx>0?34:-34))+' '+(y2+22)+'L'+x2+' '+(y2+26)+'L'+(x1)+' '+(y1+26)+'L'+(x1-(dx>0?34:-34))+' '+(y1+22)+'L'+(x1-(dx>0?34:-34))+' '+y1+'Z',c||'#8b8fa6'),i,m=Math.round(Math.abs(dx)/20); s+=path('M'+x1+' '+(y1-46)+'L'+x2+' '+(y2-46)+'V'+(y2-4)+'L'+x1+' '+(y1-4)+'Z','#cfe6ee')+path('M'+(x1-(dx>0?24:-24))+' '+(y1-46)+'H'+x1+'L'+x2+' '+(y2-46)+'h'+(dx>0?24:-24),null,'#4a4560',7); for(i=0;i<m;i++) s+=line(x1+dx*i/m,y1+dy*i/m,x1+dx*(i+1)/m,y1+dy*i/m,'#5f6078',2.4); return s; }
function rail(x,y,w){ var s=rect(x,y-44,w,44,'#d3e9ee')+rect(x,y-48,w,7,'#8a6450'),i; for(i=x+10;i<x+w;i+=70) s+=line(i,y-42,i,y,'#a9c9d2',3); return s; }
function slab(x,y,w){ return rect(x,y,w,20,'#e7b98c')+rect(x,y+20,w,6,'#c98f63'); }

/* the mall hall he steps into */
S.mall=function(p){ var s='<defs>'+lin(p+'s',[[0,'#fff6e2'],[1,'#ffe0b8']])+rad(p+'g','#fff6cf',.95)+'</defs>'+rect(0,0,WW,810,'url(#'+p+'s)'),i,x;
 s+=path('M300 0H1140L1010 150H430Z','#bfe3ee'); for(i=0;i<=6;i++) s+=line(300+i*140,0,430+i*96.600,150,'#7fb0c0',4); s+=line(343,50,1097,50,'#7fb0c0',4)+line(386,100,1054,100,'#7fb0c0',4)+circ(720,210,250,'url(#'+p+'g)');
 [[0,410,0],[1030,410,1]].forEach(function(q){ var a=q[0]; s+=shopw(a+20,300,180,140,q[2]?'#e98c74':'#8ec3b4',q[2]?'#b94e46':'#2f7d78',[['#f2b632',0],['#d5557a',1]])+shopw(a+214,300,176,140,q[2]?'#9db8dc':'#f2c56b',q[2]?'#3b5f9f':'#c27a2c',[['#3f6fb5',1],['#e5604b',0]]);
  s+=shopw(a+20,490,180,140,q[2]?'#c9a0c8':'#e5a0a0',q[2]?'#7a4a86':'#a84450',[['#5aa98a',1],['#f2b632',2]])+shopw(a+214,490,176,140,q[2]?'#8ec3b4':'#a9c0e0',q[2]?'#2f7d78':'#3b5f9f',[['#e5604b',0],['#7a4a86',1]]); });
 [0,1030].forEach(function(a){ s+=slab(a,300,410)+rail(a,300,410)+slab(a,490,410)+rail(a,490,410); });
 s+=slab(410,300,620)+rail(410,300,620);
 s+=shopw(-20,690,250,172,'#f2c56b','#c27a2c',[['#d5557a',0],['#3f6fb5',2],['#5aa98a',1]])+shopw(1180,690,290,172,'#e98c74','#b94e46',[['#f2b632',1],['#3f6fb5',0],['#7a4a86',2]]);
 s+=rect(0,690,WW,120,'#f7dcb9')+rect(0,690,WW,8,'#fff0d6'); for(x=-200;x<WW+200;x+=120) s+=line(720+(x-720)*.72,698,720+(x-720)*1.400,810,'#e5bd90',3); s+=line(0,742,WW,742,'#e5bd90',2.400);
 s+=escal(560,690,930,490)+slab(930,490,100)+rail(930,490,100);
 s+=plant(300,690,1.100,'#5aa46c')+plant(1110,690,1.200,'#4c9963');
 [[520,150,70],[640,150,110],[800,150,96],[920,150,60]].forEach(function(q){ s+=line(q[0],q[1],q[0],q[1]+q[2],'#8a6450',2.400)+circ(q[0],q[1]+q[2]+13,15,'#ffd257'); });
 return s; };

/* the same mall, cut open. One floor per section, going down */
S.cutaway=function(p){ var F=290,T=100,W=640,s='<defs>'+lin(p+'s',[[0,'#bfe3ee'],[1,'#eaf5f2']])+'</defs>'+rect(0,0,W,1700,'url(#'+p+'s)'),i,y;
 var bg=['#f1ece2','#fde7c8','#e3eee6','#fbe3dc','#fff0d2']; s+=path('M30 '+T+'L90 36H550L610 '+T+'Z','#e7b98c')+path('M120 '+(T-10)+'L150 54H490L520 '+(T-10)+'Z','#cfeaf2');
 for(i=0;i<5;i++){ y=T+i*F; s+=rect(30,y,580,F,bg[i])+rect(30,y,580,10,'#c98f63'); }
 /* 0: the same rack for everyone */ y=T+F; s+=rack(52,y,118,['#b9b4ac','#a8a39b'])+rack(196,y,118,['#b9b4ac','#a8a39b'])+rect(60,y-190,106,60,'#cfc9bf')+rect(204,y-190,106,60,'#cfc9bf');
 /* 1: home: sofa, lamp, frames */ y+=F; s+=rect(66,y-62,170,40,'#4f8f8b','rx="14"')+rect(56,y-92,30,70,'#3c7773','rx="12"')+rect(216,y-92,30,70,'#3c7773','rx="12"')+rect(76,y-106,150,48,'#5fa39d','rx="14"')+line(296,y,296,y-140,'#7a5c4a',4)+path('M272-0l0 0',null)+path('M276 '+(y-136)+'L284 '+(y-176)+'H308L316 '+(y-136)+'Z','#ffcf5a')+rect(78,y-212,58,64,'#e98c74')+rect(150,y-212,70,46,'#9db8dc');
 /* 2: a wall of 16 sections */ y+=F; for(i=0;i<16;i++) s+=rect(56+(i%8)*33,y-206+Math.floor(i/8)*72,27,62,i<9?['#e5604b','#f2b632','#3f6fb5','#5aa98a','#d5557a','#f2b632','#7a4a86','#5aa98a','#e5604b'][i]:'#ddd6c8');
 /* 3: the window dressed for one person */ y+=F; s+=shopw(50,y,280,206,'#e98c74','#b94e46',[['#3f6fb5',0],['#f2b632',1],['#5aa98a',0]]);
 /* 4: the way out */ y+=F; s+=rect(56,y-196,190,196,'#8a6450')+rect(70,y-182,162,182,'#cdeaf0')+line(151,y-182,151,y,'#8a6450',7)+plant(296,y,1,'#5aa46c')+plant(30,y,.9,'#4c9963');
 for(i=1;i<5;i++) s+=slab(30,T+i*F,580);
 for(i=1;i<5;i++){ y=T+i*F; s+=escal(384,y+F,574,y,i%2?'#8b8fa6':'#7f93a8'); }
 s+=rect(14,T,18,F*5,'#d9a06f')+rect(608,T,18,F*5,'#d9a06f')+rect(0,T+5*F,W,160,'#e9c79d')+rect(0,T+5*F,W,8,'#fff0d6');
 return s; };

/* Kotak: 26 counters, then one */
S.bank=function(p){ var s=rect(0,0,WW,690,'#f6e6cd'),i,x,y; s+=rect(0,0,WW,70,'#d9b98c')+rect(0,70,WW,10,'#b98f5e');
 for(i=0;i<26;i++){ x=46+(i%7)*82; y=150+Math.floor(i/7)*130; s+=rect(x,y,68,96,'#c9c2b6')+rect(x+8,y+22,52,42,'#8f93a3')+rect(x,y,68,14,i%3?'#a7a298':'#8f8a82')+rect(x-4,y+68,76,10,'#8a7c6e'); }
 for(i=0;i<4;i++){ x=640+i*246; s+=rect(x,80,44,610,'#ecd3ab')+rect(x-10,80,64,22,'#d2a870')+rect(x-10,664,64,26,'#d2a870')+line(x+14,104,x+14,662,'#d9b98c',3)+line(x+30,104,x+30,662,'#d9b98c',3); }
 s+='<defs>'+rad(p+'g','#fff3c4',1)+'</defs>'+circ(1060,420,330,'url(#'+p+'g)');
 s+=rect(840,200,440,300,'#fffaf0','rx="20"')+rect(840,200,440,56,'#d93a3a','rx="20"')+rect(840,236,440,20,'#d93a3a'); for(i=0;i<8;i++) s+=rect(872+(i%4)*98,286+Math.floor(i/4)*96,76,72,['#f2b632','#3f6fb5','#5aa98a','#e5604b'][(i*3)%4],'rx="12"');
 s+=rect(0,690,WW,120,'#e6c497')+rect(0,690,WW,7,'#fbe6c6'); for(x=-100;x<WW+200;x+=110) s+=line(720+(x-720)*.7,698,720+(x-720)*1.450,810,'#cfa673',2.600);
 s+=rect(930,566,350,124,'#8b4b36')+rect(916,552,378,20,'#d9975c')+rect(950,590,310,76,'#a65c41'); s+=plant(1370,690,1.300,'#5aa46c'); return s; };

/* Invesco: the board, and a table between two people */
S.market=function(p){ var r=rnd(41),s='<defs>'+lin(p+'s',[[0,'#1f3357'],[1,'#3a5b86']])+'</defs>'+rect(0,0,WW,690,'#dfe6e4'),i,x,y=430; s+=rect(70,60,1300,400,'#4b3b3f','rx="18"')+rect(92,82,1256,356,'url(#'+p+'s)');
 for(i=0;i<5;i++) s+=line(112,130+i*64,1328,130+i*64,'#5d7ba3',1.600); var d='M112 392',px=112,py=392; for(i=1;i<=34;i++){ x=112+i*35.700; y=392-i*7.800+(r()-.5)*58; d+='L'+n(x)+' '+n(y); var up=y<py; s+=rect(x-10,Math.min(y,py)-4,14,Math.abs(y-py)+8,up?'#6fd39a':'#f2806f')+line(x-3,Math.min(y,py)-18,x-3,Math.max(y,py)+16,up?'#6fd39a':'#f2806f',2); py=y; } s+=path(d,null,'#ffd257',6);
 s+=rect(0,690,WW,120,'#c9a27c')+rect(0,690,WW,7,'#edd0ac')+rect(0,560,WW,130,'#c8d2cf')+rect(0,552,WW,10,'#a8b5b1');
 s+=rect(600,574,300,16,'#9a5f3f')+rect(620,590,18,100,'#7a4a33')+rect(862,590,18,100,'#7a4a33')+rect(690,560,90,13,'#fffaf0')+rect(700,548,70,12,'#f2b632');
 s+=rect(946,520,20,112,'#3b5f9f','rx="8"')+rect(946,612,112,20,'#3b5f9f','rx="8"')+line(966,632,956,690,'#4b3b3f',6)+line(1044,632,1054,690,'#4b3b3f',6)+plant(1250,690,1.500,'#5aa46c')+plant(180,690,1.300,'#4c9963'); return s; };

/* ICICI Ozone: order on the phone, pick it up at the counter */
S.canteen=function(p){ var s=rect(0,0,WW,690,'#fbe8c6'),i,x; for(x=0;x<WW;x+=72) for(i=0;i<3;i++) s+=rect(x+(i%2?36:0),470+i*72,66,66,(x/72+i)%3?'#f4d6a2':'#efc98b');
 s+=rect(560,120,820,330,'#c9693f')+rect(584,150,772,300,'#5b3a34')+rect(560,104,820,34,'#f2b632'); for(i=0;i<14;i++) s+=path('M'+(560+i*58.600)+' 138h58.600v26q-29 24-58.600 0z',i%2?'#fff6e2':'#d8433f');
 [[640,0],[790,1],[940,2]].forEach(function(q){ s+=rect(q[0],300,120,8,'#c9986b')+rect(q[0],376,120,8,'#c9986b'); for(i=0;i<4;i++) s+=rect(q[0]+6+i*29,270,20,30,['#e5604b','#f2b632','#5aa98a','#fff3dc'][(i+q[1])%4],'rx="4"')+rect(q[0]+6+i*29,348,20,28,['#fff3dc','#5aa98a','#e5604b','#f2b632'][(i+q[1])%4],'rx="4"'); });
 s+=rect(520,548,900,142,'#a65c41')+rect(500,530,940,22,'#f4e3c6'); for(i=0;i<7;i++) s+=rect(540+i*126,572,104,96,'#bd7350');
 [[640,'#e9a23b'],[780,'#cf5a3c'],[920,'#7fae55'],[1060,'#f2d16b']].forEach(function(q){ s+=path('M'+(q[0]-44)+' 510H'+(q[0]+44)+'L'+(q[0]+34)+' 532H'+(q[0]-34)+'Z','#aeb6bd')+path('M'+(q[0]-38)+' 510Q'+q[0]+' 478 '+(q[0]+38)+' 510Z',q[1]); });
 s+=rect(0,690,WW,120,'#dfb98a')+rect(0,690,WW,7,'#f8e0bd')+rect(90,150,330,196,'#3b3440','rx="12"')+rect(104,164,302,168,'#235a4c')+line(255,110,255,150,'#3b3440',8);
 s+=rect(40,590,300,14,'#c9986b')+rect(180,604,16,86,'#8a6450')+plant(470,690,1.100,'#5aa46c'); return s; };

/* Share Policy: a hill post office */
S.post=function(p){ var s='<defs>'+lin(p+'s',[[0,'#a9d8e6'],[1,'#fdf6d8']])+'</defs>'+rect(0,0,WW,690,'url(#'+p+'s)')+circ(300,190,56,'#ffe27a'),i; s+=under(ridge(330,110,11),0,WW,690,'#b4d5cf')+under(ridge(400,110,29),0,WW,690,'#8fc0b0')+tea(p+'t',ridge(500,90,5,.8),0,WW,700,['#3f8a58','#57a263','#7dbd74'],15,1.100);
 s+=rect(800,380,470,310,'#f7e2bf')+path('M750 392L850 232H1220L1320 392Z','#c5503c')+path('M750 392H1320',null,'#8a3327',10); for(i=0;i<9;i++) s+=line(862+i*42,238,790+i*62,386,'#a63f30',3); s+=rect(1000,300,70,0,'none')+rect(960,470,150,220,'#7a4a33')+rect(974,484,122,206,'#a8683f')+rect(830,450,96,110,'#8fc7d6')+line(878,450,878,560,'#fffaf0',6)+line(830,505,926,505,'#fffaf0',6)+rect(1146,450,96,110,'#8fc7d6')+line(1194,450,1194,560,'#fffaf0',6)+line(1146,505,1242,505,'#fffaf0',6)+rect(890,404,290,42,'#d8342c','rx="6"');
 s+=rect(0,690,WW,120,'#c98d5b')+rect(0,690,WW,7,'#e0aa75'); s+=rect(596,500,96,190,'#d8342c','rx="10"')+path('M590 506Q644 430 698 506Z','#b3261f')+rect(614,540,60,12,'#2a1a1c')+rect(614,576,60,46,'#fff3dc')+rect(586,676,116,16,'#2a1a1c')+silver(1380,700,330,'#4f8c60')+silver(90,700,300,'#5c9a6a'); return s; };

/* places: Dudhsagar, Goa, Matheran, and a street stall */
S.falls=function(p){ var r=rnd(17),s='<defs>'+lin(p+'s',[[0,'#cfe0e6'],[1,'#eef5f0']])+'</defs>'+rect(0,0,WW,690,'url(#'+p+'s)'),i,x,y; s+=under(ridge(150,90,23,1.100),0,WW,690,'#6fa487')+under(ridge(210,90,37,1.400),0,WW,690,'#4b8a66');
 s+=path('M470 690L520 420L600 250L690 150L800 130L900 190L980 300L1040 450L1080 690Z','#7a7568')+path('M560 690L600 430L680 250L740 170L800 170L860 260L900 420L930 690Z','#5f5b52');
 s+=path('M716 150Q780 120 826 156L846 250Q880 300 860 350L900 430Q950 560 960 690H640Q660 540 690 430L668 350Q690 300 716 250Z','#f7fbfc'); for(i=0;i<26;i++){ x=700+r()*160; y=190+r()*380; s+=path('M'+n(x)+' '+n(y)+'q'+n((x-780)*.1)+' 40 '+n((x-780)*.300)+' '+n(70+r()*60),null,'#a9c9d4',2+r()*2.500); }
 for(i=0;i<34;i++){ x=r()*WW; if(x>600&&x<960) continue; y=330+r()*200; s+=circ(x,y,30+r()*40,['#2f6e4c','#3f8a58','#5a9f5f','#28603f'][i%4]); }
 /* the viaduct and the train */ s+=rect(0,452,WW,16,'#8d6f5c'); for(x=-20;x<WW;x+=120) s+=path('M'+x+' 466H'+(x+120)+'V590H'+(x+104)+'V530Q'+(x+60)+' 474 '+(x+16)+' 530V590H'+x+'Z','#a5846d');
 for(i=0;i<5;i++) s+=rect(250+i*168,384,160,62,'#2f6bb0','rx="8"')+rect(250+i*168,402,160,20,'#f2ead0')+[0,1,2,3,4].map(function(k){return rect(262+i*168+k*29,404,18,16,'#40506a');}).join('')+rect(262+i*168,446,136,7,'#2b2a33'); s+=rect(1090,378,120,68,'#d8433f','rx="10"')+rect(1160,390,38,22,'#40506a')+rect(1100,446,100,7,'#2b2a33');
 for(i=0;i<40;i++){ x=r()*WW; s+=circ(x,640+r()*50,26+r()*36,['#2f6e4c','#3f8a58','#28603f'][i%3]); } s+=path('M560 690Q800 640 1060 690V720H560Z','#dcecee')+rect(0,690,WW,120,'#8d7a5c')+rect(0,690,WW,7,'#b9a37c'); return s; };
function palm(x,y,h,t){ var tx=x+t*h*.26,s=path('M'+(x-7)+' '+y+'Q'+(x+t*h*.040)+' '+(y-h*.5)+' '+(tx-4)+' '+(y-h)+'H'+(tx+5)+'Q'+(x+t*h*.100)+' '+(y-h*.5)+' '+(x+9)+' '+y+'Z','#9a7350'),a; [-160,-130,-100,-62,-28,8,34,-186].forEach(function(q,i){ var L=h*.4,ex=tx+L*Math.cos(q*R),ey=y-h+L*Math.sin(q*R)*.7+L*.34; s+=path('M'+n(tx)+' '+n(y-h)+'Q'+n((tx+ex)/2)+' '+n(Math.min(y-h,ey)-h*.15)+' '+n(ex)+' '+n(ey)+'Q'+n((tx+ex)/2)+' '+n(Math.min(y-h,ey)-h*.030)+' '+n(tx)+' '+n(y-h)+'Z',i%2?'#3f8a58':'#5aa663'); }); return s+circ(tx-6,y-h+8,7,'#a86a3c')+circ(tx+7,y-h+10,7,'#8a5530'); }
S.goa=function(p){ var r=rnd(5),s='<defs>'+lin(p+'s',[[0,'#7cc7e8'],[.7,'#d9f1ef'],[1,'#fff1cf']])+lin(p+'w',[[0,'#3aa7bd'],[.7,'#8fd8d4'],[1,'#e6f6ec']])+'</defs>'+rect(0,0,WW,690,'url(#'+p+'s)')+circ(520,170,60,'#fff0a8')+cloud(780,160,1.100,'#ffffff')+cloud(140,210,.8,'#ffffff'),i; s+=under(ridge(420,60,9,1.300),980,WW,450,'#5f9a7c')+rect(0,440,WW,200,'url(#'+p+'w)'); for(i=0;i<22;i++) s+=path('M'+n(r()*WW)+' '+n(452+i*7)+'q20-6 44 0t44 0',null,'#eafaf7',2.600); s+=boat(360,520,1,'#e5604b','#ffd257')+boat(690,486,.6,'#2f6bb0','#fff');
 s+=path('M0 640Q300 600 620 628T1440 590V700H0Z','#f5dca6')+path('M0 634Q300 596 620 622T1440 584',null,'#ffffff',9); s+=rect(0,690,WW,120,'#f0cf92')+rect(0,690,WW,5,'#fbe6bd');
 s+=rect(980,480,330,210,'#f7e2bf')+path('M940 490L1030 366H1270L1350 490Z','#d9693f')+rect(1010,530,270,18,'#3f8f8b')+rect(1010,548,270,76,'#6b4a3a')+rect(996,624,298,66,'#3f8f8b'); for(i=0;i<5;i++) s+=rect(1026+i*52,588,22,36,['#e5604b','#ffd257','#8ed0f5','#5aa98a','#ffd257'][i],'rx="5"'); s+=palm(900,694,430,-1)+palm(1400,696,380,-1)+palm(120,694,400,1)+palm(40,696,300,1); return s; };
S.matheran=function(p){ var r=rnd(29),y,s='<defs>'+lin(p+'s',[[0,'#bfe0e6'],[1,'#fdf1d4']])+'</defs>'+rect(0,0,WW,690,'url(#'+p+'s)'),i,x; s+=path('M0 400L120 330L330 322L360 420L560 380L640 300L880 296L930 410L1120 350L1260 260L1440 250V690H0Z','#a9bfb4')+path('M0 480L200 420L420 440L520 400L760 408L820 500L1040 470L1440 400V690H0Z','#7fa58b')+mist(p+'m',430,120,'#f6f2e2',.6);
 for(i=0;i<46;i++){ x=r()*WW; s+=circ(x,520+r()*90,34+r()*46,['#3b7d52','#55975a','#2f6a48','#6ba860'][i%4]); } for(i=0;i<9;i++){ x=40+i*176+r()*40; y=450-r()*170; s+=rect(x,y+20,14,670-y,'#6a4632')+circ(x+6,y,50+r()*22,'#3b7d52')+circ(x-34,y+34,40,'#55975a')+circ(x+44,y+28,44,'#4b8a55'); }
 s+=rect(0,690,WW,120,'#b5532f')+rect(0,690,WW,7,'#d97a4c')+rect(0,676,WW,16,'#9a452a'); for(x=0;x<WW;x+=34) s+=rect(x,682,20,8,'#5a3a2c'); s+=rect(0,676,WW,5,'#4a4550');
 s+=rect(980,574,150,92,'#d8433f','rx="10"')+rect(996,590,46,34,'#cfe9f2')+rect(1060,590,56,34,'#cfe9f2')+rect(972,650,166,16,'#2b2a33'); [0,1,2].forEach(function(k){ var a=560+k*138; s+=rect(a,586,130,80,k%2?'#f2c04a':'#2f7d78','rx="8"')+rect(a+8,600,114,30,'#fff3dc')+line(a+46,600,a+46,630,'#7a5c4a',4)+line(a+84,600,a+84,630,'#7a5c4a',4)+rect(a,656,130,10,'#2b2a33'); }); for(i=0;i<12;i++) s+=circ(584+i*46,670,8,'#2b2a33'); return s; };
S.stall=function(p){ var s='<defs>'+lin(p+'s',[[0,'#2b3566'],[.6,'#7a4f86'],[1,'#e58a6a']])+rad(p+'g','#ffcf6b',.95)+'</defs>'+rect(0,0,WW,690,'url(#'+p+'s)'),i,x; s+=city(0,WW,690,150,330,'#4f3d70',71,'#ffd886',.24)+circ(820,420,420,'url(#'+p+'g)');
 s+=rect(470,250,16,440,'#6a4632')+rect(1154,250,16,440,'#6a4632')+rect(486,420,668,120,'#8a4b38'); s+=path('M430 262L500 170H1140L1210 262Z','#d8433f'); for(i=0;i<10;i++) s+=path('M'+(430+i*78)+' 262h78v30q-39 30-78 0z',i%2?'#fff3dc':'#d8433f');
 s+=rect(450,552,740,138,'#2f7d78')+rect(430,532,780,24,'#f4e3c6'); for(i=0;i<5;i++) s+=rect(474+i*142,580,120,84,'#3f958e');
 s+=path('M520 510H700L676 536H544Z','#3b3440')+path('M540 510Q560 478 584 498Q606 470 628 498Q652 480 680 510Z','#e9a23b')+rect(760,520,170,14,'#3b3440')+'<ellipse cx="845" cy="518" rx="76" ry="10" fill="#f2c56b"/>'+path('M990 532V480Q990 460 1012 460H1064Q1086 460 1086 480V532Z','#b9c0c6')+path('M1086 486q34-4 30 24',null,'#b9c0c6',10)+rect(1020,446,36,14,'#8d949c'); for(i=0;i<4;i++) s+=rect(1106+i*22,508,16,24,'#f2d9b0');
 for(i=0;i<5;i++) s+=line(540+i*142,262,540+i*142,318,'#3b3440',3)+circ(540+i*142,330,15,'#ffe08a'); s+=rect(0,690,WW,120,'#6b4f6a')+rect(0,690,WW,7,'#a8799a')+rect(200,620,110,12,'#c9986b')+rect(248,632,14,58,'#8a6450')+rect(1270,640,70,12,'#d8433f')+line(1282,652,1276,690,'#d8433f',6)+line(1328,652,1334,690,'#d8433f',6); return s; };

/* the map: not to scale, just the walk */
S.trail=function(p){ var r=rnd(63),s=rect(0,0,WW,810,'#f8ecd0')+rect(0,470,82,340,'#8fcfd6')+rect(1518,562,90,250,'#8fcfd6')+'<g transform="translate(80 0)">',i,x,y; s+=path('M0 810V470Q130 440 210 500T420 560Q520 590 560 660T760 720Q900 740 960 810Z','#8fcfd6')+path('M1440 810V560Q1330 570 1270 640T1120 760L1090 810Z','#8fcfd6');
 s+=path('M420 0Q470 120 400 210T470 380Q560 470 540 640',null,'#9fd6de',17); /* hills */ [[560,330,120],[650,350,100],[500,356,90],[730,372,80]].forEach(function(q,k){ s+=path('M'+(q[0]-q[2])+' '+(q[1]+60)+'Q'+q[0]+' '+(q[1]-q[2])+' '+(q[0]+q[2])+' '+(q[1]+60)+'Z',k%2?'#6fb07a':'#8cc487'); for(i=1;i<4;i++) s+=path('M'+(q[0]-q[2]+i*16)+' '+(q[1]+60-i*3)+'Q'+q[0]+' '+(q[1]-q[2]+i*26)+' '+(q[0]+q[2]-i*16)+' '+(q[1]+60-i*3),null,'#4d9560',4); });
 /* fields and woods */ for(i=0;i<36;i++){ x=560+r()*560; y=470+r()*200; if(y>640&&x<800) continue; s+=circ(x,y,9+r()*9,['#7fb77a','#a7c97f','#5f9f6b'][i%3]); } for(i=0;i<20;i++) s+=circ(70+r()*300,70+r()*120,8+r()*9,['#a7c97f','#7fb77a'][i%2]);
 /* desert, mountains */ s+=path('M820 90Q960 60 1060 130T1030 300Q930 350 840 290T820 90Z','#f6cf8f'); s+=range([[1090,260],[1160,120],[1210,190],[1280,60],[1340,170],[1390,110],[1440,230]],15,280,'#ffffff','#9db8dc'); for(i=0;i<9;i++) s+=pine(1100+i*40,300+(i%3)*12,46,'#3f6f6a');
 /* city and train */ s+=city(60,300,440,40,120,'#d98f8c',87,'#fff0c4',.3)+rect(40,440,300,12,'#a8668a')+local(70,436,1).replace(/^/,'<g transform="translate(40 262) scale(.4)">')+'</g>';
 /* the long bridge over water */ s+=path('M560 720Q800 640 1120 690',null,'#7b8a99',13); for(i=0;i<12;i++) s+=line(590+i*46,712-Math.sin(i/11*Math.PI)*34,590+i*46,748-Math.sin(i/11*Math.PI)*24,'#7b8a99',6); s+=boat(700,770,.6,'#e5604b','#fff');
 s+=hawa(940,296,.4); /* the bay, and home */ s+=path('M1440 540Q1290 560 1220 640',null,'#5b4684',12)+city(1290,1440,548,30,90,'#8f6aa8',19,'#ffdf93',.5)+circ(1180,760,30,'#ff9a5c'); return s+'</g>'; };
