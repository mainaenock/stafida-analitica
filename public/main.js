// The static export may have been built in a previous year.
const copyright = document.querySelector('[data-copyright-year]');
if (copyright) {
  const year = new Intl.DateTimeFormat('en', {timeZone: 'Africa/Nairobi', year: 'numeric'});
  function refreshYear() {
    const current = year.format(new Date());
    if (copyright.textContent !== current) copyright.textContent = current;
  }
  refreshYear();
  document.addEventListener('visibilitychange', refreshYear);
  setInterval(refreshYear, 60_000);
}

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 760px)');
const menu = document.querySelector('.navigation');
const toggle = document.querySelector('.menu-toggle');

// Old bookmarks used fragments on the two long overview pages.
function followFormerSection() {
  const anchor = location.hash.slice(1);
  if (!anchor) return;
  const target = [...menu.querySelectorAll('[data-former-anchor]')]
    .find(link => link.dataset.formerAnchor === anchor);
  if (target) location.replace(target.pathname + location.search);
}
followFormerSection();
window.addEventListener('hashchange', followFormerSection);

function closeTopics(event) {
  for (const group of menu.querySelectorAll('.nav-topics[open]')) {
    if (!group.contains(event?.target)) group.open = false;
  }
}
document.addEventListener('click', closeTopics);
document.addEventListener('focusin', closeTopics);

