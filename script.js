const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (e) => {
  if (glow) {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const cards = document.querySelectorAll('.project-card, .glass-card');
cards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,122,24,.13), rgba(255,255,255,.76) 38%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = 'rgba(255,255,255,.72)';
  });
});
