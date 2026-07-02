(function(){
  const STORAGE_KEY='chaparri-lang';
  const DEFAULT='es';

  function getLang(){
    return localStorage.getItem(STORAGE_KEY) || (navigator.language && navigator.language.startsWith('en') ? 'en' : DEFAULT);
  }

  function setLang(lang){
    if(lang!=='es' && lang!=='en') lang=DEFAULT;
    localStorage.setItem(STORAGE_KEY,lang);
    document.documentElement.lang=lang;
    applyLang(lang);
    updateToggle(lang);
    if(typeof window.chaparriLangChange==='function') window.chaparriLangChange(lang);
  }

  function applyLang(lang){
    document.querySelectorAll('[data-es]').forEach(el=>{
      const value=el.getAttribute('data-'+lang);
      if(value!==null){
        if(el.tagName==='INPUT' && (el.type==='email' || el.type==='text')){
          if(el.hasAttribute('data-es-placeholder') || el.placeholder===''){
            el.placeholder=el.getAttribute('data-'+lang);
          } else {
            el.value=el.value;
          }
        } else {
          el.textContent=value;
        }
      }
    });
  }

  function updateToggle(lang){
    document.querySelectorAll('.lang-toggle__option').forEach(opt=>{
      opt.classList.toggle('lang-toggle__option--active', opt.dataset.lang===lang);
    });
  }

  function init(){
    const lang=getLang();
    setLang(lang);
    document.querySelectorAll('.lang-toggle__option').forEach(opt=>{
      opt.style.cursor='pointer';
      opt.addEventListener('click',()=>setLang(opt.dataset.lang));
    });
    const toggle=document.getElementById('langToggle');
    if(toggle){
      toggle.addEventListener('click',()=>{
        const cur=document.documentElement.lang || 'es';
        setLang(cur==='es'?'en':'es');
      });
    }
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
  else init();
})();
