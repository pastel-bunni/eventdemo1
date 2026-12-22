const countdown = document.getElementById('countdown');
if (countdown) {
  const start = new Date('2027-06-19T15:00:00');
  const tick = () => {
    const s = Math.max(0, Math.floor((start - Date.now()) / 1000));
    countdown.textContent = s
      ? `${Math.floor(s / 86400)} days ${Math.floor(s / 3600) % 24} hours ${Math.floor(s / 60) % 60} mins ${s % 60} secs`
      : 'The festival has started';
  };
  tick();
  setInterval(tick, 1000);
}

const tabs = document.querySelectorAll('[data-day]');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => {
    t.setAttribute('aria-pressed', t === tab);
    document.getElementById(t.dataset.day).hidden = t !== tab;
  });
}));

const inputs = document.querySelectorAll('[data-price]');
inputs.forEach(input => input.addEventListener('input', () => {
  let total = 0;
  inputs.forEach(i => {
    total += Math.min(8, Math.max(0, Math.floor(i.value || 0))) * i.dataset.price;
  });
  const out = document.getElementById('total');
  out.textContent = total;
  const line = out.parentElement;
  line.classList.remove('pop');
  void line.offsetWidth; // restart animation
  line.classList.add('pop');
}));

const nav = document.querySelector('nav');
const menu = document.createElement('div');
menu.className = 'menu';
menu.id = 'menu';
nav.querySelectorAll('a:not(.logo)').forEach((a, i) => {
  a.style.setProperty('--i', i);
  menu.append(a);
});
const toggle = document.createElement('button');
toggle.className = 'toggle';
toggle.textContent = 'Menu';
toggle.setAttribute('aria-controls', 'menu');
const setMenu = open => {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? 'Close' : 'Menu';
};
setMenu(false);
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });
nav.append(toggle, menu);

if (![...menu.children].some(a => a.textContent === 'Home')) {
  const home = document.createElement('a');
  home.href = nav.querySelector('.logo').getAttribute('href');
  home.textContent = 'Home';
  if (!menu.querySelector('[aria-current]')) home.setAttribute('aria-current', 'page');
  menu.prepend(home);
  [...menu.children].forEach((a, i) => a.style.setProperty('--i', i));
}

const sea = document.querySelector('.sea');
if (sea && !sea.querySelector('.back')) {
  const back = document.createElement('div');
  back.className = 'wave back';
  sea.prepend(back);
}

const checkout = document.getElementById('checkout');
if (checkout) checkout.addEventListener('click', () => {
  document.getElementById('checkout-msg').textContent = 'Thanks! This is a demo, so no tickets have been booked.';
});
