/* Progressive enhancement: motion never controls visibility of calculator content. */
(() => {
  const root=document.documentElement, toggle=document.getElementById('reduceMotion');
  const system=window.matchMedia('(prefers-reduced-motion: reduce)');
  let saved=false;try{saved=localStorage.getItem('labradalculator-reduce-motion')==='true';}catch{}
  toggle.checked=saved||system.matches;
  function apply(){root.classList.toggle('reduce-motion',toggle.checked||system.matches);}
  apply(); toggle.addEventListener('change',()=>{saved=toggle.checked;apply();try{localStorage.setItem('labradalculator-reduce-motion',String(saved));}catch{}});
  system.addEventListener?.('change',()=>{toggle.checked=system.matches||saved;apply();});
  const nav=document.getElementById('nav'), progress=document.getElementById('readingProgress');
  let ticking=false, active='';
  function update(){
    ticking=false;
    const links=[...nav.querySelectorAll('a[href^="#"]')], offset=Math.max(nav.getBoundingClientRect().bottom+28,parseFloat(getComputedStyle(root).scrollPaddingTop)||0)+12;
    let current=links[0];
    for(const link of links){const section=document.getElementById(link.hash.slice(1));if(section&&section.getBoundingClientRect().top<=offset)current=link;}
    if(current&&active!==current.hash){active=current.hash;for(const link of links){if(link===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}
    const max=Math.max(1,root.scrollHeight-innerHeight);progress.style.transform=`scaleX(${Math.min(1,Math.max(0,scrollY/max))})`;
  }
  function schedule(){if(!ticking){ticking=true;requestAnimationFrame(update);}}
  // Long jumps skip the scroll animation to keep tools immediately accessible.
  nav.addEventListener('click',event=>{const link=event.target.closest('a[href^="#"]');if(!link||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;const section=document.getElementById(link.hash.slice(1));if(section&&Math.abs(section.getBoundingClientRect().top)>innerHeight*1.5){event.preventDefault();section.scrollIntoView({behavior:'instant',block:'start'});try{history.replaceState(null,'',link.hash);}catch{}schedule();}});
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('hashchange',schedule);
  if('ResizeObserver' in window)new ResizeObserver(schedule).observe(document.getElementById('toolkit'));
  if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target);}},{threshold:0,rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('main section .section-head').forEach(e=>io.observe(e));}
  schedule();
})();
