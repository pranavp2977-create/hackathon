'use strict';

const find = selector => document.querySelector(selector);
const night = find('#night');
const filters = find('.filters');
const query = find('#query');
const savedOnly = find('#saved');
const reset = find('#reset');
const count = find('#count');
const storageMessage = find('#storage');
const key = 'after-class.walks.v1';

const walks = Array.from(document.querySelectorAll('article[data-kind]'), card => {
  const title = card.querySelector('h3').textContent;
  const description = card.querySelector('p').textContent;
  return {
    card, title, kind: card.dataset.kind, button: card.querySelector('.save'),
    keywords: [title, card.dataset.kind, description].join(' ').toLowerCase()
  };
});

// Keep the page usable when a browser blocks storage or data is damaged.
function readPreferences() {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}

const preferences = readPreferences();
const saved = new Set(walks.filter(w =>
  Array.isArray(preferences.saved) && preferences.saved.includes(w.title)
).map(w => w.title));
let dark = preferences.dark === true;
let category = filters.firstElementChild;
let onlySaved = false;

function persist() {
  try {
    localStorage.setItem(key, JSON.stringify({dark, saved: [...saved]}));
    storageMessage.hidden = true;
  } catch {
    storageMessage.hidden = false;
  }
}

function renderTheme() {
  document.documentElement.classList.toggle('dark', dark);
  night.setAttribute('aria-pressed', String(dark));
}

function render() {
  const term = query.value.trim().toLowerCase();
  const matches = [];
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button === category));
  }
  savedOnly.setAttribute('aria-pressed', String(onlySaved));
  for (const walk of walks) {
    const selected = saved.has(walk.title);
    const inCategory = category === filters.firstElementChild ||
      category.textContent === walk.kind;
    const visible = inCategory && walk.keywords.includes(term) && (!onlySaved || selected);
    walk.card.hidden = !visible;
    walk.button.setAttribute('aria-pressed', String(selected));
    // The visible label stays stable. aria-pressed and the check mark convey state.
    if (visible) matches.push(walk.title);
  }
  let summary = matches.length === 1 ? '1 walk shown · ' + matches[0] : matches.length + ' walks shown';
  if (matches.length === 0) {
    summary = onlySaved && saved.size === 0
      ? 'No saved walks yet. Reset filters and save a walk.'
      : 'No matches. Try another word or reset filters.';
  }
  const message = summary + ' · ' + saved.size + ' saved';
  if (count.textContent !== message) count.textContent = message;
}

filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  category = button;
  render();
});
query.addEventListener('input', render);
savedOnly.addEventListener('click', () => {
  onlySaved = !onlySaved;
  render();
});
reset.addEventListener('click', () => {
  category = filters.firstElementChild;
  query.value = '';
  onlySaved = false;
  render();
  query.focus();
});
night.addEventListener('click', () => {
  dark = !dark;
  renderTheme();
  persist();
});
for (const walk of walks) {
  walk.button.addEventListener('click', () => {
    if (saved.has(walk.title)) saved.delete(walk.title);
    else saved.add(walk.title);
    persist();
    render();
    // Removing a filtered result also hides its button.
    if (walk.card.hidden) savedOnly.focus();
  });
  walk.button.hidden = false;
}
for (const element of [night, filters, find('#tools')]) element.hidden = false;
renderTheme();
render();
