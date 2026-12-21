const cards = [...document.querySelectorAll('.card')];
const toolbar = document.querySelector('#catalog-tools');
const filters = [...document.querySelectorAll('[data-filter]')];
const search = document.querySelector('#search');
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');
const plural = new Intl.PluralRules('ru');
const forms = { one: 'постановка', few: 'постановки', many: 'постановок', other: 'постановки' };

function normalize(text) {
  return text.toLocaleLowerCase('ru').replaceAll('ё', 'е');
}

const searchable = cards.map(card => ({
  card,
  text: normalize(card.dataset.search),
  child: card.dataset.child === 'true',
}));

function update() {
  const terms = normalize(search.value).trim().split(/\s+/);
  const onlyChildren = filters.find(button => button.dataset.filter === 'child')
    .getAttribute('aria-pressed') === 'true';
  let visible = 0;

  for (const { card, text, child } of searchable) {
    const matches = (!onlyChildren || child) && terms.every(term => text.includes(term));
    card.hidden = !matches;
    if (matches) visible += 1;
  }

  count.textContent = `${visible} ${forms[plural.select(visible)]}`;
  empty.hidden = visible !== 0;
}

function select(filter) {
  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  update();
}

for (const button of filters) {
  button.addEventListener('click', () => select(button.dataset.filter));
}
search.addEventListener('input', update);
document.querySelector('#reset').addEventListener('click', () => {
  search.value = '';
  select('all');
  search.focus();
});

toolbar.hidden = false;
update();
