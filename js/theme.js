const themeToggle = document.getElementById('themeToggle');
const icon = themeToggle.querySelector('i');

const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
  icon.className = 'fas fa-sun';
}

themeToggle.addEventListener('click', () => {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  if (isLight) {
    document.documentElement.removeAttribute('data-theme');
    icon.className = 'fas fa-moon';
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    icon.className = 'fas fa-sun';
    localStorage.setItem('theme', 'light');
  }
});
