/* Share Policy card: one timeline for both moving tiles. A real screen arrives, a tap lands on its share
   control, the share sheet rises over the last one in the next tile, then the next entry point. Starts in view, stops out of view,
   and the reader's pause sticks. Reduced motion: the still card, no timeline. */
(function(){
  var card=document.getElementById('sp-card'); if(!card) return;
  var q=function(s){ return card.querySelector(s); }, qa=function(s){ return [].slice.call(card.querySelectorAll(s)); };
  var scs=qa('.t2 .sc'), list=q('.t5 .ls'), items=qa('.t5 .ls i'), mark=q('.t5 .ls b'), t4=q('.t4'), btn=q('.sppp'), shtp=q('.sh1 .tp');
  if(!scs.length||!btn) return;
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PLAY='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 4.5v11l9-5.5z" fill="currentColor"/></svg>',
      PAUSE='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4.5h2.6v11H6zM11.4 4.5H14v11h-2.6z" fill="currentColor"/></svg>';
  var D=3900, cur=1, timers=[], running=false, held=false, seen=false;
  function at(ms,fn){ timers.push(setTimeout(fn,ms)); }
  function clear(){ timers.forEach(clearTimeout); timers=[]; }
  function tap(el){ if(!el) return; el.classList.remove('go'); void el.offsetWidth; el.classList.add('go'); }
  function show(i){
    if(i!==cur){ var old=scs[cur]; old.classList.remove('on'); old.classList.add('was'); setTimeout(function(){ old.classList.remove('was'); },320); }
    cur=i; scs[i].classList.add('on');
    items.forEach(function(it,k){ it.classList.toggle('on',k===i); }); place();
  }
  /* the marker sits beside the current name, whatever height that name wraps to */
  function place(){ var it=items[cur], h=list.offsetHeight; if(!it||!h) return;
    mark.style.top=(100*it.offsetTop/h)+'%'; mark.style.height=(100*it.offsetHeight/h)+'%'; }
  function scene(i){
    show(i);
    at(1350,function(){ tap(scs[i].querySelector('.tp')); });
    at(1750,function(){ t4.setAttribute('data-s','1'); });
    at(2650,function(){ tap(shtp); });
    at(2950,function(){ t4.setAttribute('data-s','2'); });
    at(3450,function(){ t4.setAttribute('data-s','3'); });   /* the first sheet parks below, ready to rise again */
    at(D,function(){ scene((i+1)%scs.length); });
  }
  function paint(){ btn.innerHTML=running?PAUSE:PLAY; btn.setAttribute('aria-label',(running?'Pause':'Play')+' the Share Policy card motion'); }
  function play(){ if(running||still) return; running=true; paint(); scene(cur); }
  function stop(){ running=false; clear(); paint(); }
  place(); addEventListener('resize',place);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(place);
  if(still){ btn.hidden=true; return; }
  btn.addEventListener('click',function(){ if(running){ held=true; stop(); } else { held=false; play(); } });
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){ var e=es[es.length-1];
      if(e.intersectionRatio>=.3){ seen=true; if(!held&&!document.hidden) play(); }
      else if(!e.isIntersecting){ seen=false; stop(); } },{threshold:[0,.3]}).observe(card);
  } else { seen=true; play(); }
  document.addEventListener('visibilitychange',function(){ if(document.hidden) stop(); else if(seen&&!held) play(); });
  paint();
}());
