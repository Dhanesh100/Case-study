/* The walker: scroll position → where he is on the way; distance moved → his steps. Runs only while he is
   moving or settling, then stops. Reduced motion: he stands, and only his place on the way changes. */
(function(){
  var wk=document.getElementById('wk'), tag=document.getElementById('wk-t'); if(!wk||!tag) return;
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(id){ return document.getElementById(id); }
  var nl=$('wk-nl'), fl=$('wk-fl'), na=$('wk-na'), fa=$('wk-fa'), up=$('wk-up'), sh=$('wk-sh');
  var R=Math.PI/180, TH=14, SH=14, UA=11, FA=10, GROUND=68, CYCLE=52;   /* viewBox units; one cycle = two steps */
  var x=null, tx=0, ph=0, amp=0, face=1, run=false, txt='', tw=0;
  function pt(p,l,a){ return [p[0]+l*Math.sin(a), p[1]+l*Math.cos(a)]; }
  function f(p){ return p[0].toFixed(2)+','+p[1].toFixed(2); }
  function limb(p,a1,l1,a2,l2){ var k=pt(p,l1,a1); return f(p)+' '+f(k)+' '+f(pt(k,l2,a2)); }
  function leg(o){ var h=28*R*amp*Math.sin(ph+o), k=(38*Math.max(0,Math.cos(ph+o))+6)*R*amp; return [h,h-k]; }
  function pose(){
    var s=Math.sin(ph), L1=leg(0), L2=leg(Math.PI);
    function reach(L){ return TH*Math.cos(L[0])+SH*Math.cos(L[1]); }
    var hy=GROUND-Math.max(reach(L1),reach(L2)), dy=hy-40, hip=[23,hy], sho=[25,23+dy], lean=3*amp;
    nl.setAttribute('points',limb(hip,L1[0],TH,L1[1],SH));
    fl.setAttribute('points',limb(hip,L2[0],TH,L2[1],SH));
    var an=-30*R*amp*s, af=30*R*amp*s;
    na.setAttribute('points',limb(sho,an,UA,an+(10+24*Math.max(0,-s)*amp)*R,FA));
    fa.setAttribute('points',limb(sho,af,UA,af+(10+24*Math.max(0,s)*amp)*R,FA));
    up.setAttribute('transform','translate(0 '+dy.toFixed(2)+') rotate('+lean.toFixed(2)+' 23 40)');
    sh.setAttribute('rx',(8+5*amp*Math.abs(s)).toFixed(2));
  }
  function progress(){
    var h=document.documentElement.scrollHeight-innerHeight;
    return h>0?Math.min(1,Math.max(0,scrollY/h)):0;
  }
  function label(p){
    var t=p<.012?'I walk <b>15 km</b> a day on solo trips':p>.988?'<b>15 km</b>, an easy day on my trips':'<b>'+(p*15).toFixed(1)+'</b> of 15 km';
    if(t!==txt){ txt=t; tag.innerHTML=t; tw=tag.offsetWidth; }
  }
  function frame(){
    var p=progress(), w=wk.offsetWidth, m=innerWidth<=520?10:24;
    tx=m+p*(innerWidth-2*m-w); label(p);
    var nx=(still||x===null)?tx:x+(tx-x)*.2, dx=x===null?0:nx-x; x=nx;
    if(Math.abs(dx)>.4){ var nf=dx>0?1:-1; if(nf!==face){ face=nf; wk.classList.toggle('back',face<0); } }
    if(!still){
      var moving=Math.abs(dx)>.05, k=wk.offsetHeight/74;
      ph+=Math.min(.55,Math.abs(dx)/(CYCLE*k)*2*Math.PI);
      amp+=((moving?1:0)-amp)*(moving?.25:.12);
      if(!moving&&amp<.01) amp=0;
      pose();
    }
    wk.style.transform='translate3d('+x.toFixed(1)+'px,0,0)';
    var l=Math.max(10,Math.min(innerWidth-10-tw,x+w/2-tw/2));
    tag.style.transform='translate3d('+l.toFixed(1)+'px,0,0)';
    if(Math.abs(tx-x)>.1||amp>0) requestAnimationFrame(frame); else run=false;
  }
  function kick(){ if(!run){ run=true; requestAnimationFrame(frame); } }
  addEventListener('scroll',kick,{passive:true});
  addEventListener('resize',function(){ txt=''; kick(); });
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ txt=''; kick(); });
  pose(); kick();
}());
