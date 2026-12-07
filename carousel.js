/* Navegação horizontal compartilhada, incluindo teclado e movimento reduzido. */
function cmCarousel(track, prev, next) {
  if(!track || !prev || !next) return;
  const sync=()=>{prev.disabled=track.scrollLeft<=2;next.disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2;};
  const move=direction=>{
    const first=track.firstElementChild;if(!first)return;
    const gap=parseFloat(getComputedStyle(track).columnGap)||0;
    track.scrollBy({left:direction*(first.getBoundingClientRect().width+gap),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  };
  prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  track.addEventListener('scroll',sync,{passive:true});
  window.addEventListener('resize',sync);
  if('ResizeObserver' in window)new ResizeObserver(sync).observe(track);
  track.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});
  sync();
}
document.querySelectorAll('[data-cm-carousel]').forEach(root=>cmCarousel(root.querySelector('.cm-track'),root.querySelector('.cm-prev'),root.querySelector('.cm-next')));
document.querySelectorAll('[data-carousel-direction="-1"]').forEach(prev=>{
  const id=prev.dataset.carouselTarget;
  const next=[...document.querySelectorAll('[data-carousel-direction="1"]')].find(el=>el.dataset.carouselTarget===id);
  cmCarousel(document.getElementById(id),prev,next);
});
