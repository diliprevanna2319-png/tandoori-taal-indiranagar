/* =====================================================================
   Restaurant template engine — renders the page from RESTAURANT
   (config.js), then wires interactions. Edit config.js, not this file.
   ===================================================================== */
(function render() {
  const R = window.RESTAURANT || {};
  const $ = (s, r = document) => r.querySelector(s);
  const setText = (key, val) => document.querySelectorAll(`[data-bind="${key}"]`).forEach(el => el.textContent = val);

  if (R.theme) {
    const s = document.documentElement.style;
    if (R.theme.gold) s.setProperty('--gold', R.theme.gold);
    if (R.theme.rose) s.setProperty('--rose', R.theme.rose);
    if (R.theme.plum) s.setProperty('--plum', R.theme.plum);
  }

  const areaCity = `${R.area || ''}, ${R.city || ''}`.replace(/^, |, $/g, '');
  const heroSub = (R.heroSub || '').replace('{area}', R.area || 'the city');

  setText('title', `${R.shortName || 'Restaurant'} — ${R.cuisine || ''}, ${areaCity}`);
  setText('markLetter', (R.shortName || 'R')[0]);
  setText('markLetter2', (R.shortName || 'R')[0]);
  setText('shortName', R.shortName || 'Restaurant');
  setText('tagline', R.tagline || '');
  setText('cuisine', R.cuisine || 'Kitchen');
  setText('area', R.area || '');
  setText('rating', R.rating || ''); setText('reviews', R.reviews || ''); setText('reviews2', R.reviews || '');
  setText('hours', R.hours || ''); setText('hours2', R.hours || '');
  setText('costForTwo', R.costForTwo || ''); setText('costForTwo2', R.costForTwo || '');
  setText('heroSub', heroSub);
  setText('footName', `${R.shortName || ''} · ${R.cuisine || ''}`.replace(/ · $/, ''));
  setText('footMeta', `${(R.addressLines && R.addressLines.slice(-1)[0]) || ''} · ${R.hours || ''} · ${R.rating || ''}★`);
  setText('awardChip', R.award ? `· 🏆 ${R.award}` : '');

  const areaShort = (R.mapQuery || R.area || '').split(' ').slice(0, 2).join(' ');
  setText('areaShort', areaShort);

  const md = $('[data-bind="desc"]');
  if (md) md.setAttribute('content', `${areaCity}'s ${R.cuisine || 'restaurant'}. ${R.rating || ''}★ from ${R.reviews || ''}+ diners. Reserve a table on WhatsApp.`);

  const telHref = 'tel:' + (R.phone || '').replace(/[^0-9+]/g, '');
  document.querySelectorAll('[data-bind="phoneTel"],[data-bind="phoneTel2"]').forEach(a => { a.href = telHref; a.textContent = R.phone || 'call us'; });

  const addr = $('#addr'); if (addr) addr.innerHTML = (R.addressLines || []).join('<br />');

  const sr = $('#statRating'); if (sr) sr.dataset.count = R.rating || '0';
  const sv = $('#statReviews'); if (sv) sv.dataset.count = (R.reviews || '0').replace(/\D/g, '');

  /* menu cards */
  const cards = $('#cards');
  if (cards) cards.innerHTML = (R.menu || []).map(m => `
    <article class="tilt reveal" data-emoji="${m.emoji}">
      <div class="tilt-glare"></div>
      <div class="tilt-body" data-emoji="${m.emoji}">
        <span class="card-ico">${m.emoji}</span>
        <h3>${m.title}</h3>
        <p>${m.desc}</p>
        <span class="card-price">${m.price}</span>
      </div>
    </article>`).join('');

  /* gallery */
  const gg = $('#galleryGrid');
  if (gg) gg.innerHTML = (R.gallery || []).map((g, i) => `
    <figure class="g-item ${i === 0 ? 'g-tall' : ''} reveal">
      <img loading="lazy" src="${g.src}" alt="${g.caption}" />
      <figcaption>${g.caption}</figcaption>
    </figure>`).join('');

  /* reviews */
  const rr = $('#reviewRow');
  if (rr) rr.innerHTML = (R.testimonials || []).map(t => `
    <figure class="quote reveal">
      <p>"${t.text}"</p>
      <figcaption>${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)} — ${t.author}</figcaption>
    </figure>`).join('');

  /* map */
  const q = encodeURIComponent(R.mapQuery || areaCity);
  const mf = $('#mapFrame'); if (mf) mf.src = `https://maps.google.com/maps?q=${q}&z=15&output=embed`;
  const ml = $('#mapsLink'); if (ml) ml.href = `https://www.google.com/maps/search/?api=1&query=${q}`;
})();


