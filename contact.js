for (const form of document.querySelectorAll('[data-whatsapp]')) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('name').trim();
    const booking = form.dataset.whatsapp === 'booking';
    const message = booking
      ? [
          `Hi Pro Images, I’m ${name} and I’d like to make a booking request.`,
          `Service: ${data.get('service')}`,
          data.get('date') && `Preferred date: ${data.get('date')}`,
          data.get('details').trim() && `Project details: ${data.get('details').trim()}`,
        ].filter(Boolean).join('\n')
      : `Hi Pro Images, I’m ${name}.\n\n${data.get('message').trim()}`;

    const url = new URL('https://wa.me/27647869113');
    url.searchParams.set('text', message);
    window.location.assign(url.href);
  });

  form.querySelector('button[type="submit"]').disabled = false;
}
