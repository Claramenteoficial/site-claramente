/* ClaraMente: navegação acessível, FAQ e animações discretas. */
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  document.documentElement.classList.add('cm-js');
  const setMenu = open => {
    if (!hamburger || !mobileMenu) return;
    mobileMenu.classList.toggle('open', open);
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  if (hamburger && mobileMenu) {
    setMenu(false);
    hamburger.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) { setMenu(false); hamburger.focus(); }
    });
    document.addEventListener('click', e => { if (mobileMenu.classList.contains('open') && !navbar?.contains(e.target)) setMenu(false); });
    window.addEventListener('resize', () => { if (getComputedStyle(hamburger).display === 'none') setMenu(false); });
  }
  const sections = [...document.querySelectorAll('section[id]')];
  const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];
  const updateActive = () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
      document.documentElement.style.setProperty('--cm-nav-offset', (navbar.offsetHeight + 12) + 'px');
    }
    const y = window.scrollY + (navbar?.offsetHeight || 0) + 40;
    let current = '';
    sections.forEach(s => { if (s.getBoundingClientRect().top + window.scrollY <= y) current = s.id; });
    navLinks.forEach(l => {
      const active = l.getAttribute('href') === '#' + current;
      l.classList.toggle('active', active);
      if (active) l.setAttribute('aria-current','location'); else l.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', updateActive, {passive:true});
  window.addEventListener('resize', updateActive);
  updateActive();
  const skip = document.querySelector('.cm-skip-link');
  skip?.addEventListener('click', () => document.getElementById('conteudo-principal')?.focus({preventScroll:true}));
  const pairs = [...document.querySelectorAll('.faq-item')].map(item => ({
    item, button:item.querySelector('.faq-question'), answer:item.querySelector('.faq-answer')
  })).filter(x=>x.button&&x.answer);
  const setFaq = (x,open) => {
    x.item.classList.toggle('open',open);
    x.button.setAttribute('aria-expanded',String(open));
    x.answer.hidden=!open;
  };
  pairs.forEach(x=>{setFaq(x,false);x.button.addEventListener('click',()=>{
    const open=x.button.getAttribute('aria-expanded')!=='true';
    pairs.forEach(y=>setFaq(y,false));if(open)setFaq(x,true);
  });});
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const targets = document.querySelectorAll('.cm-person,.cm-method-grid article,.cm-demand-grid a,.faq-item,.section-title');
    const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    }),{threshold:0.05});
    targets.forEach(el=>{el.classList.add('reveal');observer.observe(el);});
  }
  document.getElementById('whatsapp-float-btn')?.setAttribute('title','Falar pelo WhatsApp');
});