/* ================= interactions ================= */
const BIZ_WHATSAPP = (window.RESTAURANT && window.RESTAURANT.whatsapp) || '910000000000';
const BIZ_NAME = (window.RESTAURANT && window.RESTAURANT.shortName) || 'the restaurant';

document.getElementById('yr').textContent = new Date().getFullYear();

const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const links = document.querySelector('.nav-links');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 30), { passive: true });
burger.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const cIO = new IntersectionObserver((es) => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, target = parseFloat(el.dataset.count) || 0, dec = +(el.dataset.dec || 0), suffix = el.dataset.suffix || '';
  let start = null;
  const step = (t) => { if (!start) start = t; const p = Math.min((t - start) / 1400, 1); const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (target * eased).toFixed(dec) + (p === 1 ? suffix : ''); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); cIO.unobserve(el);
}), { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(c => cIO.observe(c));

const scene = document.getElementById('scene');
const floats = scene ? [...scene.querySelectorAll('.float')] : [];
function parallax(nx, ny) { floats.forEach(f => { const d = parseFloat(f.dataset.depth) * 40; f.style.transform = `translate(${nx * d}px, ${ny * d}px)`; }); }
addEventListener('mousemove', (e) => parallax((e.clientX / innerWidth - 0.5) * 2, (e.clientY / innerHeight - 0.5) * 2));
addEventListener('deviceorientation', (e) => { if (e.gamma == null) return; parallax(Math.max(-1, Math.min(1, e.gamma / 45)), Math.max(-1, Math.min(1, e.beta / 90))); });

document.addEventListener('pointermove', (e) => {
  const card = e.target.closest('.tilt'); if (!card) return;
  const r = card.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
  card.style.transform = `rotateY(${(px - 0.5) * 12}deg) rotateX(${(0.5 - py) * 12}deg) translateY(-6px)`;
  card.style.setProperty('--mx', px * 100 + '%'); card.style.setProperty('--my', py * 100 + '%');
});
document.addEventListener('pointerout', (e) => { const card = e.target.closest('.tilt'); if (card) card.style.transform = ''; });

function toast(text) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = text; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 4200);
}

/* reservation -> WhatsApp */
const DEMO = BIZ_WHATSAPP === '910000000000';
const form = document.getElementById('bookForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(form);
  const niceDate = f.get('date') ? new Date(f.get('date')).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) : '';
  const msg = `Hi ${BIZ_NAME}! I'd like to reserve a table.%0A%0A*Name:* ${f.get('name')}%0A*Guests:* ${f.get('guests')}%0A*Date:* ${niceDate}%0A*Time:* ${f.get('time')}%0A*Phone:* ${f.get('phone')}%0A%0APlease confirm my table. Thank you!`;
  if (DEMO) { toast('✨ Sample preview — live WhatsApp reservation activates once the number is connected.'); return; }
  window.open(`https://wa.me/${BIZ_WHATSAPP}?text=${msg}`, '_blank');
});

/* aurora canvas — warm tones */
(function aurora() {
  const c = document.getElementById('aurora');
  if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = c.getContext('2d'); let w, h;
  const blobs = [
    { x: .2, y: .2, r: .5, col: [223, 90, 51], vx: .00006, vy: .00009 },
    { x: .8, y: .25, r: .45, col: [232, 162, 60], vx: -.00008, vy: .00006 },
    { x: .5, y: .85, r: .55, col: [168, 67, 31], vx: .00007, vy: -.00007 },
  ];
  function resize() { const dpr = Math.min(devicePixelRatio || 1, 2); w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px'; }
  resize(); addEventListener('resize', resize, { passive: true });
  let t = 0;
  (function draw() {
    t++; ctx.clearRect(0, 0, w, h); ctx.globalCompositeOperation = 'lighter';
    blobs.forEach(b => {
      const x = (b.x + Math.sin(t * b.vx * 1000) * .12) * w, y = (b.y + Math.cos(t * b.vy * 1000) * .12) * h, rad = b.r * Math.min(w, h);
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, `rgba(${b.col.join(',')},.32)`); g.addColorStop(1, `rgba(${b.col.join(',')},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
    });
    requestAnimationFrame(draw);
  })();
})();

if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
