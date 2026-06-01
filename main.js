window.initPortfolio = function () {
  const navRoot = document.getElementById('navbar-root');
  window.renderNavbar(navRoot);

  const navLinks = document.querySelectorAll('.topbar nav a');
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const i18nElements = document.querySelectorAll('[data-i18n]');
  const langToggle = document.getElementById('lang-toggle');
  const themeToggle = document.getElementById('theme-toggle');

  const translations = window.translations || {};
  let currentLang = localStorage.getItem('portfolioLang') || 'en';
  let currentTheme = localStorage.getItem('portfolioTheme') || 'light';

  const translate = (lang, key) => {
    return translations[lang] && translations[lang][key] ? translations[lang][key] : '';
  };

  const applyLanguage = (lang) => {
    currentLang = lang;
    i18nElements.forEach((element) => {
      const key = element.dataset.i18n;
      element.innerText = translate(lang, key);
    });
    langToggle.innerText = lang === 'en' ? 'FR' : 'EN';
    themeToggle.innerText = translate(lang, currentTheme === 'dark' ? 'themeLabelLight' : 'themeLabelDark');
    localStorage.setItem('portfolioLang', lang);
  };

  const applyTheme = (theme) => {
    currentTheme = theme;
    document.body.classList.toggle('dark-mode', theme === 'dark');
    themeToggle.innerText = translate(currentLang, theme === 'dark' ? 'themeLabelLight' : 'themeLabelDark');
    localStorage.setItem('portfolioTheme', theme);
  };

  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'fr' : 'en');
  });

  themeToggle.addEventListener('click', () => {
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.id;
        const link = document.querySelector(`.topbar nav a[href="#${id}"]`);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach((item) => item.classList.remove('active'));
          link.classList.add('active');
        }
      });
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
  applyLanguage(currentLang);
  applyTheme(currentTheme);
};

document.addEventListener('DOMContentLoaded', window.initPortfolio);
