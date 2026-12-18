(() => {
  const html = document.documentElement;
  const theme = document.getElementById('theme');
  const setTheme = value => {
    html.dataset.theme = value;
    theme.setAttribute('aria-pressed', String(value === 'dark'));
  };
  setTheme(html.dataset.theme);
  theme.addEventListener('click', () => {
    setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
    try { localStorage.setItem('hm-theme', html.dataset.theme); } catch (e) {}
  });

  const menu = document.getElementById('menu');
  const nav = document.getElementById('sections');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  menu.addEventListener('click', () => {
    toggleMenu(!nav.classList.contains('is-open'));
    if (nav.classList.contains('is-open')) nav.querySelector('a').focus();
  });
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      toggleMenu(false);
      menu.focus();
    }
  });

  const zoom = document.getElementById('zoom');
  if (zoom.showModal) {
    document.querySelectorAll('.art').forEach(link => {
      link.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const figure = zoom.querySelector('img');
        figure.src = link.href;
        zoom.querySelector('a').href = link.href;
        figure.alt = link.querySelector('img').alt;
        zoom.querySelector('p').textContent = link.closest('article').querySelector('h3').textContent;
        zoom.showModal();
      });
    });
    zoom.querySelector('button').addEventListener('click', () => zoom.close());
    zoom.addEventListener('click', e => {
      if (e.target === zoom) zoom.close();
    });
  }

  document.querySelectorAll('.copy').forEach(button => {
    button.addEventListener('click', async () => {
      const code = button.nextElementSibling;
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
      } catch (error) {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = 'Selected for copying';
      }
      window.setTimeout(() => { button.textContent = 'Copy BibTeX'; }, 2500);
    });
  });

  const search = document.getElementById('search');
  if (!search) return;
  const type = document.getElementById('type');
  const year = document.getElementById('year');
  const empty = document.getElementById('empty');
  const papers = Array.from(document.querySelectorAll('.paper')).map(element => ({
    element,
    text: [element.querySelector('h3').textContent, element.querySelector('.authors').textContent,
      element.querySelector('.badge').textContent, element.querySelector('.badge').title,
      element.querySelector('.finding').textContent, element.querySelector('pre').textContent].join(' ').toLowerCase()
  }));
  function filter() {
    let total = 0;
    const query = search.value.toLowerCase().trim().split(/\s+/);
    papers.forEach(({ element, text }) => {
      element.hidden = (year.value && year.value !== element.dataset.year) ||
        (type.value && type.value !== element.dataset.type) || !query.every(term => text.includes(term));
      if (!element.hidden) total++;
    });
    document.querySelectorAll('.collection').forEach(group => {
      group.hidden = !group.querySelector('.paper:not([hidden])');
    });
    document.getElementById('count').textContent = total + ' of ' + papers.length;
    empty.hidden = total !== 0;
  }
  search.addEventListener('input', filter);
  [type, year].forEach(select => select.addEventListener('change', filter));
  empty.querySelector('button').addEventListener('click', () => {
    search.value = type.value = year.value = '';
    filter();
    search.focus();
  });
  filter();
})();
