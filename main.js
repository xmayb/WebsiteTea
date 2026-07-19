// === 1. Sticky nav: меняем фон после того как проскроллили héro ===
const nav = document.getElementById('site-nav');
const steepBar = document.getElementById('steep-bar');

function setLanguage(lang) {
  if (!window.translations || !window.translations[lang]) return;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (window.translations[lang][key]) el.innerHTML = window.translations[lang][key];
  });
  document.documentElement.lang = lang;
  localStorage.setItem('lang', lang);
}

function updateLangButtonLabel(lang) {
  const labels = { pl: 'PL', en: 'EN', ru: 'RU' };
  const btn = document.getElementById('lang-toggle');
  if (btn) btn.textContent = labels[lang];
}

const languageCycle = ['pl', 'en', 'ru'];

function nextLanguage() {
  const current = localStorage.getItem('lang');
  const currentIndex = languageCycle.indexOf(current);
  const nextIndex = (currentIndex + 1) % languageCycle.length;
  const next = languageCycle[nextIndex];
  setLanguage(next);
  updateLangButtonLabel(next);
}

fetch('translations.json')
  .then(res => res.json())
  .then(data => {
    window.translations = data;
    const startLang = localStorage.getItem('lang') || 'en';
    setLanguage(startLang);
    updateLangButtonLabel(startLang);
  });

function onScroll() {
  // Фон навбара — только когда ушли из hero-зоны
  if (window.scrollY > 80) {
    nav.classList.add('bg-paper/90', 'backdrop-blur-sm', 'shadow-sm');
  } else {
    nav.classList.remove('bg-paper/90', 'backdrop-blur-sm', 'shadow-sm');
  }

  // Сигнатурная полоса "заваривания" — процент прокрутки страницы
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  steepBar.style.width = percent + '%';
}

// scroll-событие срабатывает очень часто — на реальном проекте это стоит
// "throttle"-ить (например через requestAnimationFrame), для скелета хватит и так
window.addEventListener('scroll', onScroll);
onScroll();

// === 2. Scroll-reveal через IntersectionObserver ===
// Это современный и производительный способ узнать "элемент показался на экране",
// без ручного вычисления getBoundingClientRect() на каждый скролл.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target); // анимация один раз, не при каждом скролле обратно
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

//Modal window
function openModal() {
  document.getElementById('myModal').classList.remove('hidden');
}
function closeModal() {
  document.getElementById('myModal').classList.add('hidden');
}





