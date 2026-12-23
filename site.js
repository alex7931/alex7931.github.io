'use strict';

(() => {
  const language = document.querySelector('#language');
  const filters = document.querySelector('.filters');
  const buttons = [...filters.querySelectorAll('button')];
  const papers = [...document.querySelectorAll('.pub')];
  const alternate = new URL(language.href);
  const initial = new URLSearchParams(location.search).get('papers');
  let current = buttons.some(b => b.dataset.filter === initial) ? initial : 'all';

  function updateLink() {
    alternate.hash = location.hash;
    if (current === 'all') alternate.searchParams.delete('papers');
    else alternate.searchParams.set('papers', current);
    language.href = alternate.href;
  }

  function select(value) {
    current = value;
    if (location.protocol === 'https:' || location.protocol === 'http:') {
      const page = new URL(location.href);
      if (value === 'all') page.searchParams.delete('papers');
      else page.searchParams.set('papers', value);
      if (page.href !== location.href) history.replaceState(null, '', page.href);
    }
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === value)));
    papers.forEach(p => { p.hidden = value !== 'all' && p.dataset.kind !== value; });
    updateLink();
  }
  function showLinkedPaper() {
    const id = location.hash.slice(1);
    const paper = papers.find(p => p.id === id);
    if (paper && paper.hidden) {
      select('all');
      paper.scrollIntoView();
    }
    updateLink();
  }
  buttons.forEach(b => b.addEventListener('click', () => select(b.dataset.filter)));
  window.addEventListener('hashchange', showLinkedPaper);
  filters.hidden = false;
  select(current);
  showLinkedPaper();
})();
