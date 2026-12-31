const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Intro: remove after the animation, or on click
const intro = $('#intro');
const endIntro = () => intro.classList.add('done');
intro.addEventListener('click', endIntro);
setTimeout(endIntro, 2100);

// Navigation
const nav = $('#nav'), menu = $('#menu'), menuBtn = $('#menuBtn');
const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();
const setMenu = open => {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  if (open) nav.classList.add('solid'); else onScroll();
};
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => e.target.matches('a') && setMenu(false));

// Highlight the section in view
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting)
    $$('#menu a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

// Fade sections in as they appear
const reveal = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
}), { rootMargin: '0px 0px -60px 0px' });
$$('.reveal').forEach(el => reveal.observe(el));

// Count-up numbers
const counter = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count, decimals = (el.dataset.count.split('.')[1] || '').length;
  const suffix = el.dataset.suffix || '';
  counter.unobserve(el);
  if (calm) return;
  const start = performance.now();
  const tick = now => {
    const p = Math.max(0, Math.min((now - start) / 1200, 1));
    el.textContent = (end * p).toFixed(decimals) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}));
$$('[data-count]').forEach(el => counter.observe(el));

// Project details
$$('[data-modal]').forEach(card =>
  card.addEventListener('click', () => $('#' + card.dataset.modal).showModal()));
$$('dialog').forEach(d => d.addEventListener('click', e => {
  if (e.target === d || e.target.closest('.close')) d.close();   // backdrop or ×
}));

// Skills: edit this list to add or remove skills. [name, where it was used]
const skills = {
  'Languages': [['Java'], ['Python', 'Business Agent, Twiggy Genie, NewsFeed'], ['JavaScript'], ['TypeScript', 'SaveMom, CareSight AI'], ['SQL']],
  'Web & Backend': [['React.js', 'SaveMom, Twiggy Genie, NewsFeed, CareSight AI'], ['FastAPI', 'All four projects'], ['REST APIs', 'SaveMom'], ['OAuth', 'SaveMom'], ['HTML5'], ['CSS3'], ['Tailwind CSS', 'CareSight AI'], ['APScheduler', 'NewsFeed']],
  'AI & ML': [['Gemini API', 'Twiggy Genie, NewsFeed'], ['Model Context Protocol', 'Business Agent, Twiggy Genie'], ['NLP summarization', 'NewsFeed'], ['Computer Vision', 'CareSight AI'], ['OCR', 'CareSight AI'], ['ML Fundamentals']],
  'Databases': [['MySQL', 'Twiggy Genie'], ['Firebase Firestore']],
  'Tools': [['Git'], ['GitHub'], ['VS Code'], ['Postman']]
};
const tabs = $('.tabs'), panel = $('#panel');
const select = tab => {
  $$('button', tabs).forEach(b => { b.setAttribute('aria-selected', b === tab); b.tabIndex = b === tab ? 0 : -1; });
  panel.innerHTML = skills[tab.textContent]
    .map(([name, used]) => `<div class="skill"><b>${name}</b>${used ? `<small>${used}</small>` : ''}</div>`).join('');
};
Object.keys(skills).forEach(name => {
  const b = document.createElement('button');
  b.type = 'button'; b.role = 'tab'; b.textContent = name;
  b.setAttribute('aria-controls', 'panel');
  b.addEventListener('click', () => select(b));
  tabs.append(b);
});
tabs.addEventListener('keydown', e => {
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  const all = $$('button', tabs);
  const next = all[(all.indexOf(document.activeElement) + step + all.length) % all.length];
  next.focus(); select(next);
});
select(tabs.firstElementChild);

// Copy email
$('#copy').addEventListener('click', async e => {
  const btn = e.currentTarget;
  try { await navigator.clipboard.writeText('iniyaop5@gmail.com'); btn.textContent = 'Copied ✓'; }
  catch { btn.textContent = 'iniyaop5@gmail.com'; }
});

$('#year').textContent = new Date().getFullYear();

// "Email me" opens Gmail in a new tab; phones and tablets use their mail app instead
if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
  const mail = $('#emailMe');
  mail.href = 'mailto:iniyaop5@gmail.com?subject=Hello%20Iniya';
  mail.removeAttribute('target');
}
