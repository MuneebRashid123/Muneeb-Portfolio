document.getElementById('year').textContent = new Date().getFullYear();
 
  // Scroll progress bar
  const scrollProgress = document.getElementById('scrollProgress');
  const updateProgress = () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
  };
  window.addEventListener('scroll', updateProgress);
  updateProgress();
 
  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(o => {
        if (o !== item) { o.classList.remove('open'); o.querySelector('.faq-q').setAttribute('aria-expanded','false'); }
      });
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', !isOpen);
    });
  });
 
  // Attempt to load a real background banner photo ("banner.jpg").
  // If it doesn't exist, the CSS gradient already set on #heroBg stays as-is.
  (function loadHeroBanner(){
    const bg = document.getElementById('heroBg');
    const testImg = new Image();
    testImg.onload = function () {
      bg.style.backgroundImage =
        "linear-gradient(115deg, rgba(15,29,48,0.92) 0%, rgba(15,29,48,0.8) 38%, rgba(15,29,48,0.45) 68%, rgba(15,29,48,0.7) 100%), url('banner.jpg')";
      bg.style.backgroundSize = "cover";
      bg.style.backgroundPosition = "center 22%";
      bg.style.backgroundRepeat = "no-repeat";
      bg.classList.add('has-photo');
    };
    testImg.onerror = function () {
      // keep the default abstract pattern background
    };
    testImg.src = 'banner.jpg';
  })();
 
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.setAttribute('aria-expanded', false);
    });
  });
 
  const sections = document.querySelectorAll('section[id], #top');
  const navA = document.querySelectorAll('nav.links a[href^="#"]');
  const setActive = () => {
    let current = 'top';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });
    navA.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  };
  window.addEventListener('scroll', setActive);
  setActive();
 
  const revealEls = document.querySelectorAll('.reveal, .project-card');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentElement.children).filter(el =>
          el.classList.contains('reveal') || el.classList.contains('project-card'));
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = (Math.min(idx, 5) * 70) + 'ms';
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
 
  // Preloader: simulate progress, then fade out and reveal the page
  (function preloader(){
    const pre = document.getElementById('preloader');
    if (!pre) return;
    const fill = document.getElementById('preloaderFill');
    const pctEl = document.getElementById('preloaderPct');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 
    function finish(){
      document.documentElement.classList.remove('is-loading');
      pre.classList.add('hide');
      pre.addEventListener('transitionend', () => { pre.remove(); }, { once: true });
      setTimeout(() => { if (pre && pre.parentNode) pre.remove(); }, 900);
    }
 
    if (reduceMotion){
      fill.style.width = '100%';
      pctEl.textContent = '100%';
      finish();
      return;
    }
 
    let pct = 0;
    function step(){
      pct += Math.random() * 14 + 6;
      if (pct >= 100){
        pct = 100;
        fill.style.width = '100%';
        pctEl.textContent = '100%';
        setTimeout(finish, 350);
        return;
      }
      fill.style.width = pct + '%';
      pctEl.textContent = Math.round(pct) + '%';
      setTimeout(step, 160);
    }
    step();
 
    // Safety net: never let a slow page keep the preloader up too long
    window.addEventListener('load', () => {
      setTimeout(() => { if (document.documentElement.classList.contains('is-loading')) finish(); }, 2500);
    });
  })();
  (function animateSkillBars(){
    const bars = document.querySelectorAll('.mini-fill');
    if (!bars.length) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 
    const barIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = el.dataset.width + '%';
        if (reduceMotion){ el.style.width = target; }
        else { requestAnimationFrame(() => { el.style.width = target; }); }
        barIo.unobserve(el);
      });
    }, { threshold: 0.3 });
 
    bars.forEach(b => barIo.observe(b));
  })();
  (function typewriterRoles(){
    const target = document.getElementById('typeTarget');
    if (!target) return;
    const roles = ['Software Engineer', 'Problem Solver', 'Full-Stack Developer'];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) { target.textContent = roles[0]; return; }
 
    let roleIndex = 0, charIndex = 0, deleting = false;
    const typeSpeed = 70, deleteSpeed = 40, holdTime = 1400, gapTime = 350;
 
    function tick(){
      const current = roles[roleIndex];
      if (!deleting){
        charIndex++;
        target.textContent = current.slice(0, charIndex);
        if (charIndex === current.length){
          deleting = true;
          setTimeout(tick, holdTime);
          return;
        }
        setTimeout(tick, typeSpeed);
      } else {
        charIndex--;
        target.textContent = current.slice(0, charIndex);
        if (charIndex === 0){
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, gapTime);
          return;
        }
        setTimeout(tick, deleteSpeed);
      }
    }
    tick();
  })();
 
  // Orders counter
  const counterEl = document.getElementById('ordersCounter');
  let count = 0;
  const target = 128;
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const step = () => {
          count += 3;
          if (count >= target) counterEl.textContent = target;
          else { counterEl.textContent = count; requestAnimationFrame(step); }
        };
        step();
        counterObserver.disconnect();
      }
    });
  }, { threshold: 0.4 });
  counterObserver.observe(counterEl);
 
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const subject = encodeURIComponent('Project inquiry from ' + name);
    const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
    window.location.href = `mailto:muneeb@example.com?subject=${subject}&body=${body}`;
  });