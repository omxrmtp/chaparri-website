(function(){
  window.addEventListener('load',()=>{
    const loader=document.getElementById('loader');
    if(loader) setTimeout(()=>loader.classList.add('is-hidden'),800);
  });

  document.addEventListener('error',(e)=>{
    const el=e.target;
    if(el && el.tagName==='IMG'){
      el.style.opacity='0.3';
      el.alt='Imagen no disponible';
    }
  },true);

  document.querySelectorAll('[style*="background-image"]').forEach(el=>{
    const bg=el.style.backgroundImage;
    if(!bg) return;
    const url=bg.match(/url\(['"]?(.*?)['"]?\)/);
    if(!url) return;
    const testImg=new Image();
    testImg.onerror=()=>{
      el.style.backgroundImage='none';
      el.classList.add('img-fallback');
    };
    testImg.src=url[1];
  });

  const form=document.getElementById('reservaForm');
  if(form){
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      const lang=document.documentElement.lang||'es';
      const msg=lang==='en'?'✓ Booking request sent! We will contact you soon.':'✓ ¡Solicitud enviada! Te contactaremos pronto.';
      const btn=form.querySelector('button[type=submit]');
      const originalHTML=btn.innerHTML;
      btn.innerHTML=`<span>${msg.replace('✓ ','')}</span>`;
      btn.style.background='#5C6B3F';
      btn.style.color='#F4E8D8';
      setTimeout(()=>{btn.innerHTML=originalHTML;btn.style.background='';btn.style.color='';form.reset()},3500);
    });
  }

  const newsletter=document.querySelector('.footer__newsletter');
  if(newsletter){
    newsletter.addEventListener('submit',(e)=>{
      e.preventDefault();
      const input=newsletter.querySelector('input');
      const lang=document.documentElement.lang||'es';
      const originalPlaceholder=input.placeholder;
      input.value='';
      input.placeholder=lang==='en'?'✓ Subscribed!':'✓ ¡Suscrito!';
      setTimeout(()=>{input.placeholder=originalPlaceholder},3000);
    });
  }

  if(typeof gsap!=='undefined' && typeof ScrollTrigger!=='undefined'){
    gsap.from('.hero__eyebrow',{y:30,opacity:0,duration:1,delay:1.1,ease:'power3.out'});
    gsap.from('.hero__title .line',{y:'110%',duration:1.2,stagger:0.1,delay:1.2,ease:'power4.out'});
    gsap.from('.hero__subtitle',{y:30,opacity:0,duration:1,delay:1.7,ease:'power3.out'});
    gsap.from('.hero__cta',{y:30,opacity:0,duration:1,delay:1.9,ease:'power3.out'});
    gsap.from('.hero__scroll',{opacity:0,duration:1,delay:2.3});
    gsap.from('.marquee',{y:50,opacity:0,duration:1,delay:2});
  }
})();
