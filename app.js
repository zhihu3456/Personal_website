import { renderPage, citation } from './render.mjs';
import { copy, publications } from './data.mjs';

const page = document.body.dataset.page;
const app = document.getElementById('app');
let lang = 'en';
try { lang = localStorage.getItem('academic-language') === 'zh' ? 'zh' : 'en'; } catch {}
let topic = 'all';
let toastTimer;

function render() {
  topic = 'all';
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = `${page === 'home' ? 'Zhihu Xu' : copy[lang][page] + ' — Zhihu Xu'} | ${lang === 'en' ? 'Environmental Epidemiology' : '环境流行病学'}`;
  app.innerHTML = renderPage(page, lang);
  // Restore fragment navigation after replacing the translated page content.
  const fragment = location.hash.slice(1);
  if (fragment) {
    try { document.getElementById(decodeURIComponent(fragment))?.scrollIntoView({ behavior: 'instant', block: 'start' }); } catch {}
  }
}
if (lang !== 'en') render();

function filterPublications() {
  const query = document.getElementById('pub-search').value.toLowerCase().trim();
  const year = document.getElementById('pub-year').value;
  const first = document.getElementById('first-author').checked;
  let count = 0;
  document.querySelectorAll('.publication').forEach(el => {
    const pub = publications.find(p => p.id === el.id);
    const visible = (topic === 'all' || pub.topic === topic) && (year === 'all' || String(pub.year) === year) && (!first || pub.first) && `${pub.title} ${pub.authors} ${pub.journal}`.toLowerCase().includes(query);
    el.hidden = !visible;
    if (visible) count++;
  });
  document.querySelector('.results-count').textContent = `${count} ${copy[lang].result}`;
  document.getElementById('no-results').hidden = count !== 0;
}

app.addEventListener('click', async event => {
  const target = event.target.closest('button');
  if (!target) return;
  if (target.matches('.language-switch')) {
    lang = lang === 'en' ? 'zh' : 'en';
    try { localStorage.setItem('academic-language', lang); } catch {}
    render();
    document.querySelector('.language-switch').focus({ preventScroll: true });
  }
  if (target.matches('.mobile-menu')) {
    const open = target.getAttribute('aria-expanded') !== 'true';
    target.setAttribute('aria-expanded', String(open));
    document.querySelector('.main-nav').classList.toggle('is-open', open);
  }
  if (target.matches('[data-filter]')) {
    topic = target.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => { b.classList.toggle('active', b === target); b.setAttribute('aria-pressed', String(b === target)); });
    filterPublications();
  }
  if (target.id === 'reset-filters') {
    document.getElementById('pub-search').value = '';
    document.getElementById('pub-year').value = 'all';
    document.getElementById('first-author').checked = false;
    document.querySelector('[data-filter="all"]').click();
  }
  if (target.matches('[data-cite]')) {
    const text = citation(publications.find(p => p.id === target.dataset.cite));
    try {
      await navigator.clipboard.writeText(text);
      const toast = document.querySelector('.toast');
      toast.textContent = copy[lang].copied;
      toast.classList.add('visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('visible'), 2500);
    } catch {
      document.getElementById('citation-text').textContent = text;
      document.getElementById('citation-dialog').showModal();
    }
  }
  if (target.matches('.dialog-close')) document.getElementById('citation-dialog').close();
  if (target.id === 'print-cv') window.print();
});
app.addEventListener('input', event => { if (event.target.id === 'pub-search') filterPublications(); });
app.addEventListener('change', event => { if (['pub-year','first-author'].includes(event.target.id)) filterPublications(); });
app.addEventListener('keydown', event => { if (event.key === 'Escape') { const menu = document.querySelector('.mobile-menu'); menu.setAttribute('aria-expanded','false'); document.querySelector('.main-nav').classList.remove('is-open'); } });
