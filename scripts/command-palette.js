const dialog = document.querySelector('[data-cmd-dialog]');
const openBtns = [...document.querySelectorAll('[data-cmd-open]')];

if (dialog && openBtns.length) {
  const input = dialog.querySelector('[data-cmd-input]');
  const list = dialog.querySelector('[data-cmd-list]');
  const emptyEl = dialog.querySelector('[data-cmd-empty]');
  const closeBtn = dialog.querySelector('[data-cmd-close]');
  const indexUrl = dialog.dataset.indexUrl;

  let catalog = null;
  let loading = false;
  let activeIndex = 0;

  async function ensureCatalog() {
    if (catalog || loading) return;
    loading = true;
    emptyEl.textContent = dialog.dataset.loading || '';
    emptyEl.hidden = false;
    try {
      const res = await fetch(indexUrl);
      if (!res.ok) throw new Error('Failed to load index');
      const raw = await res.json();
      catalog = raw.map((item) => ({
        ...item,
        haystack: `${item.t} ${item.d} ${item.c} ${item.s}`.toLowerCase(),
      }));
    } catch {
      catalog = [];
    } finally {
      loading = false;
      render(input.value);
    }
  }

  function setActive(index) {
    const links = [...list.querySelectorAll('a')];
    if (!links.length) return;
    activeIndex = (index + links.length) % links.length;
    links.forEach((a, i) => {
      const on = i === activeIndex;
      a.classList.toggle('is-active', on);
      a.setAttribute('aria-selected', String(on));
      if (on) a.scrollIntoView({ block: 'nearest' });
    });
  }

  function render(query) {
    if (!catalog) return;
    const terms = String(query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = terms.length
      ? catalog.filter((item) => terms.every((term) => item.haystack.includes(term)))
      : catalog.slice(0, 18);

    const shown = matches.slice(0, 24);
    list.replaceChildren();

    if (!shown.length) {
      emptyEl.textContent = dialog.dataset.empty || '';
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    const frag = document.createDocumentFragment();
    shown.forEach((item, idx) => {
      const li = document.createElement('li');
      li.setAttribute('role', 'option');
      const a = document.createElement('a');
      a.href = item.u;
      if (idx === 0) {
        a.className = 'is-active';
        a.setAttribute('aria-selected', 'true');
      }
      const title = document.createElement('span');
      title.className = 'cmd-item-title';
      title.textContent = item.t;
      const cat = document.createElement('span');
      cat.className = 'cmd-item-cat';
      cat.textContent = item.c;
      const desc = document.createElement('span');
      desc.className = 'cmd-item-desc';
      desc.textContent = item.d;
      a.append(title, cat, desc);
      a.addEventListener('mouseenter', () => setActive(idx));
      li.append(a);
      frag.append(li);
    });
    list.append(frag);
    activeIndex = 0;
  }

  function openPalette() {
    if (dialog.open) return;
    dialog.showModal();
    input.value = '';
    if (catalog) render('');
    else void ensureCatalog();
    requestAnimationFrame(() => input.focus());
  }

  function closePalette() {
    if (dialog.open) dialog.close();
  }

  openBtns.forEach((btn) => btn.addEventListener('click', openPalette));
  closeBtn?.addEventListener('click', closePalette);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closePalette();
  });

  input.addEventListener('input', () => render(input.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive(activeIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(activeIndex - 1);
    } else if (e.key === 'Enter') {
      const active = list.querySelector('a.is-active');
      if (active) {
        e.preventDefault();
        window.location.href = active.href;
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialog.open) closePalette();
      else openPalette();
    }
  });
}
