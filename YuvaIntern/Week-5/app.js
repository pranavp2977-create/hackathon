'use strict';
const walks = [
  {id:'ridge', name:'Vetal Tekdi', type:'Hills', intro:'Walk above the roofs of Pune on a rocky ridge.', tip:'Start on a marked path and pick a turning point before you set out. The descent needs daylight and shoes with good grip.', look:'Find a familiar landmark in the skyline and sketch its outline.', place:'Vetal Tekdi Pune'},
  {id:'city', name:'Old Pune', type:'City', intro:'Look for carved balconies in the lanes near Shaniwar Wada.', tip:'Meet outside Shaniwar Wada and choose a short loop on public streets. Pause away from traffic and ask before photographing people.', look:'Compare the lettering on an old shop sign with a new one.', place:'Shaniwar Wada Pune'},
  {id:'park', name:'Saras Baug', type:'Parks', intro:'Take a quiet lap along garden paths and stop in the shade.', tip:'Check the opening hours before you leave. Agree on a meeting point near the entrance and follow the garden paths.', look:'Sit quietly for a minute and count how many different birds you hear.', place:'Saras Baug Pune'}
];
const main = document.querySelector('main');
const notice = document.querySelector('#notice');
const total = document.querySelector('#total');
const key = 'afterclass.shortlist.v5';
const saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem(key) || '[]');
  if (!Array.isArray(ids)) throw new Error('Invalid list');
  for (const walk of walks) if (ids.includes(walk.id)) saved.add(walk.id);
} catch {
  notice.textContent = 'The previous list could not be loaded. You can start a new list here.';
}
total.textContent = saved.size;

// Only local catalogue values enter the markup. Never echo a URL fragment.
function saveButton(w) {
  const active = saved.has(w.id);
  return `<button data-save="${w.id}" aria-label="Save ${w.name}" aria-pressed="${active}"><span aria-hidden="true">${active?'✓':'+'}</span> Save</button>`;
}
function card(w) {
  return `<article><img width="600" height="300" src="assets/${w.id}.svg" alt="">
  <div class="row"><small>${w.type}</small>${saveButton(w)}</div>
  <h2><a href="#/walk/${w.id}">${w.name} <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14 14 2M3 2h11v11" fill="none" stroke="currentColor" stroke-width="2"/></svg></a></h2><p>${w.intro}</p></article>`;
}
function show(title, html, moveFocus) {
  document.title = title + ' | After Class';
  main.innerHTML = html;
  const heading = main.querySelector('h1');
  heading.tabIndex = -1;
  if (moveFocus) {
    heading.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}
function render(moveFocus = true) {
  const route = location.hash || '#/';
  const type = ['Hills','City','Parks'].find(t=>route==='#/type/'+t);
  const walk = walks.find(w=>route==='#/walk/'+w.id);
  document.querySelectorAll('nav a').forEach(a=>{
    if (a.hash===route || (a.hash==='#/' && (type||walk))) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  if (route==='#/' || type) {
    const tabs = ['All','Hills','City','Parks'].map(t=>
      `<a href="${t==='All'?'#/':'#/type/'+t}" ${(type||'All')===t?'aria-current="true"':''}>${t}</a>`).join('');
    show(type || 'Explore Pune',`<section class="hero"><div><small>Pune walking guide</small>
      <h1>Close the laptop.<br><em>Catch the sun.</em></h1>
      <p>Three walks around Pune for the time between your last lecture and sunset.</p>
      <a href="#/guide">Plan your first walk →</a></div>
      <img src="assets/pune-768.webp" width="768" height="512" fetchpriority="high" alt="Two friends on a ridge overlooking Pune at sunset"></section>
      <div class="row bar"><h2>Pick a walk</h2><nav aria-label="Filter walks">${tabs}</nav></div>
      <div class="grid">${walks.filter(w=>!type||w.type===type).map(card).join('')}</div>`,moveFocus&&!type&&!fromFilter);
    if (moveFocus && (type || fromFilter)) {
      const current = main.querySelector('[aria-current]');
      current.focus({preventScroll:true});
      current.scrollIntoView({block:'nearest'});
    }
  } else if (walk) {
    show(walk.name,`<section class="hero detail"><div><a href="#/">← All walks</a>
      <h1>${walk.name}</h1><small>${walk.type} · Pune</small><p>${walk.tip}</p>
      <div class="row">${saveButton(walk)} <a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(walk.place)}">View on Google Maps <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14 14 2M3 2h11v11" fill="none" stroke="currentColor" stroke-width="2"/></svg></a></div></div>
      <img src="assets/${walk.id}.svg" width="600" height="300" alt=""></section>
      <aside><h2>On the way</h2><p>${walk.look}</p><a href="#/saved">Open saved walks →</a></aside>`,moveFocus);
  } else if (route==='#/saved') {
    show('Saved walks',`<h1>Saved walks</h1>`+(saved.size?
      `<p>Your shortlist on this device. Press a checked Save button to remove a walk.</p><div class="grid">${walks.filter(w=>saved.has(w.id)).map(card).join('')}</div>`:
      '<p>Your list is empty. Choose Save on a walk to keep it here.</p><a href="#/">Explore walks →</a>'),moveFocus);
  } else if (route==='#/guide') {
    show('First walk',`<h1>First walk?</h1><div class="grid">
    <article><small>01 / Choose</small><h2>Keep it short</h2><p>Pick one place. Check local access, the weather and the daylight left for your return.</p></article>
    <article><small>02 / Pack</small><h2>Travel light</h2><p>Bring water, comfortable shoes and a charged phone. Save a meeting point before you leave.</p></article>
    <article><small>03 / Share</small><h2>Make a plan</h2><p>Tell a friend where you’re going and when you expect to be back.</p></article></div><a href="#/">Choose a walk →</a>`,moveFocus);
  } else {
    show('Page not found','<h1>Page not found</h1><p>This link does not match a walk.</p><a href="#/">Return to Explore →</a>',moveFocus);
  }
  fromFilter = Boolean(type);
}
let fromFilter = false;
main.addEventListener('click',event=>{
  const button = event.target.closest('button[data-save]');
  if (!button) return;
  const walk = walks.find(w=>w.id===button.dataset.save);
  if (!walk) return;
  if (saved.has(walk.id)) saved.delete(walk.id);
  else saved.add(walk.id);
  const active = saved.has(walk.id);
  total.textContent = saved.size;
  let message = walk.name + (active?' saved.':' removed.');
  try { localStorage.setItem(key,JSON.stringify([...saved])); }
  catch { message += ' Changes last only for this visit.'; }
  if (location.hash==='#/saved') render();
  else {
    button.setAttribute('aria-pressed',String(active));
    button.querySelector('span').textContent = active?'✓':'+';
  }
  notice.textContent = message;
});
window.addEventListener('hashchange',()=>{ notice.textContent=''; render(); });
render(false);
