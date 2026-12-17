/* Pop-up photo carré avec flèches
   S'active sur : centres d'intérêt (profil), galeries des stages (expériences + pages stage) */
(function(){
  var SEL='.interest-mosaic img, .exp-gallery img, .photo-gallery img';
  var photos=document.querySelectorAll(SEL);
  if(!photos.length) return;

  var box=document.createElement('div');
  box.className='lightbox'; box.id='lightbox'; box.hidden=true;
  box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label','Photo agrandie');
  box.innerHTML=
    '<button class="lightbox-close" type="button" aria-label="Fermer">×</button>'+
    '<button class="lightbox-nav lightbox-prev" type="button" aria-label="Photo précédente">‹</button>'+
    '<figure class="lightbox-frame"><div class="lightbox-square"><img src="" alt=""/></div>'+
    '<figcaption class="lightbox-caption"></figcaption></figure>'+
    '<button class="lightbox-nav lightbox-next" type="button" aria-label="Photo suivante">›</button>';
  document.body.appendChild(box);

  var sq=box.querySelector('.lightbox-square'), img=sq.querySelector('img'),
      cap=box.querySelector('.lightbox-caption'), prev=box.querySelector('.lightbox-prev'),
      next=box.querySelector('.lightbox-next'), list=[], i=0, last=null;

  function show(){
    var el=list[i]; img.src=el.currentSrc||el.src; img.alt=el.alt;
    sq.style.setProperty('--bg','url("'+img.src+'")');
    cap.textContent=(el.alt?el.alt+'  ·  ':'')+(i+1)+' / '+list.length;
    var one=list.length<2; prev.style.visibility=next.style.visibility=one?'hidden':'visible';
  }
  function open(el){
    var group=el.closest('.interest-mosaic, .exp-gallery, .photo-gallery');
    list=[].slice.call(group.querySelectorAll('img'));
    i=list.indexOf(el); last=el; show();
    box.hidden=false; document.body.style.overflow='hidden';
    requestAnimationFrame(function(){box.classList.add('open')});
    box.querySelector('.lightbox-close').focus();
  }
  function close(){
    box.classList.remove('open'); document.body.style.overflow='';
    setTimeout(function(){box.hidden=true},250); if(last) last.focus();
  }
  function step(d){ i=(i+d+list.length)%list.length; show(); }

  photos.forEach(function(el){
    el.tabIndex=0; el.setAttribute('role','button'); el.classList.add('zoomable');
    el.addEventListener('click',function(){open(el)});
    el.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();open(el)} });
  });
  box.querySelector('.lightbox-close').addEventListener('click',close);
  prev.addEventListener('click',function(e){e.stopPropagation();step(-1)});
  next.addEventListener('click',function(e){e.stopPropagation();step(1)});
  box.addEventListener('click',function(e){ if(e.target===box) close(); });
  document.addEventListener('keydown',function(e){
    if(box.hidden) return;
    if(e.key==='Escape') close(); else if(e.key==='ArrowLeft') step(-1); else if(e.key==='ArrowRight') step(1);
  });
  /* glisser du doigt sur téléphone */
  var x0=null;
  sq.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  sq.addEventListener('touchend',function(e){
    if(x0===null) return; var dx=e.changedTouches[0].clientX-x0; x0=null;
    if(Math.abs(dx)>40) step(dx<0?1:-1);
  });
})();
