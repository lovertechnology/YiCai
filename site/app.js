const hero = document.querySelector('.hero');
const heroImage = hero.querySelector('.hero-image');
const headingLines = hero.querySelectorAll('h1 span');
const heroLabel = hero.querySelector('.hero-label');
const description = hero.querySelector('.hero-desc');
const initialDescription = description.cloneNode(true);
const action = hero.querySelector('.hero-cta');
const markers = Array.from(hero.querySelectorAll('.slide-bars button'));
const slides = [
  {
    image: heroImage.getAttribute('src'), alt: heroImage.alt, label: heroLabel.textContent,
    title: Array.from(headingLines, line => line.textContent), description: description.textContent,
    link: action.getAttribute('href'), action: action.textContent
  },
  {
    image: './assets/industry-auto.webp', alt: '汽车白车身与自动化机械臂应用场景示意', label: 'E-coat pretreatment',
    title: ['电泳涂装', '前处理方案'], description: '面向钢铁、镀锌件和铝材，提供阴极电泳前的磷化与无磷转化工艺。',
    link: '#electrocoat', action: '查看电泳涂装产品'
  },
  {
    image: './assets/industry-aluminium.webp', alt: '铝挤压型材应用场景示意', label: 'About us',
    title: ['走进', '常熟益彩'], description: '面向不同金属基材，提供从工业清洗到涂装前处理的产品。',
    link: '#about', action: '了解公司'
  }
];
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const copy = hero.querySelector('.hero-copy');
const playback = hero.querySelector('#toggle-autoplay');
const images = slides.map((slide, index) => {
  const image = index === 0 ? heroImage : heroImage.cloneNode();
  image.src = slide.image;
  image.alt = slide.alt;
  if (index > 0) {
    image.classList.remove('is-active');
    image.fetchPriority = 'low';
    image.setAttribute('aria-hidden', 'true');
    hero.insertBefore(image, hero.querySelector('.hero-shade'));
  }
  return image;
});
const ready = images.map(image => image.decode().then(() => true, () => false));
const interval = 6000;
let currentSlide = 0;
const position = { value: 0 };
const wrapPosition = gsap.utils.wrap(-1, slides.length - 1);
const setImagePositions = images.map(image => gsap.quickSetter(image, 'xPercent'));
let targetPosition = 0;
let timeline;
let requestToken = 0;
let transitioning = false;
let autoplayEnabled = !motionPreference.matches;
let hovering = false;
let focusPaused = false;
let inView = true;
let touchStart = null;
let timer;

function renderImages() {
  setImagePositions.forEach((setPosition, index) => {
    setPosition(wrapPosition(index - position.value) * 100);
  });
}

gsap.set(images, { force3D: true });
renderImages();
hero.classList.add('is-carousel-ready');

function updateSlide(index) {
  const slide = slides[index];
  heroLabel.textContent = slide.label;
  headingLines.forEach((line, i) => { line.textContent = slide.title[i] || ''; });
  description.textContent = slide.description;
  if (index === 0) description.replaceChildren(...initialDescription.cloneNode(true).childNodes);
  action.textContent = slide.action;
  action.href = slide.link;
  hero.querySelector('#slide-number').textContent = String(index + 1).padStart(2, '0');
  markers.forEach((marker, i) => marker.setAttribute('aria-pressed', String(i === index)));
  images.forEach((image, i) => {
    image.classList.toggle('is-active', i === index);
    image.setAttribute('aria-hidden', String(i !== index));
  });
}

function scheduleAutoplay() {
  clearTimeout(timer);
  const label = autoplayEnabled ? '暂停自动轮播' : '播放自动轮播';
  playback.setAttribute('aria-label', label);
  playback.title = label;
  playback.dataset.paused = String(!autoplayEnabled);
  copy.setAttribute('aria-live', autoplayEnabled && !focusPaused && !hovering ? 'off' : 'polite');
  if (!autoplayEnabled || transitioning || hovering || touchStart || document.hidden ||
      !inView || focusPaused) return;
  timer = setTimeout(() => showSlide(currentSlide + 1, 1), interval);
}

function finishTransition() {
  // Rebase by whole cycles after settling to keep long-running autoplay bounded.
  position.value = currentSlide;
  targetPosition = currentSlide;
  renderImages();
  gsap.set(copy, { clearProps: 'opacity,visibility,transform' });
  hero.classList.remove('is-transitioning');
  transitioning = false;
  timeline = null;
  scheduleAutoplay();
}

