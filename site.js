import { courses, stack } from './catalog.js';

const one = (selector) => document.querySelector(selector);
const all = (selector) => Array.from(document.querySelectorAll(selector));
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="assets/ui.svg#${name}"/></svg>`;

// Only local catalogue entries are used as markup, never query strings or form values.
function issuer({ logo, issuer }) {
  return `<span class="issuer"><img src="assets/icons/${logo}" alt="">${issuer}</span>`;
}

const chips = (items) => `<span class="chips">${items.map((t) => `<span>${t}</span>`).join('')}</span>`;

one('#certificates').innerHTML = courses
  .map(
    (c, i) => `
  <button class="course" aria-haspopup="dialog" data-tilt data-course="${i}" style="--ink:${c.color}">
    ${issuer(c)}${icon('ArrowUpRight')}
    <strong>${c.title}</strong>
    ${chips(c.topics)}
    <span class="course-end">${c.badges ? `<span>${c.badges.length} badges</span>` : ''}
      <span>View details ${icon('ArrowRight')}</span>
    </span>
  </button>`,
  )
  .join('');

one('#techstack').innerHTML = Object.entries(stack)
  .map(
    ([group, entries]) => `
  <h3>${group}</h3>
  <ul>${entries
    .map(
      ([label, image, { logoOnly = false } = {}]) => `
    <li><img loading="lazy" width="42" height="38" alt="${logoOnly ? label : ''}" src="assets/icons/${image}">${logoOnly ? '' : `<span>${label}</span>`}</li>`,
    )
    .join('')}
  </ul>`,
  )
  .join('');

const totals = {
  projects: all('#projects article').length,
  certificates: courses.length,
  techstack: Object.values(stack).flat().length,
};
for (const item of all('.stats a')) {
  item.querySelector('strong').textContent = totals[item.dataset.open];
}

const tabs = all('[role=tab]');
function selectPanel(id) {
  for (const tab of tabs) {
    const target = document.getElementById(tab.getAttribute('aria-controls'));
    const selected = id === target.id;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    target.hidden = !selected;
  }
  updateHeader();
}
tabs.forEach((tab, i) => {
  tab.onclick = () => {
    const id = tab.getAttribute('aria-controls');
    selectPanel(id);
    history.replaceState(null, '', '#' + id);
  };
  tab.onkeydown = (event) => {
    const last = tabs.length - 1;
    const dest = { ArrowLeft: i ? i - 1 : last, ArrowRight: i === last ? 0 : i + 1, Home: 0, End: last };
    if (!Object.hasOwn(dest, event.key)) return;
    event.preventDefault();
    const next = tabs[dest[event.key]];
    next.click();
    next.focus();
  };
});
for (const shortcut of all('[data-open]')) {
  if (shortcut.dataset.open !== 'projects') shortcut.hash = shortcut.dataset.open;
  shortcut.onclick = () => selectPanel(shortcut.dataset.open);
}

const popup = one('dialog');
function showDetail(markup, type, color = '#6ddcff') {
  popup.className = type;
  popup.style.setProperty('--ink', color);
  one('#content').innerHTML = markup;
  popup.showModal();
  popup.scrollTop = 0;
  one('#close').focus({ preventScroll: true });
}
one('#close').onclick = () => popup.close();
popup.addEventListener('click', (event) => {
  if (event.target !== popup) return;
  const r = popup.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
    popup.close();
});
popup.onclose = () => {
  // The close event can arrive after another certificate has already opened.
  if (!popup.open) one('#content').replaceChildren();
};

function showCertificate(c) {
  const base = 'assets/certificates/';
  const external = (label, href) =>
    `<a href="${href}" target="_blank" rel="noopener noreferrer">${label} ${icon('ExternalLink')}</a>`;
  let extra = '';
  if (c.badges) {
    extra = `<details><summary>Five OpenAI badges</summary>
      ${c.badges.map(([label, url]) => external(label, url)).join('')}</details>`;
  } else if (c.extra) {
    const [label, img] = c.extra;
    extra = `<details><summary>${label}</summary><img src="${base + img}" alt="${label}"></details>`;
  }
  showDetail(
    `
    ${issuer(c)}
    <h2 id="detail-title">${c.title}</h2>
    <img class="paper" src="${base + c.paper}" alt="${c.title} certificate for Daniele De Blasio">
    ${c.pdf ? `<a href="${base + c.pdf}" download>${icon('Download')} Download certificate (PDF)</a>` : ''}
    ${c.verify ? external('Verify credential', c.verify) : ''}
    <h3>Course overview</h3>
    <p>${c.description}</p><p class="tools-used">${c.tools}</p>${extra}`,
    'credential',
    c.color,
  );
}
for (const card of all('[data-course]')) {
  card.onclick = () => showCertificate(courses[card.dataset.course]);
}

// The example is illustrative. Nothing is sent to an AI service.
let requestNumber = 0;
let hiddenData = false;
function repairOrder(number) {
  const id = String(number).padStart(2, '0');
  const customer = number ? `[PERSON_${id}]` : 'Anna Serra';
  const registration = number ? `[PLATE_${id}]` : 'AA123BB';
  const taxID = number ? `[VAT_${id}]` : '12345678901';
  return `<div class="order ${number ? 'masked' : ''}">
    <small>${number ? icon('ShieldCheck') + ' What the model sees' : icon('FileText') + ' Original document'}</small>
    <div>
      <dl>
        <dt>Customer</dt><dd><mark>${customer}</mark></dd>
        <dt>License plate</dt><dd><mark>${registration}</mark></dd>
        <dt>VAT number</dt><dd><mark>${taxID}</mark></dd>
      </dl>
      <p>Send the repair invoice to <mark>${customer}</mark>.</p>
    </div>
  </div>`;
}
one('#example').innerHTML = repairOrder(0);
one('#toggle').onclick = () => {
  hiddenData = !hiddenData;
  one('#example').innerHTML = repairOrder(hiddenData ? ++requestNumber : 0);
  one('#toggle').innerHTML = hiddenData ? icon('ArrowLeft') + ' Before' : 'After ' + icon('ArrowRight');
};
one('#project-info').onclick = () => {
  showDetail(
    `
    <small>Bachelor’s thesis</small><h2 id="detail-title">Privacy RAG</h2>
    <div class="comparison">${repairOrder(0)}${repairOrder(requestNumber || 1)}</div>
    ${chips(['RAG', 'Pseudonymisation', 'TypeScript', 'Node.js', 'Docker'])}
    <h3>Project Synopsis</h3>
    <p>${one('.summary p').textContent}</p>
    <p>This sample repair order shows how the assistant handles a customer’s name, license plate and VAT number. The mapping between aliases and original values stays local. The assistant checks the model’s response and restores permitted values locally before displaying the answer with its sources.</p>
    <a target="_blank" rel="noopener noreferrer" href="${one('.summary a').href}">View on GitHub ${icon('ExternalLink')}</a>`,
    'case-study',
  );
};

// The browser opens a Gmail draft. There is no contact database or mail relay.
one('form').addEventListener('formdata', (event) => {
  const data = event.formData;
  data.set(
    'body',
    data.get('body') + '\n\n' + one('#sender').value.trim() + ' <' + one('#reply').value.trim() + '>',
  );
});
one('#year').textContent = new Date().getFullYear();

// Navigation and the thin reading-progress indicator.
const menu = one('#menu');
const header = one('header');
const nav = all('#navigation a');
const sections = all('main > section');
const readingBar = one('#progress');
function setMenu(open) {
  header.classList.toggle('expanded', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.innerHTML = icon(open ? 'X' : 'Menu');
}
menu.onclick = (event) => {
  const open = !header.classList.contains('expanded');
  setMenu(open);
  if (open && event.detail === 0) nav[0].focus({ preventScroll: true });
};
header.addEventListener('focusout', (event) => {
  if (header.classList.contains('expanded') && event.relatedTarget && !header.contains(event.relatedTarget)) {
    setMenu(false);
  }
});
document.addEventListener('click', (event) => {
  if (header.classList.contains('expanded') && !event.composedPath().includes(menu)) setMenu(false);
});
const journey = one('.journey');
function updateHeader() {
  const offset = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  const bottom = offset >= maxScroll - 3;
  const selected = bottom
    ? sections.at(-1)
    : sections.filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.37).at(-1) || sections[0];
  for (const link of nav) {
    if (link.hash === '#' + selected.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  header.classList.toggle('compact', offset > 34);
  readingBar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, offset / (maxScroll || 1))) + ')';
  const path = journey.getBoundingClientRect();
  const read = Math.min(1, Math.max(0, (innerHeight * 0.85 - path.top) / path.height));
  journey.style.setProperty('--read', motion.matches ? read : 1);
}
let frame = 0;
function scheduleHeader() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    updateHeader();
  });
}
addEventListener('scroll', scheduleHeader, { passive: true });
addEventListener('resize', scheduleHeader);
new ResizeObserver(scheduleHeader).observe(document.body);
function panelFromHash() {
  const id = location.hash.slice(1);
  if (!Object.hasOwn(totals, id)) return;
  selectPanel(id);
  one('.tabs').scrollIntoView({ behavior: 'instant', block: 'start' });
}
selectPanel('projects');
addEventListener('hashchange', panelFromHash);
addEventListener('load', panelFromHash, { once: true });

const welcome = one('#welcome');
const role = one('#roles span');
const roles = one('#roles .sr-only').textContent.trim().replace(/\s+/g, ' ').split(', ');
let roleTimer, welcomeTimer;
function typeRoles() {
  clearTimeout(roleTimer);
  role.textContent = roles[0];
  if (!motion.matches) return;
  let index = 0,
    erasing = true;
  function tick() {
    if (document.hidden || scrollY > innerHeight || !welcome.hidden) {
      roleTimer = setTimeout(tick, 500);
      return;
    }
    const length = role.textContent.length + (erasing ? -1 : 1);
    role.textContent = roles[index].slice(0, length);
    let delay = erasing ? 35 : 73;
    if (!length) {
      erasing = false;
      index = (index + 1) % roles.length;
      delay = 260;
    } else if (length === roles[index].length) {
      erasing = true;
      delay = 2300;
    }
    roleTimer = setTimeout(tick, delay);
  }
  roleTimer = setTimeout(tick, 2300);
}
function enter() {
  clearTimeout(welcomeTimer);
  welcome.hidden = true;
  document.body.classList.remove('opening');
  document.body.classList.add('ready');
  typeRoles();
}
function playIntro() {
  document.body.classList.remove('ready');
  document.body.classList.add('opening');
  welcome.hidden = false;
  welcomeTimer = setTimeout(enter, motion.matches ? 4700 : 1500);
}
welcome.onclick = enter;
one('#replay').onclick = () => {
  window.scrollTo({ top: 0, behavior: 'instant' });
  history.replaceState(null, '', location.pathname + location.search);
  playIntro();
};
document.addEventListener('keydown', (event) => {
  if (!welcome.hidden && ['Tab', 'Escape', 'Enter', ' '].includes(event.key)) {
    if (event.key !== 'Tab') event.preventDefault();
    enter();
  } else if (event.key === 'Escape' && header.classList.contains('expanded')) {
    setMenu(false);
    menu.focus();
  }
});
motion.onchange = enter;
addEventListener('hashchange', () => {
  if (location.hash && !welcome.hidden) enter();
});
if (location.hash || !motion.matches || scrollY > 0) enter();
else playIntro();

const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      target.classList.toggle('visible', isIntersecting);
    }
  },
  { threshold: 0.08 },
);
for (const el of all('[data-reveal], main h2, .feature, .course, #techstack li')) {
  el.classList.add('reveal');
  observer.observe(el);
}

const pointer = one('#pointer');
document.addEventListener('pointermove', (event) => {
  if (!finePointer.matches || !motion.matches || event.pointerType !== 'mouse') return;
  pointer.style.translate = event.clientX - 17 + 'px ' + (event.clientY - 17) + 'px';
  pointer.classList.toggle('over', !!event.target.closest('button,a,summary'));
  pointer.hidden = false;
});
document.documentElement.onpointerleave = () => {
  pointer.hidden = true;
};
for (const card of all('[data-tilt]')) {
  card.addEventListener('pointermove', (e) => {
    if (!motion.matches || !finePointer.matches || e.pointerType !== 'mouse') return;
    const rect = card.getBoundingClientRect();
    const range = card.matches('.editor') ? 16 : 8;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(950px) rotateY(${range * x}deg) rotateX(${-range * y}deg)`;
  });
  card.onpointerleave = () => {
    card.style.transform = '';
  };
}
