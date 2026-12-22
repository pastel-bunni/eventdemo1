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
