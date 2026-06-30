/* ===== PARTICULAS ===== */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.8 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.45 + 0.1;
    this.color = Math.random() > 0.5 ? '37,81,197' : '147,180,255';
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
    ctx.fill();
  }
}

for (let i = 0; i < 90; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(37,81,197,${0.12 * (1 - dist / 100)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ===== HAMBURGER ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

/* ===== TYPED EFFECT ===== */
const words = ['durar anos', 'converter clientes', 'gerar resultados', 'impressionar', 'crescer com você'];
let wordIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typed');

function type() {
  const word = words[wordIdx];
  if (!deleting) {
    typedEl.textContent = word.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === word.length) { deleting = true; setTimeout(type, 1800); return; }
  } else {
    typedEl.textContent = word.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) { deleting = false; wordIdx = (wordIdx + 1) % words.length; }
  }
  setTimeout(type, deleting ? 55 : 95);
}
type();

/* ===== SCROLL REVEAL ===== */
function checkReveal() {
  const threshold = window.innerHeight - 80;

  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < threshold) {
      el.classList.add('visible');
    }
  });

  document.querySelectorAll('.image-reveal').forEach(el => {
    if (el.getBoundingClientRect().top < threshold) {
      el.classList.add('visible');
    }
  });

  document.querySelectorAll('.diferencial-item').forEach((el, i) => {
    if (el.getBoundingClientRect().top < threshold) {
      setTimeout(() => el.classList.add('visible'), i * 120);
    }
  });

  document.querySelectorAll('.selo-item').forEach((el, i) => {
    if (el.getBoundingClientRect().top < threshold) {
      setTimeout(() => el.classList.add('visible'), i * 100);
    }
  });
}

window.addEventListener('scroll', checkReveal);
checkReveal();

/* ===== CONTADORES ===== */
function animateCount(el) {
  const target = parseInt(el.getAttribute('data-target'));
  let current = 0;
  const step = Math.ceil(target / 60);
  const interval = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(interval);
  }, 22);
}

const statsSection = document.getElementById('stats');
let countStarted = false;
const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !countStarted) {
    countStarted = true;
    document.querySelectorAll('.stat-num').forEach(animateCount);
  }
}, { threshold: 0.3 });
statsObserver.observe(statsSection);

/* ===== ORCAMENTO — WHATSAPP ===== */
const btnWpp = document.getElementById('btnWpp');
const hintEl = document.querySelector('.orcamento-hint');

document.querySelectorAll('input[name="servico"]').forEach(radio => {
  radio.addEventListener('change', () => {
    btnWpp.disabled = false;
    if (hintEl) hintEl.style.display = 'none';
  });
});
btnWpp.disabled = true;

btnWpp.addEventListener('click', function () {
  const selecionado = document.querySelector('input[name="servico"]:checked');
  if (!selecionado) return;

  const servico = selecionado.value;
  const nome = (document.getElementById('nomeCliente').value.trim()) || '';
  const saudacao = nome
    ? `Olá, meu nome é ${nome}. `
    : 'Olá! ';

  const msg = `${saudacao}Encontrei o site da Ramos Dev e tenho interesse em ${servico}. Poderia me passar mais detalhes, valores e prazo de entrega?`;
  const url = `https://wa.me/5549989039673?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
});

/* ===== ACTIVE NAV LINK ===== */
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current ? '#3b6ef0' : '';
  });
});
