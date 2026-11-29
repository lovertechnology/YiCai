const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '收起导航' : '展开导航');
  navigation.classList.toggle('open', open);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (event.target.closest('a') || !event.target.closest('.header')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width: 901px)').addEventListener('change', () => setMenu(false));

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
    title: ['走进常熟益彩'], description: '面向不同金属基材，提供从工业清洗到涂装前处理的产品。',
    link: '#about', action: '了解公司'
  }
];
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  const slide = slides[currentSlide];
  heroImage.src = slide.image;
  heroImage.alt = slide.alt;
  heroLabel.textContent = slide.label;
  headingLines.forEach((line, i) => { line.textContent = slide.title[i] || ''; });
  description.textContent = slide.description;
  if (currentSlide === 0) description.replaceChildren(...initialDescription.cloneNode(true).childNodes);
  action.textContent = slide.action;
  action.href = slide.link;
  hero.querySelector('#slide-number').textContent = String(currentSlide + 1).padStart(2, '0');
  markers.forEach((marker, i) => marker.setAttribute('aria-pressed', String(i === currentSlide)));
}

markers.forEach((marker, index) => marker.addEventListener('click', () => showSlide(index)));
hero.querySelector('#prev-slide').addEventListener('click', () => showSlide(currentSlide - 1));
hero.querySelector('#next-slide').addEventListener('click', () => showSlide(currentSlide + 1));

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
