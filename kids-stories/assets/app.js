document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  toggle?.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
}));
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelectorAll('[data-category]').forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
    const status = document.querySelector('#filter-status');
    const count = document.querySelectorAll('[data-category]:not([hidden])').length;
    if (status) status.textContent = document.documentElement.lang === 'tr' ? `${count} hikâye gösteriliyor.` : `${count} stories shown.`;
  });
});
const story = document.querySelector('.story-body');
if (story) {
  let size = 1.23;
  const smaller = document.querySelector('[data-size="smaller"]');
  const larger = document.querySelector('[data-size="larger"]');
  function resize(delta) {
    size = Math.max(1.05, Math.min(1.77, Math.round((size + delta) * 100) / 100));
    story.style.setProperty('--reading-size', `${size}rem`);
    smaller.disabled = size <= 1.05;
    larger.disabled = size >= 1.77;
  }
  smaller?.addEventListener('click', () => resize(-.18));
  larger?.addEventListener('click', () => resize(.18));
  const progress = document.querySelector('.reading-progress');
  function updateProgress() {
    const top = story.getBoundingClientRect().top + window.scrollY;
    const distance = story.offsetHeight - window.innerHeight;
    const value = distance <= 0 ? 1 : Math.max(0, Math.min(1, (window.scrollY - top) / distance));
    progress.style.width = `${value * 100}%`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
}
