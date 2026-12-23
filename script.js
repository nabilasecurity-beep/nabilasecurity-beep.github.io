const phrases = [
  'Ethical Hacker',
  'Penetration Tester',
  'Security Learner',
  'Curious by nature'
];

let p = 0, c = 0, deleting = false;
const typed = document.getElementById('typed');

function type() {
  const word = phrases[p];
  typed.textContent = deleting ? word.slice(0, c--) : word.slice(0, c++);

  let delay = deleting ? 45 : 90;

  if (!deleting && c > word.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && c < 0) {
    deleting = false;
    p = (p + 1) % phrases.length;
    c = 0;
    delay = 400;
  }
  setTimeout(type, delay);
}
type();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      entry.target.querySelectorAll('[data-count]').forEach(countUp);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

function countUp(el) {
  const target = +el.dataset.count;
  let n = 0;
  const step = Math.max(1, Math.round(target / 40));
  const timer = setInterval(() => {
    n += step;
    if (n >= target) { n = target; clearInterval(timer); }
    el.textContent = n;
  }, 40);
}