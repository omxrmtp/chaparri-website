(function(){
  const mapEl=document.getElementById('mapaMap');
  const list=document.getElementById('mapaList');
  if(!mapEl || !list) return;

  const iframe=mapEl.querySelector('.mapa__iframe');
  const items=list.querySelectorAll('li');

  function focusPoint(li){
    const coords=li.dataset.coords;
    const id=li.dataset.id;
    if(!coords) return;
    const [lat,lng]=coords.split(',');
    const newSrc=`https://www.google.com/maps?q=${lat},${lng}&hl=es&z=15&output=embed`;
    if(iframe) iframe.src=newSrc;
    items.forEach(el=>el.classList.toggle('is-active',el===li));
  }

  items.forEach(li=>{
    li.addEventListener('click',()=>focusPoint(li));
  });

  const firstActive=list.querySelector('li');
  if(firstActive) firstActive.classList.add('is-active');
})();
