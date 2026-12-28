const input = document.querySelector('#search');
const cards = [...document.querySelectorAll('.guide-chapter')];
const buttons = [...document.querySelectorAll('.filters button')];
const dialog = document.querySelector('dialog');
const detail = document.querySelector('#detail');
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const index = cards.map(card => normalize(card.textContent + ' ' + card.id));
let group = buttons[0], trigger;
function filter(selected = group) {
  group = selected;
  buttons.forEach(button => button.setAttribute('aria-pressed', button === group));
  const words = normalize(input.value).trim().split(/\s+/);
  let size = 0;
  cards.forEach((card, i) => {
    card.hidden = (group !== buttons[0] && group.textContent !== card.dataset.group)
      || !words.every(word => index[i].includes(word));
    if (!card.hidden) size++;
  });
  document.querySelector('#empty').hidden = size !== 0;
  document.querySelector('#count').textContent = size === 1 ? '1 guía' : size + ' guías';
}
input.addEventListener('input', () => filter());
buttons.forEach(button => button.addEventListener('click', () => filter(button)));
document.querySelector('#empty button').onclick = () => {
  input.value = ''; filter(buttons[0]); input.focus();
};
document.addEventListener('keydown', event => {
  if (dialog.open) return;
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault(); input.focus(); input.select();
  }
  if (event.target === input && event.key === 'Enter') {
    const first = cards.find(card => !card.hidden);
    if (first) first.querySelector('a').click();
  }
});
function showRoute() {
  const card = cards.find(el => '#' + el.id === location.hash);
  if (!card) { if (dialog.open) dialog.close(); return; }
  const body = card.querySelector('.reading').cloneNode(true);
  const title = document.createElement('h2');
  title.id = 'chapter-title';
  title.textContent = card.querySelector('h3').textContent;
  const category = document.createElement('small');
  category.textContent = card.dataset.group + ' · Vista de diseño';
  body.prepend(category, title);
  detail.replaceChildren(card.querySelector('img').cloneNode(), body);
  dialog.showModal();
  dialog.scrollTop = 0;
}
function leave() {
  if (history.state?.guide) history.back();
  else { history.replaceState(null, '', location.pathname + location.search); dialog.close(); }
}
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link && cards.some(card => '#' + card.id === link.hash) && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    trigger = document.activeElement === input ? input : link;
    history.pushState({guide:true}, '', link.hash);
    showRoute();
  }
});
dialog.addEventListener('cancel', e => { e.preventDefault(); leave(); });
dialog.addEventListener('click', e => {
  if (e.target.closest('.close, .reading a')) { e.preventDefault(); leave(); }
});
dialog.addEventListener('close', () => {
  (trigger || input).focus({preventScroll:true});
});
window.addEventListener('popstate', showRoute);
const compact = matchMedia('(max-width:700px)');
const hint = input.placeholder;
function resizeHint() { input.placeholder = compact.matches ? 'Buscar en la wiki' : hint; }
compact.addEventListener('change', resizeHint);
resizeHint();
document.body.classList.add('enhanced');
filter();
showRoute();
