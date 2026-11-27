// main.js — the site's router and boot. Pages are hash routes (#/, #/economy,
// …) so the whole site is one static app/ folder that any static server can
// host, and every page is reachable by a link in the navigation, exactly as
// a visitor would travel it.

import { overviewView, populationView, economyView, societyView, regionsView, sourcesView, mountEconomy, mountRegions } from './views.js';

const ROUTES = {
  '/': { view: overviewView, title: 'Indonesia in numbers' },
  '/population': { view: populationView, title: 'Population' },
  '/economy': { view: economyView, title: 'Economy', mount: mountEconomy },
  '/society': { view: societyView, title: 'Society' },
  '/regions': { view: regionsView, title: 'Provinces', mount: mountRegions },
  '/sources': { view: sourcesView, title: 'Sources and method' },
};

const app = document.querySelector('#app');
const navLinks = document.querySelectorAll('.nav-link');

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const path = currentPath();
  const route = ROUTES[path];
  app.innerHTML = route.view();
  document.title = `NusaData — ${route.title}`;
  navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${path}`));
  if (route.mount) route.mount(app);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