function showSlide(index, direction) {
  const next = (index + slides.length) % slides.length;
  if (next === currentSlide) return;
  const step = direction > 0
    ? (next - currentSlide + slides.length) % slides.length
    : -((currentSlide - next + slides.length) % slides.length);
  targetPosition += step;
  currentSlide = next;
  const token = ++requestToken;
  if (timeline) timeline.kill();
  timeline = null;
  transitioning = true;
  hero.classList.add('is-transitioning');
  updateSlide(next);
  scheduleAutoplay();
  void ready[next].then(loaded => {
    if (token !== requestToken) return;
    if (!loaded) {
      currentSlide = (Math.round(position.value) % slides.length + slides.length) % slides.length;
      position.value = currentSlide;
      updateSlide(currentSlide);
      finishTransition();
      return;
    }
    if (motionPreference.matches) {
      finishTransition();
      return;
    }
    // Starting from the current playhead preserves position when a click interrupts.
    timeline = gsap.timeline({ onComplete: finishTransition });
    timeline.to(position, {
      value: targetPosition,
      duration: .62,
      ease: 'power3.out',
      onUpdate: renderImages
    }, 0);
    timeline.fromTo(copy, { opacity: .65, x: direction * 10 }, {
      opacity: 1, x: 0, duration: .28, ease: 'power2.out'
    }, 0);
  });
}

markers.forEach((marker, index) => marker.addEventListener('click', () =>
  showSlide(index, (index - currentSlide + slides.length) % slides.length > slides.length / 2 ? -1 : 1)
));
hero.querySelector('#prev-slide').addEventListener('click', () => showSlide(currentSlide - 1, -1));
hero.querySelector('#next-slide').addEventListener('click', () => showSlide(currentSlide + 1, 1));
playback.addEventListener('click', () => {
  autoplayEnabled = !autoplayEnabled;
  if (autoplayEnabled) focusPaused = false;
  scheduleAutoplay();
});
hero.addEventListener('pointerenter', event => {
  if (event.pointerType !== 'mouse') return;
  hovering = true;
  scheduleAutoplay();
});
hero.addEventListener('pointerleave', event => {
  if (event.pointerType !== 'mouse') return;
  hovering = false;
  scheduleAutoplay();
});
hero.addEventListener('focusin', () => { focusPaused = true; scheduleAutoplay(); });
hero.addEventListener('focusout', () => requestAnimationFrame(() => {
  focusPaused = hero.contains(document.activeElement);
  scheduleAutoplay();
}));
document.addEventListener('visibilitychange', scheduleAutoplay);
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting && entry.intersectionRatio >= .2;
  scheduleAutoplay();
}, { threshold: .2 }).observe(hero);
motionPreference.addEventListener('change', () => {
  autoplayEnabled = !motionPreference.matches;
  if (motionPreference.matches && timeline) timeline.progress(1);
  scheduleAutoplay();
});
hero.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  const direction = event.key === 'ArrowLeft' ? -1 : 1;
  showSlide(currentSlide + direction, direction);
});
hero.addEventListener('pointerdown', event => {
  if (event.pointerType === 'mouse' || !event.isPrimary || event.target.closest('a,button')) return;
  touchStart = { x: event.clientX, y: event.clientY };
  hero.setPointerCapture(event.pointerId);
  scheduleAutoplay();
});
hero.addEventListener('pointerup', event => {
  if (!touchStart) return;
  const distanceX = event.clientX - touchStart.x;
  const distanceY = event.clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(distanceX) > 50 && Math.abs(distanceX) > Math.abs(distanceY) * 1.3) {
    const direction = distanceX < 0 ? 1 : -1;
    showSlide(currentSlide + direction, direction);
  }
  scheduleAutoplay();
});
hero.addEventListener('pointercancel', () => { touchStart = null; scheduleAutoplay(); });
scheduleAutoplay();

const sections = Array.from(document.querySelectorAll('main > section[id]'));
const navLinks = document.querySelectorAll('.header nav a, .contact-link');
const header = document.querySelector('.header');
function highlightSection() {
  const top = header.offsetHeight + Math.min(160, window.innerHeight * .22);
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top > top) break;
    active = section;
  }
  if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
    active = sections[sections.length - 1];
  }
  for (const link of navLinks) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
let queued = false;
function updateNavigation() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { highlightSection(); queued = false; });
}
window.addEventListener('scroll', updateNavigation, {passive: true});
window.addEventListener('resize', updateNavigation);
window.addEventListener('load', updateNavigation);
highlightSection();
