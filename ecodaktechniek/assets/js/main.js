'use strict';
const one = (query, scope = document) => scope.querySelector(query);
const all = (query, scope = document) => [...scope.querySelectorAll(query)];

all('.photo img').forEach(image => {
  const fallback = () => {
    image.hidden = true;
    image.parentElement.classList.add('failed');
  };
  image.addEventListener('error', fallback);
  if (image.complete && !image.naturalWidth) fallback();
});

const menu = one('.hamb'), nav = one('#nav'), drop = one('.dropbtn'), list = one('#diensten');
function dropdown(open) {
  drop.setAttribute('aria-expanded', String(open));
  drop.setAttribute('aria-label', open ? 'Verberg expertises' : 'Toon expertises');
  list.hidden = !open;
}
function toggleMenu(open) {
  if (!open) dropdown(false);
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
}
menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  toggleMenu(open);
  if (open) one('a', nav).focus();
});
drop.addEventListener('click', () => dropdown(list.hidden));
function closeOutside(event) {
  if (!event.target.closest('.group')) dropdown(false);
  if (!event.target.closest('header')) toggleMenu(false);
}
document.addEventListener('click', closeOutside);
document.addEventListener('focusin', closeOutside);
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!list.hidden) { dropdown(false); drop.focus(); }
  else if (nav.classList.contains('open')) { toggleMenu(false); menu.focus(); }
});
matchMedia('(min-width:1130px)').addEventListener('change', () => toggleMenu(false));

const slides = all('.slide');
let current = 0;
all('.controls button').forEach((button, i) => button.addEventListener('click', () => {
  slides[current].hidden = true;
  current = (current + (i ? 1 : -1) + slides.length) % slides.length;
  slides[current].hidden = false;
  one('.controls span span').textContent = slides[current].dataset.label;
}));

const filters = all('[data-filter]');
if (filters.length) {
  const cards = all('[data-type]');
  function filter(type) {
    if (!filters.some(el => el.dataset.filter === type)) type = 'alle';
    filters.forEach(el => el.setAttribute('aria-pressed', String(el.dataset.filter === type)));
    cards.forEach(el => el.hidden = type !== 'alle' && el.dataset.type !== type);
    one('#references').hidden = !one('.ref:not([hidden])');
    one('#count').textContent = cards.filter(el => !el.hidden).length + ' projecten';
  }
  const fromURL = () => filter(new URL(location.href).searchParams.get('type'));
  filters.forEach(el => el.addEventListener('click', () => {
    const type = el.dataset.filter;
    filter(type);
    const url = new URL(location.href);
    if (type === 'alle') url.searchParams.delete('type');
    else url.searchParams.set('type', type);
    if (/^https?:$/.test(location.protocol) && url.href !== location.href) history.pushState(null, '', url);
  }));
  window.addEventListener('popstate', fromURL);
  fromURL();
}

// Uitsluitend lokale validatie. Geen opslag, netwerkverzoek of formulieractie.
all('form').forEach(form => {
  const fields = all('input, textarea, select', form);
  const success = one('.success', form);
  function check(field) {
    const value = field.value.trim();
    let message = '';
    if (field.type === 'checkbox' && !field.checked) message = 'Bevestig dat u de uitleg over privacy hebt gelezen.';
    else if (field.validity.badInput) message = 'Vul een geldig getal in.';
    else if (field.required && !value) message = field.id === 'categorie' ? 'Kies een categorie.' : 'Vul dit veld in.';
    else if (field.type === 'email' && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) message = 'Vul een geldig e-mailadres in.';
    else if (field.type === 'tel' && value && (!/^\+?[\d ()-]+$/.test(value) || !/^\d{8,15}$/.test(value.replace(/\D/g,'')))) message = 'Vul een geldig telefoonnummer in met 8 tot 15 cijfers.';
    else if (field.type === 'number' && !field.validity.valid) message = 'Vul een oppervlakte van minimaal 0,01 m² in.';
    one('#err-' + field.id).textContent = message;
    field.setAttribute('aria-invalid', String(Boolean(message)));
    return !message;
  }
  form.addEventListener('input', e => {
    success.hidden = true;
    if (e.target.hasAttribute('aria-invalid')) check(e.target);
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    success.hidden = true;
    const invalid = fields.filter(field => !check(field));
    if (invalid.length) { invalid[0].focus(); return; }
    form.reset();
    success.hidden = false;
    success.focus();
  });
  one('button[type=submit]', form).disabled = false;
});
