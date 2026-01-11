
(function(){
  const root = document.documentElement;
  const themeToggleBtn = document.getElementById('themeToggle');
  const sidebar = document.querySelector('.sidebar');
  const sidebarToggleBtn = document.querySelector('.sidebar__toggle');
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') root.classList.add('theme-dark');
  function setThemeIcon(){
    const dark = root.classList.contains('theme-dark');
    if (themeToggleBtn){
      themeToggleBtn.dataset.label = dark ? 'Light mode' : 'Dark mode';
      const iconEl = themeToggleBtn.querySelector('.icon');
      if (iconEl) iconEl.textContent = dark ? '☀️' : '🌙';
    }
  }
  setThemeIcon();
  themeToggleBtn && themeToggleBtn.addEventListener('click', () => {
    const dark = root.classList.toggle('theme-dark');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    setThemeIcon();
  });
  const savedSidebar = localStorage.getItem('sidebar');
  if (savedSidebar === 'expanded') sidebar && sidebar.classList.add('sidebar--expanded');
  sidebarToggleBtn && sidebarToggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('sidebar--expanded');
    const expanded = sidebar.classList.contains('sidebar--expanded');
    localStorage.setItem('sidebar', expanded ? 'expanded' : 'collapsed');
    sidebarToggleBtn.animate([
      { transform: 'rotate(0deg) scale(1)' },
      { transform: 'rotate(10deg) scale(1.05)' },
      { transform: 'rotate(0deg) scale(1)' }
    ], { duration: 260, easing: 'ease-out' });
  });
})();
