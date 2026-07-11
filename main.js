// === 1. Sticky nav: меняем фон после того как проскроллили héro ===
const nav = document.getElementById('site-nav');
const steepBar = document.getElementById('steep-bar');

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


//Добавление RUS, ENG языков на сайтc

const translations = {
  pl: {
    "hero.title": "Czas zwolnić przy filiżance herbaty",
    "nav.menu": "Menu",
    "nav.about": "O nas",
  },
  en: {
    "hero.title": "Time to slow down over tea",
    "nav.menu": "Menu",
    "nav.about": "About",
  },
  ru: {
    "hero.title": "Время замедлить шаг за чашкой чая",
    "nav.menu": "Меню",
    "nav.about": "О нас",
  }
};

function setLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  document.documentElement.lang = lang;
  localStorage.setItem('lang', lang);
}


setLanguage(localStorage.getItem('lang') || 'en');


