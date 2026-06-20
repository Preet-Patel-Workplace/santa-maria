// ============================================
// SANTA MARIA — INTERACTIONS
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- NAV SCROLL EFFECT ----
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  // ---- MOBILE MENU ----
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    hamburger.textContent = mobileMenu.classList.contains('open') ? '✕' : '☰';
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.textContent = '☰';
    });
  });

  // ---- SCROLL REVEAL ----
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach(el => observer.observe(el));

  // ---- 3D CARD TILT ON MOUSE MOVE ----
  const cardFront = document.querySelector('.hero__card--front');
  const cardStack = document.querySelector('.hero__card-stack');
  if (cardStack && cardFront) {
    cardStack.addEventListener('mousemove', (e) => {
      const rect = cardStack.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      cardFront.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    cardStack.addEventListener('mouseleave', () => {
      cardFront.style.transform = 'rotate(-1deg)';
    });
  }

  // ---- VALUE CARDS 3D TILT ----
  document.querySelectorAll('.value-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ---- GIVE OPTION CARDS 3D ----
  document.querySelectorAll('.give-option').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-5px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ---- ACTIVE NAV LINK HIGHLIGHT ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--plum)' : '';
      link.style.background = link.getAttribute('href') === `#${current}` ? 'var(--rose)' : '';
    });
  });

  // ---- SMOOTH SCROLL OFFSET FOR FIXED NAV ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });

  // ---- COUNTER ANIMATION FOR INSIGHTS ----
  const insightNums = document.querySelectorAll('.insight-card__num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const final = el.textContent;
        // Only animate if it's a pure number
        const num = parseInt(final.replace(/\D/g, ''));
        if (!isNaN(num) && !final.includes('∞') && !final.includes('/')) {
          let current = 0;
          const duration = 1200;
          const step = Math.ceil(num / (duration / 16));
          const suffix = final.replace(/[\d]/g, '');
          const timer = setInterval(() => {
            current = Math.min(current + step, num);
            el.textContent = current + suffix;
            if (current >= num) clearInterval(timer);
          }, 16);
        }
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  insightNums.forEach(el => counterObserver.observe(el));

});
