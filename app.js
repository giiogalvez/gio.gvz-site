const navigation = document.querySelector('.navigation');
const toggle = document.querySelector('#toggle');
const nav = document.querySelector('#links');
const compact = matchMedia('(max-width: 780px)');

function showMenu(open) {
  toggle.hidden = !compact.matches;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
  nav.hidden = compact.matches && !open;
}
showMenu(false);
compact.addEventListener('change', () => showMenu(false));
toggle.addEventListener('click', () => showMenu(nav.hidden));
document.addEventListener('click', event => {
  if (event.target.closest('a') || !navigation.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !nav.hidden) {
    showMenu(false);
    toggle.focus();
  }
});

const filters = document.querySelector('.filters');
const projects = document.querySelectorAll('[data-topic]');
function filterProjects(topic) {
  filters.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === topic));
  });
  projects.forEach(project => {
    project.hidden = topic !== 'all' && !project.dataset.topic.split(' ').includes(topic);
  });
}
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) filterProjects(button.dataset.filter);
});
window.addEventListener('hashchange', () => {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('[data-topic][hidden]')) {
    filterProjects('all');
    target.scrollIntoView();
  }
});
