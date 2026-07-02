(function(){
  const grid=document.getElementById('galeriaGrid');
  const filters=document.getElementById('galeriaFilters');
  const lightbox=document.getElementById('lightbox');
  if(!grid || !lightbox) return;

  const items=Array.from(grid.querySelectorAll('.g-item'));
  let currentIndex=0;
  let currentFilter='all';

  function applyFilter(cat){
    currentFilter=cat;
    items.forEach(item=>{
      const matches=cat==='all' || item.dataset.cat===cat;
      item.classList.toggle('is-hidden',!matches);
    });
  }

  if(filters){
    filters.querySelectorAll('.filter').forEach(btn=>{
      btn.addEventListener('click',()=>{
        filters.querySelectorAll('.filter').forEach(b=>b.classList.remove('is-active'));
        btn.classList.add('is-active');
        applyFilter(btn.dataset.filter);
      });
    });
  }

  const lightboxImg=document.getElementById('lightboxImg');
  const lightboxCaption=document.getElementById('lightboxCaption');

  function getVisibleItems(){return items.filter(it=>!it.classList.contains('is-hidden'))}
  function getCurrentIndex(){return getVisibleItems().findIndex(it=>it===items[currentIndex])}

  function openLightbox(item,index){
    currentIndex=items.indexOf(item);
    lightboxImg.src=item.dataset.src;
    const lang=document.documentElement.lang||'es';
    const cap=item.getAttribute('data-'+lang) || item.dataset.es || '';
    lightboxCaption.textContent=cap;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
  }
  function closeLightbox(){
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden','true');
    document.body.style.overflow='';
  }
  function next(){
    const visible=getVisibleItems();
    if(visible.length<2) return;
    const idx=visible.findIndex(it=>it===items[currentIndex]);
    const nidx=(idx+1)%visible.length;
    openLightbox(visible[nidx]);
  }
  function prev(){
    const visible=getVisibleItems();
    if(visible.length<2) return;
    const idx=visible.findIndex(it=>it===items[currentIndex]);
    const nidx=(idx-1+visible.length)%visible.length;
    openLightbox(visible[nidx]);
  }

  items.forEach((item,idx)=>{
    item.addEventListener('click',()=>openLightbox(item,idx));
  });

  lightbox.querySelector('.lightbox__close').addEventListener('click',closeLightbox);
  lightbox.querySelector('.lightbox__nav--next').addEventListener('click',next);
  lightbox.querySelector('.lightbox__nav--prev').addEventListener('click',prev);
  lightbox.addEventListener('click',(e)=>{if(e.target===lightbox) closeLightbox()});

  document.addEventListener('keydown',(e)=>{
    if(!lightbox.classList.contains('is-open')) return;
    if(e.key==='Escape') closeLightbox();
    else if(e.key==='ArrowRight') next();
    else if(e.key==='ArrowLeft') prev();
  });

  let touchStartX=0;
  lightbox.addEventListener('touchstart',(e)=>{touchStartX=e.touches[0].clientX});
  lightbox.addEventListener('touchend',(e)=>{
    const dx=e.changedTouches[0].clientX-touchStartX;
    if(Math.abs(dx)>50){dx<0?next():prev()}
  });
})();
