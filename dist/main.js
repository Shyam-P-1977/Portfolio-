import { skills } from './content.js';
import { initGallery, icon, tags } from './gallery.js';

const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');

function navigation() {
  const nav = $('nav');
  const menu = $('.menu');
  function showMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    menu.innerHTML = icon(open ? 'close' : 'menu');
  }
  menu.onclick = () => {
    const open = !nav.classList.contains('open');
    showMenu(open);
    if (open) nav.querySelector('a').focus({preventScroll:true});
  };
  $('#gallery').addEventListener('close', () => {
    if (menu.offsetWidth && document.activeElement === document.body) menu.focus({preventScroll:true});
  });
  document.addEventListener('click', event => {
    if (!event.composedPath().includes(menu) && nav.classList.contains('open')) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      showMenu(false);
      menu.focus();
    }
  });
  const theme = $('.theme');
  theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  theme.onclick = () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    $('meta[name=theme-color]').content = dark ? '#1d1a19' : '#fbf7ef';
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {}
  };

  const progress = $('.progress');
  const links = [...nav.querySelectorAll('a')];
  const targets = links.map(link => $(link.hash));
  let queued = false;
  function update() {
    queued = false;
    const ratio = scrollY / Math.max(1, root.scrollHeight - innerHeight);
    progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0,ratio)) + ')';
    const index = targets.findLastIndex(el => el.getBoundingClientRect().top < innerHeight * .32);
    const contact = $('#contact').getBoundingClientRect().top < innerHeight / 2;
    links.forEach((link, i) => {
      if (index === i && !contact) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, {passive:true});
  addEventListener('resize', update);
  update();
}

// Only animate elements entering the viewport. Static content is visible without JS.
function revealOnScroll() {
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      target.classList.remove('waiting');
      if (!target.dataset.count || reduced.matches) continue;
      const value = Number(target.dataset.count);
      const decimals = Number.isInteger(value) ? 0 : 2;
      const start = performance.now();
      function count(now) {
        const t = Math.max(0,Math.min(1,(now-start)/850));
        target.textContent = (value * (1 - (1-t)**3)).toFixed(decimals);
        if (t < 1) requestAnimationFrame(count);
      }
      requestAnimationFrame(count);
    }
  }, {rootMargin:'0px 0px 24px'});
  document.querySelectorAll('.reveal,[data-count]').forEach(el => {
    if (el.classList.contains('reveal') && el.getBoundingClientRect().top > innerHeight) el.classList.add('waiting');
    observer.observe(el);
  });
}

function motion() {
  const portrait = $('.polaroid');
  const cursor = $('.cursor');
  const role = $('#role');
  const titles = ['Java Developer','UI-driven Web Developer','Hackathon Builder','AI/ML Explorer'];
  let index = 0;
  setInterval(() => {
    if (reduced.matches || document.hidden || scrollY > innerHeight || $('dialog[open]')) return;
    index = (index + 1) % titles.length;
    role.textContent = titles[index];
    role.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}], {duration:400});
  }, 3600);
  $('.studio').addEventListener('pointermove', event => {
    if (!fine.matches || reduced.matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    portrait.style.setProperty('--ry', ((event.clientX - rect.left)/rect.width - .5)*15 + 'deg');
    portrait.style.setProperty('--rx', (.5 - (event.clientY - rect.top)/rect.height)*13 + 'deg');
  });
  $('.studio').onpointerleave = () => portrait.removeAttribute('style');
  document.addEventListener('pointermove', event => {
    if (!fine.matches || reduced.matches) return;
    cursor.style.transform = 'translate3d(' + event.clientX + 'px,' + event.clientY + 'px,0)';
    cursor.classList.add('visible');
  }, {passive:true});
  document.addEventListener('pointerleave', () => cursor.classList.remove('visible'));
  for (const button of document.querySelectorAll('.magnetic')) {
    button.onpointermove = event => {
      if (!fine.matches || reduced.matches) return;
      const {left,top,width,height} = button.getBoundingClientRect();
      button.style.setProperty('--x', (event.clientX - left - width/2)*.065 + 'px');
      button.style.setProperty('--y', (event.clientY - top - height/2)*.14 + 'px');
    };
    button.onpointerleave = () => button.removeAttribute('style');
  }
}

function contact() {
  $('#contact-socials').append($('.socials').cloneNode(true));
  const email = $('.email a').textContent;
  const toast = $('.toast');
  let timer;
  function notify(text) {
    clearTimeout(timer);
    toast.textContent = text;
    toast.classList.add('shown');
    timer = setTimeout(() => toast.classList.remove('shown'), 3600);
  }
  $('.copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(email);
      notify('Email address copied');
    } catch {
      const range = document.createRange();
      range.selectNodeContents($('.email a'));
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      notify('Email selected. Use your device’s Copy command.');
    }
  };
  // No external form service. Keep private messages on the visitor's device.
  $('form').onsubmit = event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name').trim();
    const message = form.get('message').trim();
    if (!name || !message) return notify('Please add your name and message.');
    const body = message + '\r\n\r\n' + name + '\r\n' + form.get('email');
    location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Portfolio inquiry from ' + name) + '&body=' + encodeURIComponent(body);
    notify('If no app opened, copy my email address instead.');
  };
}

$('#clusters').innerHTML = skills.map(([glyph,label,items]) =>
  `<div><h4>${icon(glyph)}${label}</h4><div class="tags">${tags(items)}</div></div>`
).join('');
document.querySelectorAll('#clusters .tag').forEach(tag => {
  if (['Java','OOP','DSA','DBMS'].includes(tag.textContent)) tag.classList.add('core');
});
initGallery();
navigation();
contact();
revealOnScroll();
motion();
