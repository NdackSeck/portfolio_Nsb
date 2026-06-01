window.renderNavbar = function (container) {
  if (!container) return;
  container.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <span class="brand-mark"></span>
        <span data-i18n="name">N'Dack Seck Biteye</span>
      </div>
      <nav>
        <a href="#home" class="active" data-i18n="navHome">Home</a>
        <a href="#about" data-i18n="navAbout">About</a>
        <a href="#project" data-i18n="navProject">NumFlex</a>
        <a href="#skills" data-i18n="navSkills">Skills</a>
        <a href="#contact" data-i18n="navContact">Contact</a>
      </nav>
      <div class="controls">
        <button id="lang-toggle" class="control-btn">FR</button>
        <button id="theme-toggle" class="control-btn">Dark</button>
      </div>
    </header>
  `;
};
