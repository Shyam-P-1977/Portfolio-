import { projects, milestones, profile, toolkit } from './content.js';

const $ = selector => document.querySelector(selector);
export const icon = name => `<svg class="icon" aria-hidden="true"><use href="assets/icons.svg#${name}"/></svg>`;
export const tags = items => items.map(item => `<span class="tag">${item}</span>`).join('');
const pad = n => String(n).padStart(2,'0');
const wrap = (n, length) => (n % length + length) % length;
const src = id => 'assets/' + id + (['ptdr','arcade'].includes(id) ? '.svg' : '.webp');
function image([id, caption], compact = false) {
  const small = compact && ['learn','work','garage','ev','expenses','clinic','courses'].includes(id);
  const responsive = small ? `srcset="assets/${id}-sm.webp 720w, ${src(id)} 1440w" sizes="(max-width:700px) 78vw, 460px"` : '';
  return `<img ${responsive} src="${src(id)}" width="1200" height="750" loading="lazy" draggable="false" alt="${caption}">`;
}
const external = (url, label, glyph) => url ?
  `<a class="text-link" href="${url}" target="_blank" rel="noopener">${icon(glyph)}${label}</a>` : '';
const links = project => external(project.live, 'Live', 'up-right') + external(project.repo, 'GitHub', 'github');
const detail = $('#detail');
const viewer = $('#lightbox');
const gallery = $('#gallery');
const deck = $('.deck');
const stack = $('#cards');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

// Horizontal intent captures the pointer only after a threshold, leaving taps and vertical scroll alone.
function swipe(area, move, release) {
  let pointer, suppress = false;
  area.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppress = false;
    if (event.target.closest('a,.circle,.btn')) return;
    pointer = { id:event.pointerId, start:event.clientX, last:event.clientX, y:event.clientY, t:event.timeStamp, v:0 };
  });
  area.addEventListener('pointermove', event => {
    if (event.pointerId !== pointer?.id) return;
    const dx = event.clientX - pointer.start;
    if (!pointer.active) {
      if (Math.abs(dx) < 7) return;
      if (Math.abs(dx) < Math.abs(event.clientY - pointer.y)) { pointer = null; return; }
      pointer.active = true;
      area.setPointerCapture(event.pointerId);
      area.classList.add('dragging');
    }
    const dt = Math.max(1, event.timeStamp - pointer.t);
    pointer.v = .45 * pointer.v + .55 * (event.clientX - pointer.last) / dt;
    pointer.last = event.clientX;
    pointer.t = event.timeStamp;
    move(dx);
  });
  function finish(event) {
    if (pointer?.id !== event.pointerId) return;
    const drag = pointer;
    pointer = null;
    if (!drag.active) return;
    suppress = true;
    area.classList.remove('dragging');
    const momentum = event.timeStamp - drag.t < 90 && !reduce.matches ? drag.v * 125 : 0;
    release(event.type === 'pointercancel' ? 0 : drag.last - drag.start + momentum);
  }
  for (const type of ['pointerup','pointercancel','lostpointercapture']) area.addEventListener(type, finish);
  area.addEventListener('click', event => {
    if (suppress && event.detail) { event.stopImmediatePropagation(); event.preventDefault(); suppress = false; }
  }, true);
}

// One reusable picture carousel powers both the case study and full-screen viewer.
function carousel(root, shots, initial = 0, fullscreen = false) {
  let current = initial;
  root.innerHTML = `<div class="media">
    <button class="slide" aria-label="${fullscreen ? 'Close enlarged image' : 'Enlarge image'}"></button>
    <div class="media-controls"><button class="circle prev" aria-label="Previous image">${icon('arrow')}</button>
      <p class="caption" aria-live="polite"></p>
      <button class="circle next" aria-label="Next image">${icon('arrow')}</button>
    </div></div>`;
  const slide = root.querySelector('.slide');
  const dialog = root.closest('dialog');
  function show(delta) {
    current = wrap(current + delta, shots.length);
    slide.innerHTML = image(shots[current], !fullscreen) + (fullscreen ? '' : icon('zoom'));
    slide.style.translate = '';
    root.querySelector('.caption').textContent = `${current + 1} / ${shots.length} · ${shots[current][1]}`;
  }
  slide.onclick = () => fullscreen ? viewer.close() : openViewer(shots, current);
  root.querySelector('.prev').onclick = () => show(-1);
  root.querySelector('.next').onclick = () => show(1);
  swipe(slide, dx => { if (!reduce.matches) slide.style.translate = dx * .25 + 'px'; },
    dx => show(Math.abs(dx) > 36 ? -Math.sign(dx) : 0));
  dialog.onkeydown = event => arrowKey(event, show);
  show(0);
}

