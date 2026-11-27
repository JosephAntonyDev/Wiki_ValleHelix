const input = document.getElementById('search');
const chapters = Array.from(document.querySelectorAll('.guide-chapter'));
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function filter() {
  const terms = normalize(input.value.trim()).split(/\s+/);
  let found = 0;
  for (const chapter of chapters) {
    chapter.hidden = !terms.every(term => normalize(chapter.textContent).includes(term));
    if (!chapter.hidden) found++;
  }
  document.getElementById('empty-guide').hidden = found > 0;
}
input.addEventListener('input', filter);
document.getElementById('guide-links').addEventListener('click', event => {
  if (event.target.closest('a')) { input.value = ''; filter(); }
});
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); input.focus(); }
});
