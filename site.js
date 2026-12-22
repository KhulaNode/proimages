const theme = document.querySelector('.theme-switch input');
try {
  const saved = localStorage.getItem('proimages-color-preference');
  if (saved === 'light' || saved === 'dark') theme.checked = saved === 'dark';
} catch {
  // The switch also works when browser storage is unavailable.
}
theme.addEventListener('change', () => {
  try {
    localStorage.setItem('proimages-color-preference', theme.checked ? 'dark' : 'light');
  } catch {
    // Keep the selected theme for the current page.
  }
});

for (const button of document.querySelectorAll('[data-filter]')) {
  button.addEventListener('click', () => {
    for (const filter of document.querySelectorAll('[data-filter]')) {
      filter.setAttribute('aria-pressed', String(filter === button));
    }
    for (const item of document.querySelectorAll('[data-kind]')) {
      item.hidden = button.dataset.filter !== 'all' && item.dataset.kind !== button.dataset.filter;
    }
  });
}

const viewer = document.querySelector('.media-viewer');
if (viewer) {
  const content = viewer.querySelector('.viewer-content');
  const close = viewer.querySelector('.viewer-close');
  let opener;
  for (const button of document.querySelectorAll('.gallery-item')) {
    button.addEventListener('click', () => {
      opener = button;
      const media = button.querySelector('img, video, .gallery-placeholder').cloneNode(true);
      if (media.tagName === 'VIDEO') media.controls = true;
      content.replaceChildren(media);
      viewer.showModal();
    });
  }
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) {
      const bounds = viewer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    }
  });
  viewer.addEventListener('close', () => {
    content.replaceChildren();
    opener?.focus();
  });
}