function openViewer(shots, index) {
  // Replace the root so reopening never accumulates gesture listeners.
  const root = document.createElement('div');
  root.id = 'viewer';
  $('#viewer').replaceWith(root);
  carousel(root, shots, index, true);
  viewer.showModal();
}

function openProject(project) {
  $('#case').innerHTML = `
    <h2 id="case-title">${project.title}</h2>
    <div class="case-grid">
      <div><div id="case-images"></div><div class="case-links">${links(project)}</div></div>
      <div class="case-copy">
        <h3>Problem</h3><p>${project.problem}</p>
        <h3>Solution</h3><p>${project.solution}</p>
        <h3>Key features</h3><ul>${project.features.map(x => '<li>' + x + '</li>').join('')}</ul>
        <h3>Tech stack</h3><div class="tags">${tags(project.tech)}</div>
        <h3>My role</h3><p>${project.role}</p>
      </div>
    </div>`;
  carousel($('#case-images'), project.shots);
  detail.showModal();
  detail.scrollTop = 0;
}

function arrowKey(event, fn) {
  if (event.altKey || event.metaKey || event.ctrlKey) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    fn(event.key === 'ArrowRight' ? 1 : -1);
  }
}

// Keep each DOM node stable across filters so the deck can animate to its new order.
function createCard(project) {
  const card = document.createElement('article');
  card.className = 'project';
  card.innerHTML = `
    <button class="cover photo" aria-label="Expand ${project.title} preview">${image(project.shots[0],true)}${icon('zoom')}</button>
    <div class="project-info">
      <p class="kicker">${project.type}</p>
      <h3>${project.short || project.title}</h3>
      <p>${project.summary}</p>
      <div class="tags">${tags(project.tech)}</div>
      <div class="project-actions">
        <button class="btn ink" aria-haspopup="dialog">View details ${icon('up-right')}</button>
        ${links(project)}
      </div>
    </div>`;
  card.querySelector('.btn').onclick = () => openProject(project);
  card.querySelector('.cover').onclick = () => openViewer(project.shots, 0);
  card.onclick = () => {
    if (card.dataset.side) select(active + Number(card.dataset.side));
  };
  return card;
}
let cards = [];
let filtered = [];
let active = 0;

function position(offset = 0) {
  const count = filtered.length;
  filtered.forEach((card, i) => {
    let delta = i - active;
    if (Math.abs(delta) > count / 2) delta -= Math.sign(delta) * count;
    const distance = Math.abs(delta);
    card.dataset.side = delta || '';
    card.classList.toggle('current', !delta);
    card.setAttribute('aria-hidden', String(!!delta));
    card.querySelectorAll('button,a').forEach(el => { el.inert = !!delta; });
    card.style.zIndex = 5 - distance;
    card.style.setProperty('--side', Math.sign(delta));
    card.style.setProperty('--place', Math.sign(delta) * Math.min(distance, 2));
    card.style.setProperty('--depth', Math.min(distance, 2));
    card.classList.toggle('away', distance > 2);
  });
  stack.style.setProperty('--drag', offset + 'px');
}

function select(index) {
  if (stack.contains(document.activeElement)) deck.focus({preventScroll:true});
  active = wrap(index, filtered.length);
  position();
  const project = projects[cards.indexOf(filtered[active])];
  $('#selection').textContent = `${project.title}, ${active + 1} of ${filtered.length}`;
  $('#number').textContent = pad(active + 1);
  $('#total').textContent = pad(filtered.length);
  $('.track span').style.transform = 'scaleX(' + (active + 1) / filtered.length + ')';
  deck.querySelectorAll('.circle').forEach(el => { el.disabled = filtered.length < 2; });
}

