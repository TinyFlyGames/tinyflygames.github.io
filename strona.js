/* sklep i film według ustawienia.js; na komputerze demo startuje w telefonie na stronie, na telefonie otwiera się na całym ekranie */
(() => {
  const G = window.GRA || {}, q = s => document.querySelectorAll(s), url = 'https://play.google.com/store/apps/details?id=com.aceofpaddles.game&hl=' + document.documentElement.lang;
  const dane = o => { const e = document.createElement('script'); e.type = 'application/ld+json'; e.textContent = JSON.stringify({ '@context': 'https://schema.org', ...o }); document.head.append(e); };
  if (G.sklep) dane({ '@type': 'MobileApplication', name: 'Ace of Paddles', operatingSystem: 'Android', applicationCategory: 'GameApplication', installUrl: url, url: location.href, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } });
  if (G.sklep) q('[data-sklep]').forEach(e => { const a = document.createElement('a'); a.className = e.className; a.href = url; a.textContent = e.dataset.sklep; e.replaceWith(a); });
  q('[data-film]').forEach(e => { const id = (G.film || {})[e.dataset.film] || (G.film || {}).en; if (id) { e.hidden = false; e.href = 'https://www.youtube.com/watch?v=' + id; if (G.filmDnia) dane({ '@type': 'VideoObject', name: e.dataset.nazwa, description: e.dataset.opis, thumbnailUrl: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg', uploadDate: G.filmDnia, duration: 'PT30S', embedUrl: 'https://www.youtube.com/embed/' + id }); } });
  q('[data-gra]').forEach(e => e.addEventListener('click', ev => { if (matchMedia('(max-width: 860px)').matches) return; ev.preventDefault(); const f = document.createElement('iframe'); f.src = e.href; f.title = 'Ace of Paddles'; f.allow = 'autoplay'; e.replaceWith(f); f.focus(); }));
})();
