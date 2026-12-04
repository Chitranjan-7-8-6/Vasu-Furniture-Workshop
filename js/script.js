// ===== यहाँ बदलाव करें (Edit here) =====
const SITE = {
  name: 'वासु फ़र्नीचर वर्कशॉप',
  phone: '9429018467',
  whatsapp: '919429018467',
  email: 'chitranjanvishwakarma84@gmail.com',
  scriptUrl: 'https://script.google.com/macros/s/AKfycbzE1LCoC__lsiJzYyycxYHg8ycl1BwFRcaVoMZVhy_u064TAiteZIyVoFAggYnY2hvG/exec',    // TODO: Apps Script Web App का /exec लिंक डालें
  sheetUrl: 'https://docs.google.com/spreadsheets/d/1UweJAC7gKQS1erTZ8PYZnb86maVFGif-OuhOjyjga_I/edit?gid=0#gid=0',     // TODO: अपनी Google Sheet का लिंक डालें (सिर्फ़ एडमिन के लिए)
  instagram: 'https://www.instagram.com/bablu_kuma_vishwakrma/',   // TODO: अपना Instagram लिंक डालें
  facebook: 'https://www.facebook.com/profile.php?id=100038732891803'     // TODO: अपना Facebook लिंक डालें
};
// Header का logo image/logo.jpeg से लोड होता है।
const cur = location.pathname.split('/').pop() || 'index.html';
const base = cur === 'admin.html' ? 'index.html' : '';
const pages = [['home','होम'],['about','हमारे बारे में'],['services','सेवाएँ'],['gallery','गैलरी'],['contact','संपर्क']];
const links = pages.map(p => `<a href="${base}#${p[0]}" data-s="${p[0]}">${p[1]}</a>`).join('');
document.getElementById('hdr').innerHTML = `<header><div class="wrap bar">
<a class="logo" href="${base}#home"><img src="image/logo2.jpeg" alt="वासु फ़र्नीचर लोगो" height="42">${SITE.name}</a>
<button class="menu" aria-label="मेन्यू" aria-expanded="false">मेन्यू</button>
<nav>${links}</nav>
<div class="ico"><a href="tel:+91${SITE.phone}" aria-label="कॉल करें">📞</a><a href="https://wa.me/${SITE.whatsapp}" aria-label="WhatsApp">💬</a><a href="admin.html" aria-label="एडमिन लॉगिन" title="एडमिन">🔒</a></div></div></header>`;
document.getElementById('ftr').innerHTML = `<footer><div class="wrap"><div class="cols">
<div><h3>${SITE.name}</h3><p>लकड़ी से जुड़ा हर काम, शहर और गाँव दोनों जगह। वाराणसी और मिर्ज़ापुर।</p></div>
<div><h3>पेज</h3>${links}</div>
<div><h3>संपर्क</h3><a href="tel:+91${SITE.phone}">📞 ${SITE.phone}</a>
<a href="https://wa.me/${SITE.whatsapp}">💬 WhatsApp</a>
<a href="mailto:${SITE.email}">✉️ ${SITE.email}</a>
<p class="social-label">सोशल मीडिया</p><div class="social-links" aria-label="सोशल मीडिया">
<a href="${SITE.instagram}" aria-label="Instagram" title="Instagram" target="_blank" rel="noopener noreferrer"><svg class="icon-instagram" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle class="social-dot" cx="17.5" cy="6.5" r="1"></circle></svg></a>
<a href="${SITE.facebook}" aria-label="Facebook" title="Facebook" target="_blank" rel="noopener noreferrer"><svg class="icon-facebook" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8z"></path></svg></a>
</div></div></div>
<small>© ${new Date().getFullYear()} ${SITE.name}। सर्वाधिकार सुरक्षित।</small></div></footer>
<a class="wa" href="https://wa.me/${SITE.whatsapp}">WhatsApp करें</a>`;
const btn = document.querySelector('.menu'), nav = document.querySelector('nav');
btn.onclick = () => btn.setAttribute('aria-expanded', nav.classList.toggle('open'));
nav.onclick = e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } };
if (!base && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting)
    document.querySelectorAll('[data-s]').forEach(a => a.classList.toggle('on', a.dataset.s === e.target.id)); }),
    { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main > [id]').forEach(x => io.observe(x));
}
document.querySelectorAll('[data-wa]').forEach(a => a.href = 'https://wa.me/' + SITE.whatsapp);
document.querySelectorAll('[data-tel]').forEach(a => a.href = 'tel:+91' + SITE.phone);
const galleryGrid = document.querySelector('.grid');
const lightbox = document.getElementById('gallery-lightbox');
if (galleryGrid && lightbox) {
  const lightboxStage = lightbox.querySelector('.lightbox-stage');
  const closeButton = lightbox.querySelector('.lightbox-close');
  let lastGalleryItem;
  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    if (lastGalleryItem) lastGalleryItem.focus();
  };
  galleryGrid.addEventListener('click', event => {
    const item = event.target.closest('[data-gallery-item]');
    if (!item) return;
    lastGalleryItem = item;
    lightboxStage.replaceChildren();
    const image = item.querySelector('img');
    if (image) {
      const enlargedImage = image.cloneNode();
      enlargedImage.alt = image.alt || item.getAttribute('aria-label') || 'गैलरी की फ़ोटो';
      lightboxStage.appendChild(enlargedImage);
    } else {
      const preview = document.createElement('div');
      preview.className = 'lightbox-placeholder';
      preview.textContent = item.textContent.trim();
      lightboxStage.appendChild(preview);
    }
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    closeButton.focus();
  });
  closeButton.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });
}
const f = document.getElementById('quote');
if (f) f.onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f));
  if (SITE.scriptUrl) fetch(SITE.scriptUrl, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify({ action: 'submit', ...d }) }).catch(() => {});
  const t = `नमस्ते, मुझे कोटेशन चाहिए।\nनाम: ${d.name}\nफ़ोन: ${d.phone}\nशहर/गाँव: ${d.place}\nकाम: ${d.work}\nविवरण: ${d.msg}`;
  window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`, '_blank');
  f.reset();
  document.getElementById('fmsg').textContent = 'धन्यवाद! आपकी जानकारी मिल गई है। हम जल्द संपर्क करेंगे।';
};