function setupDeck() {
  if (cards.length) return;
  cards = projects.map(createCard);
  filtered = [...cards];
  stack.replaceChildren(...cards);
  document.querySelectorAll('.filters button').forEach(button => {
    button.onclick = () => {
      const by = button.textContent;
      $('.filters [aria-pressed=true]').setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed','true');
      filtered = cards.filter((card, i) => {
        const include = by === 'All' || projects[i].filters.includes(by);
        card.classList.toggle('filtered', !include);
        if (!include) {
          card.inert = true;
          card.classList.remove('current');
        } else card.inert = false;
        return include;
      });
      select(0);
    };
  });
  deck.querySelector('.prev').onclick = () => select(active - 1);
  deck.querySelector('.next').onclick = () => select(active + 1);
  document.addEventListener('keydown', event => {
    if (document.querySelector('dialog[open]') || event.target.closest('form,header')) return;
    const rect = stack.getBoundingClientRect();
    if (deck.contains(event.target) || (rect.top < innerHeight / 2 && rect.bottom > innerHeight / 2))
      arrowKey(event, n => select(active + n));
  });
  swipe(stack, dx => {
    if (!reduce.matches) stack.style.setProperty('--drag', Math.max(-220, Math.min(220, dx * .68)) + 'px');
  }, dx => {
    const step = Math.min(stack.clientWidth * .6, 330);
    const distance = Math.abs(dx) < 42 ? 0 : Math.min(2, filtered.length-1, Math.max(1,Math.round(Math.abs(dx)/step)));
    select(active - Math.sign(dx) * distance);
  });
  select(0);
}

function setupIndex() {
  const awards = milestones.flatMap(m => m.art ? [m.photo, m.art] : [m.photo]);
  const sections = {Profile:profile, Skills:toolkit, Projects:projects.map(p => p.shots[0]), Achievements:awards};
  function category(name) {
    const group = sections[name];
    for (const tab of gallery.querySelectorAll('.tabs button')) tab.setAttribute('aria-pressed',String(tab.textContent === name));
    const grid = $('#prints');
    grid.replaceChildren();
    group.forEach((photo, i) => {
      const button = document.createElement('button');
      const project = name === 'Projects' && projects[i];
      button.innerHTML = image(photo,true) + '<span>' + (project ? project.title : photo[1]) + '</span>';
      button.onclick = () => project ? openProject(project) : openViewer(group, i);
      grid.append(button);
    });
  }
  for (const name of Object.keys(sections)) {
    const tab = document.createElement('button');
    tab.textContent = name;
    tab.onclick = () => category(name);
    $('.tabs').append(tab);
  }
  document.querySelectorAll('[data-gallery]').forEach(button => {
    button.addEventListener('click', () => { category('Profile'); gallery.showModal(); gallery.scrollTop = 0; });
  });
  $('.timeline').innerHTML = milestones.map(m => `
    <article class="reveal">
      <span class="marker">${icon(m.icon)}</span>
      <div><p class="kicker">${m.label}</p><h3>${m.title}</h3><p>${m.text}</p>
      ${m.documentMonth ? `<small>Certificate PDF · <time datetime="${m.documentMonth}">${new Date(m.documentMonth + '-01T00:00Z').toLocaleDateString('en-IN', {month:'long', year:'numeric', timeZone:'UTC'})}</time></small>` : ''}</div>
      <button class="photo" data-picture="${m.photo[0]}" aria-label="Expand ${m.title} image">${image(m.photo)}${icon('zoom')}</button>
    </article>`).join('');
  for (const button of document.querySelectorAll('[data-picture]')) {
    const id = button.dataset.picture;
    const group = profile.some(x => x[0] === id) ? profile : awards.some(x => x[0] === id) ? awards : toolkit;
    button.onclick = () => openViewer(group, group.findIndex(item => item[0] === id));
  }
}

export function initGallery() {
  // Build the depth layers just before they enter the viewport. The image index
  // and direct anchor navigation work independently of the project deck.
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      setupDeck();
    }
  }, {rootMargin:'800px 0px'});
  observer.observe($('#projects'));
  $('#projects').addEventListener('focusin', setupDeck, {once:true});
  $('#projects').addEventListener('pointerdown', setupDeck, {once:true, capture:true});
  for (const link of document.querySelectorAll('a[href="#projects"]')) {
    link.addEventListener('click', setupDeck, {once:true});
  }
  setupIndex();
  for (const dialog of [gallery,detail,viewer]) {
    dialog.querySelector('.close').onclick = () => dialog.close();
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  }
}