function showMenu(open) {
  if (!open) closeTopics();
  menu.classList.toggle('open', open);
  menu.inert = narrow.matches && !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

toggle.addEventListener('click', () => showMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const topics = menu.querySelector('.nav-topics[open]');
  if (topics) {
    topics.open = false;
    topics.querySelector('summary').focus();
  } else if (menu.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (toggle.contains(event.target)) return;
  if (!menu.contains(event.target) || event.target.closest('a[href]')) showMenu(false);
});

function syncMobileLayout() {
  document.querySelectorAll('footer .footer-group').forEach(group => {
    group.open = !narrow.matches;
  });
  showMenu(false);
}
narrow.addEventListener('change', syncMobileLayout);
syncMobileLayout();

const sectionNav = document.querySelector('.section-nav');
if (sectionNav) {
  const strip = sectionNav.querySelector('.section-links');
  const current = strip.querySelector('[aria-current="page"]');
  const [previous, next] = sectionNav.querySelectorAll('button');

  function updateArrows() {
    previous.disabled = strip.scrollLeft <= 1;
    next.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;
  }

  function fitSections() {
    previous.hidden = next.hidden = strip.scrollWidth <= strip.clientWidth + 1;
    // Only scroll the strip. Deep links and restored page positions stay intact.
    strip.scrollLeft = current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2;
    updateArrows();
  }

  function step(direction) {
    strip.scrollBy({
      left: direction * current.offsetWidth,
      behavior: motion.matches ? 'instant' : 'smooth'
    });
  }
  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  strip.addEventListener('scroll', updateArrows, { passive: true });
  fitSections();
  new ResizeObserver(fitSections).observe(sectionNav);

  // Slide from the previous topic even when cross-document transitions are unavailable.
  const from = window.navigation?.activation?.from?.url || document.referrer;
  const source = from && [...strip.children].find(link => link.href === from.split(/[?#]/)[0]);
  if (source && source !== current && !motion.matches && current.animate) {
    const curve = current.querySelector('.section-curve');
    const distance = source.offsetLeft - current.offsetLeft;
    const timing = { duration: 380, easing: 'cubic-bezier(.2,.65,.3,1)' };
    curve.animate([{ transform: 'translateX(' + distance + 'px)' }, { transform: 'none' }], timing);
    const activeColor = getComputedStyle(current).color;
    const idleColor = getComputedStyle(source).color;
    source.animate([{ color: activeColor }, { color: idleColor }], timing);
    current.animate([{ color: idleColor }, { color: activeColor }], timing);
  }
}

const packageTabs = document.querySelectorAll('[data-package-tab]');
if (packageTabs.length) {
  function showPackage() {
    const name = location.hash === '#scale' ? 'scale' : 'ward';
    for (const tab of packageTabs) {
      const active = tab.dataset.packageTab === name;
      document.getElementById(tab.getAttribute('aria-controls')).classList.toggle('active', active);
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    }
  }
  for (const tab of packageTabs) {
    tab.addEventListener('click', () => {
      history.replaceState(null, '', '#' + tab.dataset.packageTab);
      showPackage();
    });
  }
  window.addEventListener('hashchange', showPackage);
  showPackage();
}


function setUpCarousel(carousel) {
  const slides = [...carousel.querySelectorAll('.hero-panel')];
  const indicators = [...carousel.querySelectorAll('[data-hero-slide]')];
  const autoplay = carousel.querySelector('[data-slide-autoplay]');
  const delay = 5000;
  let selected = 0;
  let timer;
  let inView = false;
  let userPaused = false;
  let animations = [];

  carousel.classList.add('carousel-ready');
  slides.forEach((slide, index) => {
    slide.hidden = false;
    setActive(index, index === selected);
  });
  carousel.querySelector('.hero-controls').hidden = false;
  updatePlaybackButton();

  function setActive(index, active) {
    const slide = slides[index];
    slide.classList.toggle('is-current', active);
    slide.inert = !active;
    slide.setAttribute('aria-hidden', String(!active));
    indicators[index].setAttribute('aria-pressed', String(active));
  }

  function updatePlaybackButton() {
    const paused = userPaused || motion.matches;
    autoplay.hidden = motion.matches;
    autoplay.setAttribute('aria-label', paused ? 'Play slides' : 'Pause slides');
    autoplay.querySelector('.fa-pause').hidden = paused;
    autoplay.querySelector('.fa-play').hidden = !paused;
  }

  function schedule() {
    clearTimeout(timer);
    const focused = document.activeElement;
    const readingSlide = slides[selected].contains(focused);
    const usingKeyboard = carousel.contains(focused) && focused !== autoplay && focused.matches(':focus-visible');
    if (userPaused || motion.matches || readingSlide || usingKeyboard || !inView || document.hidden) return;
    timer = setTimeout(() => {
      if (!motion.matches) showSlide(selected + 1, 1);
    }, delay);
  }

  function finishTransition() {
    for (const animation of animations) animation.cancel();
    animations = [];
    for (const slide of slides) slide.classList.remove('is-leaving');
  }

  function showSlide(index, direction) {
    const next = (index + slides.length) % slides.length;
    if (next === selected) return schedule();
    finishTransition();
    const outgoing = selected;
    setActive(outgoing, false);
    selected = next;
    setActive(selected, true);

    if (!motion.matches && typeof slides[0].animate === 'function') {
      slides[outgoing].classList.add('is-leaving');
      const exit = slides[outgoing].animate([
        { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
        { transform: 'translate3d(' + (-direction * 55) + '%, 0, 0) scale(.97)', opacity: 0 }
      ], { duration: 560, easing: 'cubic-bezier(.37,0,.63,1)', fill: 'both' });
      const enter = slides[selected].animate([
        { transform: 'translate3d(' + (direction * 65) + '%, 0, 0) scale(.975)', opacity: 0 },
        { transform: 'translate3d(' + (direction * 12) + '%, 0, 0) scale(.995)', opacity: 0.55, offset: 0.46 },
        { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 }
      ], { duration: 900, easing: 'cubic-bezier(.18,.55,.3,1)', fill: 'both' });
      animations = [exit, enter];
      enter.onfinish = () => {
        if (animations.includes(enter)) finishTransition();
      };
    }
    schedule();
  }

  indicators.forEach((control, index) => {
    control.addEventListener('click', () => showSlide(index, index < selected ? -1 : 1));
  });
  carousel.querySelectorAll('[data-slide-step]').forEach(control => {
    control.addEventListener('click', () => {
      const step = Number(control.dataset.slideStep);
      showSlide(selected + step, step);
    });
  });
  autoplay.addEventListener('click', () => {
    userPaused = !userPaused;
    updatePlaybackButton();
    schedule();
  });
  carousel.addEventListener('focusin', schedule);
  carousel.addEventListener('focusout', () => setTimeout(schedule, 0));
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => {
    finishTransition();
    updatePlaybackButton();
    schedule();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    }).observe(carousel);
  } else {
    inView = true;
    schedule();
  }
}

function setUpHeroScroll(hero) {
  const header = document.querySelector('.header');
  let frame = null;
  let previousProgress;

  function render() {
    frame = null;
    const bounds = hero.getBoundingClientRect();
    const distance = (header?.offsetHeight || 0) - bounds.top;
    const range = Math.max(1, bounds.height * 0.82);
    const progress = Math.round(Math.max(0, Math.min(1, distance / range)) * 1000) / 1000;
    if (progress === previousProgress) return;
    previousProgress = progress;
    hero.style.setProperty('--hero-scroll', progress);
  }

  function requestFrame() {
    if (frame === null) frame = requestAnimationFrame(render);
  }

  function syncMotionPreference() {
    if (motion.matches) {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      previousProgress = undefined;
      hero.style.removeProperty('--hero-scroll');
      window.removeEventListener('scroll', requestFrame);
      window.removeEventListener('resize', requestFrame);
      return;
    }
    window.addEventListener('scroll', requestFrame, { passive: true });
    window.addEventListener('resize', requestFrame);
    requestFrame();
  }

  motion.addEventListener('change', syncMotionPreference);
  syncMotionPreference();
}

const hero = document.querySelector('.restored-hero');
if (hero) {
  setUpCarousel(hero);
  setUpHeroScroll(hero);
}

function setUpScrollMotion() {
  if (!('IntersectionObserver' in window)) return;

  const candidates = '.reveal, .reveal-left, .reveal-right, .person, .publication, .offer, .addon-item, ' +
    '.division-hero, .division-service-card, .process-steps > li, .home-updates, .contact-form-card, .contact-info-card';
  const grouped = '.contact-grid, .about-strip-inner, .stats-grid';
  const targets = [...document.querySelectorAll('main :is(' + candidates + ')')]
    .filter(element => !element.matches(grouped));
  const targetSet = new Set(targets);
  const revealed = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('waiting-to-reveal');
      revealed.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -7% 0px' });

  if (!motion.matches) {
    for (const element of targets) {
      let parent = element.parentElement;
      while (parent && !targetSet.has(parent)) parent = parent.parentElement;
      if (parent) continue;

      const rect = element.getBoundingClientRect();
      if (rect.height && rect.top < window.innerHeight) continue;
      element.classList.add('scroll-reveal', 'waiting-to-reveal');
      revealed.observe(element);
    }
  }

  const figures = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      figures.unobserve(entry.target);
      if (!motion.matches) countUp(entry.target);
    }
  }, { threshold: 0.35 });
  document.querySelectorAll('main .counter').forEach(number => figures.observe(number));

  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    revealed.disconnect();
    document.querySelectorAll('.waiting-to-reveal').forEach(element =>
      element.classList.remove('waiting-to-reveal'));
  });
}

