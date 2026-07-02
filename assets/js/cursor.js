(function(){
  if(!window.matchMedia('(hover:hover)').matches) return;
  if(window.innerWidth<768) return;

  const cursor=document.getElementById('cursor');
  if(!cursor) return;

  const dot=cursor.querySelector('.cursor__dot');
  const ring=cursor.querySelector('.cursor__ring');
  let mx=window.innerWidth/2, my=window.innerHeight/2;
  let rx=mx, ry=my;
  let raf;

  document.addEventListener('mousemove',(e)=>{mx=e.clientX;my=e.clientY;dot.style.transform=`translate(${mx}px,${my}px) translate(-50%,-50%)`;});
  function tick(){rx+=(mx-rx)*0.18;ry+=(my-ry)*0.18;ring.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;raf=requestAnimationFrame(tick)}
  tick();

  const hoverSel='a, button, .btn, .exp-card, .g-item, .mapa-point, .mapa__list li, .filter';
  const textSel='input, textarea, select, [contenteditable]';

  document.addEventListener('mouseover',(e)=>{
    if(e.target.closest(hoverSel)) cursor.classList.add('is-hover');
    else if(e.target.closest(textSel)) cursor.classList.add('is-text');
  });
  document.addEventListener('mouseout',(e)=>{
    if(e.target.closest(hoverSel)) cursor.classList.remove('is-hover');
    else if(e.target.closest(textSel)) cursor.classList.remove('is-text');
  });

  document.addEventListener('mouseleave',()=>{cursor.style.opacity='0'});
  document.addEventListener('mouseenter',()=>{cursor.style.opacity='1'});
})();
