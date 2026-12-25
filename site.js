const menuToggle = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');
const mobileMenu = window.matchMedia('(max-width: 960px)');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.hidden = false;
menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', (event) => {
  if (!header.contains(event.target) || event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});
header.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenuOpen(false);
});
mobileMenu.addEventListener('change', () => setMenuOpen(false));
window.addEventListener('pageshow', () => setMenuOpen(false));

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
  document.addEventListener('click', (event) => {
    const button = event.target.closest('.gallery-item');
    if (!button) return;
    opener = button;
    const reel = button.dataset.instagramReel;
    if (reel && /^[A-Za-z0-9_-]+$/.test(reel)) {
      const link = document.createElement('a');
      link.href = 'https://www.instagram.com/reel/' + reel + '/';
      link.textContent = 'View on Instagram';
      const player = document.createElement('iframe');
      player.src = link.href + 'embed/';
      player.title = button.getAttribute('aria-label');
      player.allow = 'autoplay; fullscreen';
      content.replaceChildren(player, link);
    } else {
      const media = button.querySelector('img, video, .gallery-placeholder').cloneNode(true);
      if (media.tagName === 'VIDEO') {
        media.controls = true;
        media.muted = false;
        media.removeAttribute('muted');
      }
      content.replaceChildren(media);
    }
    viewer.showModal();
    content.querySelector("video")?.play().catch(() => {});
  });
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) {
      const bounds = viewer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    }
  });
  viewer.addEventListener('close', () => {
    content.querySelector('video')?.pause();
    content.replaceChildren();
    opener?.focus();
  });
}


// Keep the footer copyright current and reveal the gallery shortcut only after scrolling.
for (const year of document.querySelectorAll('[data-copyright-year]')) {
  year.textContent = new Date().getFullYear();
}
const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  const refreshBackToTop = () => {
    backToTop.hidden = window.scrollY < 500;
  };
  window.addEventListener('scroll', refreshBackToTop, { passive: true });
  window.addEventListener('pageshow', refreshBackToTop);
  refreshBackToTop();
  backToTop.addEventListener('click', (event) => {
    event.preventDefault();
    document.getElementById('top').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });
}