function countUp(element) {
  const original = element.textContent.trim();
  const parts = /^(\d[\d,]*)(\+|%)?$/.exec(original);
  if (!parts || !Number.isSafeInteger(Number(parts[1].replaceAll(',', '')))) return;

  const target = Number(parts[1].replaceAll(',', ''));
  const suffix = parts[2] || '';
  const format = new Intl.NumberFormat('en', { useGrouping: parts[1].includes(',') });
  const accessible = document.createElement('span');
  accessible.className = 'sr-only';
  accessible.textContent = original;
  const animated = document.createElement('span');
  animated.setAttribute('aria-hidden', 'true');
  animated.textContent = '0' + suffix;
  element.replaceChildren(accessible, animated);

  const started = performance.now();
  const duration = 1300;
  function frame(timestamp) {
    const progress = Math.min(1, Math.max(0, (timestamp - started) / duration));
    if (motion.matches || progress === 1) {
      animated.textContent = original;
      return;
    }
    const eased = 1 - (1 - progress) ** 3;
    animated.textContent = format.format(Math.floor(target * eased)) + suffix;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

setUpScrollMotion();


// ===== DIVISION TABS (used on Our Divisions page) =====
function showDiv(name, btn) {
  document.querySelectorAll('.div-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.div-tab').forEach(b => b.classList.remove('active'));
  document.getElementById('div-' + name).classList.add('active');
  btn.classList.add('active');
  document.querySelectorAll('#div-' + name + ' .reveal-left, #div-' + name + ' .reveal-right').forEach(el => {
    el.classList.remove('visible');
    setTimeout(() => el.classList.add('visible'), 50);
  });
}

document.querySelectorAll('[data-division]').forEach(button => button.addEventListener('click', () => showDiv(button.dataset.division,button)));
