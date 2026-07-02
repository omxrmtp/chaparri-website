(function(){
  if(typeof gsap==='undefined' || typeof ScrollTrigger==='undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  if(typeof Lenis!=='undefined'){
    const lenis=new Lenis({duration:1.2,easing:(t)=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true});
    function raf(time){lenis.raf(time);requestAnimationFrame(raf)}
    requestAnimationFrame(raf);
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add((time)=>{lenis.raf(time*1000)});
    gsap.ticker.lagSmoothing(0);
    window.lenisInstance=lenis;
  }

  const nav=document.getElementById('nav');
  const progress=document.getElementById('scrollProgress');
  window.addEventListener('scroll',()=>{
    const h=document.documentElement;
    const pct=(h.scrollTop/(h.scrollHeight-h.clientHeight))*100;
    if(progress) progress.style.width=pct+'%';
    if(nav) nav.classList.toggle('is-scrolled', h.scrollTop>80);
  },{passive:true});

  const heroImg=document.querySelector('.hero__img');
  if(heroImg){
    gsap.to(heroImg,{scale:1,yPercent:25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  }

  const heroTitleLines=document.querySelectorAll('.hero__title .line');
  if(heroTitleLines.length){
    gsap.to(heroTitleLines,{yPercent:-50,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  }

  document.querySelectorAll('.stat__number').forEach(el=>{
    const target=parseInt(el.dataset.target,10);
    const suffix=el.dataset.suffix||'';
    const unitEl=el.querySelector('.stat__unit');
    const obj={val:0};
    gsap.to(obj,{val:target,duration:2.2,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 80%'},onUpdate:()=>{const val=Math.floor(obj.val).toLocaleString();if(unitEl){el.firstChild.textContent=val+suffix;}else{el.textContent=val+suffix;}}});
  });

  const revealObserver=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:0.15,rootMargin:'0px 0px -80px 0px'});

  document.querySelectorAll('.reveal, .fade-in, .scale-in, .slide-left, .slide-right, .stagger').forEach(el=>revealObserver.observe(el));

  const biodivTrack=document.getElementById('biodiversidadTrack');
  if(biodivTrack && window.innerWidth>768){
    let isDown=false,startX,scrollLeft;
    biodivTrack.addEventListener('mousedown',(e)=>{isDown=true;biodivTrack.style.cursor='grabbing';startX=e.pageX-biodivTrack.offsetLeft;scrollLeft=biodivTrack.scrollLeft});
    biodivTrack.addEventListener('mouseleave',()=>{isDown=false;biodivTrack.style.cursor='grab'});
    biodivTrack.addEventListener('mouseup',()=>{isDown=false;biodivTrack.style.cursor='grab'});
    biodivTrack.addEventListener('mousemove',(e)=>{if(!isDown)return;e.preventDefault();const x=e.pageX-biodivTrack.offsetLeft;const walk=(x-startX)*1.5;biodivTrack.scrollLeft=scrollLeft-walk});
  }

  const tlTrack=document.getElementById('timelineTrack');
  if(tlTrack){
    const items=tlTrack.querySelectorAll('.tl-item');
    items.forEach((item,i)=>{
      gsap.from(item,{opacity:0,y:40,duration:0.8,delay:i*0.05,scrollTrigger:{trigger:item,start:'top 85%'}});
    });
  }

  const expCards=document.querySelectorAll('.exp-card');
  expCards.forEach((card,i)=>{
    gsap.from(card,{opacity:0,y:60,duration:0.9,delay:(i%3)*0.1,scrollTrigger:{trigger:card,start:'top 85%'}});
  });

  const gItems=document.querySelectorAll('.g-item');
  gItems.forEach((item,i)=>{
    gsap.from(item,{opacity:0,scale:0.92,duration:0.7,delay:(i%4)*0.08,scrollTrigger:{trigger:item,start:'top 90%'}});
  });

  const navBurger=document.getElementById('navBurger');
  const navMenu=document.querySelector('.nav__menu');
  if(navBurger && navMenu){
    navBurger.addEventListener('click',()=>{
      navBurger.classList.toggle('is-open');
      navMenu.classList.toggle('is-open');
    });
    navMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
      navBurger.classList.remove('is-open');
      navMenu.classList.remove('is-open');
    }));
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click',(e)=>{
      const target=document.querySelector(anchor.getAttribute('href'));
      if(target){
        e.preventDefault();
        if(window.lenisInstance) window.lenisInstance.scrollTo(target,{offset:-60});
        else target.scrollIntoView({behavior:'smooth'});
      }
    });
  });
})();
