const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Menú móvil
const menuBtn = $('.menu-btn'), menu = $('#menu');
const abrirMenu = (si) => {
  menu.classList.toggle('abierto', si);
  menuBtn.setAttribute('aria-expanded', si);
  menuBtn.textContent = si ? menuBtn.dataset.cerrar : menuBtn.dataset.abrir;
};
menuBtn.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));
menu.addEventListener('click', (e) => e.target.closest('a') && abrirMenu(false));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrirMenu(false); menuBtn.focus(); }
});

// La firma pequeña aparece en la cabecera cuando la grande ya no se ve
new IntersectionObserver(([e]) => $('.cabecera').classList.toggle('pasada', !e.isIntersecting))
  .observe($('.portada-foto'));

// Visor: recorre las fotos de la misma tira
const visor = $('.visor');
let grupo = [], actual = 0;
function ver(i) {
  actual = (i + grupo.length) % grupo.length;
  const texto = $('img', grupo[actual]).alt;
  $('img', visor).src = grupo[actual].href;
  $('img', visor).alt = texto;
  $('p', visor).textContent = texto;
  if (!visor.open) visor.showModal();
}
$$('.tira').forEach((t) => t.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a || e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  grupo = $$('a', t);
  ver(grupo.indexOf(a));
}));
$$('button', visor).forEach((b) => b.addEventListener('click', () => {
  const paso = +b.dataset.v;
  paso ? ver(actual + paso) : visor.close();
}));
visor.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') ver(actual + 1);
  if (e.key === 'ArrowLeft') ver(actual - 1);
});

// Un solo video a la vez
const videos = $$('video');
videos.forEach((v) => v.addEventListener('play', () => videos.forEach((o) => o !== v && o.pause())));

// Reserva: deja elegido el servicio y arma el mensaje
const reserva = $('#reserva');
$$('[data-tipo]').forEach((a) => a.addEventListener('click', () => { reserva.tipo.value = a.dataset.tipo; }));
reserva.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = reserva.dataset, tipo = reserva.tipo.selectedOptions[0].text;
  const fecha = reserva.fecha.value
    ? new Date(reserva.fecha.value + 'T12:00').toLocaleDateString(document.documentElement.lang, { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const texto = [`${d.hola} ${reserva.nombre.value.trim()}.`, `${tipo}.`, fecha && `${d.fecha}: ${fecha}.`, reserva.mensaje.value.trim()]
    .filter(Boolean).join('\n');
  const c = encodeURIComponent(texto);
  location.href = e.submitter?.value === 'correo'
    ? `mailto:info@rolandocabanillas.com?subject=${encodeURIComponent(`${d.asunto}: ${tipo}`)}&body=${c}`
    : `sms:+17542673064?&body=${c}`;
});

// Al cambiar de idioma, se queda en la misma sección
$$('.idiomas a').forEach((a) => a.addEventListener('click', () => {
  const s = $$('section[id]').filter((x) => x.getBoundingClientRect().top < innerHeight / 2).pop();
  if (s && s.id !== 'inicio') a.hash = s.id;
}));
