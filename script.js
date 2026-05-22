/* ============================
   PAWGROOM — script.js
   ============================ */

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  const scrollTop = document.getElementById('scroll-top');
  scrollTop.classList.toggle('visible', window.scrollY > 300);
});

// ===== HAMBURGER MENU =====
function toggleMenu() {
  const links = document.getElementById('nav-links');
  links.classList.toggle('open');
}

// Close menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('nav-links').classList.remove('open');
  });
});

// ===== SCROLL TO TOP =====
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== HERO SEARCH =====
function searchGroomers() {
  const location = document.getElementById('location-input').value.trim();
  const breed = document.getElementById('breed-select').value;
  if (!location) {
    document.getElementById('location-input').focus();
    document.getElementById('location-input').style.boxShadow = '0 0 0 3px rgba(244,114,182,0.4)';
    setTimeout(() => {
      document.getElementById('location-input').style.boxShadow = '';
    }, 1500);
    return;
  }
  // Scroll to groomers section with animation
  document.getElementById('groomers').scrollIntoView({ behavior: 'smooth' });
  // Animate the groomers section
  setTimeout(() => {
    document.querySelectorAll('.groomer-card').forEach((card, i) => {
      card.style.animation = `none`;
      card.offsetHeight; // reflow
      card.style.animation = ``;
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      setTimeout(() => {
        card.style.transition = 'all 0.5s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, i * 100);
    });
  }, 600);
}

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString('fr-FR');
  }, 16);
}

// Trigger counters when hero is visible
const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.service-card, .groomer-card, .step, .faq-item, .hiw-img');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(40px)';
  el.style.transition = `opacity 0.6s ease ${(i % 4) * 0.1}s, transform 0.6s ease ${(i % 4) * 0.1}s`;
  revealObserver.observe(el);
});

// ===== GROOMER FILTER =====
function filterGroomers(tag, btn) {
  // Update active button
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  
  const cards = document.querySelectorAll('.groomer-card');
  cards.forEach(card => {
    if (tag === 'all') {
      card.classList.remove('hidden');
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    } else {
      const tags = card.getAttribute('data-tags') || '';
      if (tags.includes(tag)) {
        card.classList.remove('hidden');
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 50);
      } else {
        card.classList.add('hidden');
      }
    }
  });
}

// ===== FAVORITE TOGGLE =====
function toggleFav(btn) {
  btn.classList.toggle('active');
  btn.textContent = btn.classList.contains('active') ? '❤️' : '♡';
  
  // Mini animation
  btn.style.transform = 'scale(1.4)';
  setTimeout(() => { btn.style.transform = ''; }, 200);
}

// ===== TESTIMONIALS SLIDER =====
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
let autoSlide;

function goToSlide(index) {
  slides[currentSlide].classList.remove('active');
  slides[currentSlide].classList.add('exit');
  setTimeout(() => slides[currentSlide]?.classList.remove('exit'), 600);
  
  dots[currentSlide].classList.remove('active');
  currentSlide = (index + slides.length) % slides.length;
  
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function nextSlide() {
  goToSlide(currentSlide + 1);
  resetAutoSlide();
}

function prevSlide() {
  goToSlide(currentSlide - 1);
  resetAutoSlide();
}

function resetAutoSlide() {
  clearInterval(autoSlide);
  autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

// Set slider height dynamically
function setSliderHeight() {
  const slider = document.getElementById('testimonials-slider');
  let maxH = 0;
  slides.forEach(s => {
    s.style.position = 'relative';
    maxH = Math.max(maxH, s.offsetHeight);
    s.style.position = '';
  });
  slider.style.minHeight = maxH + 'px';
}
window.addEventListener('resize', setSliderHeight);
setTimeout(setSliderHeight, 100);

autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);

// ===== FAQ =====
function toggleFaq(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains('open');
  
  // Close all
  document.querySelectorAll('.faq-item.open').forEach(el => {
    el.classList.remove('open');
    el.querySelector('.faq-answer').style.maxHeight = '0';
  });
  
  if (!isOpen) {
    item.classList.add('open');
    const answer = item.querySelector('.faq-answer');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
}

// ===== MODAL =====
function openModal() {
  document.getElementById('booking-modal').classList.add('active');
  document.body.style.overflow = 'hidden';
  // Reset modal state
  document.getElementById('modal-form').classList.remove('hidden');
  document.getElementById('modal-success').classList.remove('visible');
  // Set default date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById('m-date').value = tomorrow.toISOString().split('T')[0];
}

function closeModal() {
  document.getElementById('booking-modal').classList.remove('active');
  document.body.style.overflow = '';
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('booking-modal')) {
    closeModal();
  }
}

function submitBooking(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-booking');
  btn.textContent = 'Confirmation…';
  btn.disabled = true;
  
  setTimeout(() => {
    document.getElementById('modal-form').classList.add('hidden');
    document.getElementById('modal-success').classList.add('visible');
    btn.textContent = 'Confirmer la réservation ✨';
    btn.disabled = false;
  }, 1500);
}

// ===== CONTACT FORM =====
function submitForm(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-contact');
  const success = document.getElementById('form-success');
  btn.textContent = 'Envoi…';
  btn.disabled = true;
  
  setTimeout(() => {
    success.classList.add('visible');
    btn.textContent = 'Envoyer le message';
    btn.disabled = false;
    e.target.reset();
    setTimeout(() => success.classList.remove('visible'), 5000);
  }, 1200);
}

// ===== CLOSE MODAL ON ESCAPE =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--primary)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ===== CURSOR TRAIL (DESKTOP ONLY) =====
if (window.innerWidth > 768) {
  let trails = [];
  const TRAIL_COUNT = 8;
  for (let i = 0; i < TRAIL_COUNT; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: fixed;
      width: ${8 - i}px;
      height: ${8 - i}px;
      border-radius: 50%;
      background: linear-gradient(135deg, #7c3aed, #f472b6);
      pointer-events: none;
      z-index: 9999;
      opacity: ${(TRAIL_COUNT - i) / TRAIL_COUNT * 0.4};
      transition: transform 0.1s ease;
      transform: translate(-50%, -50%);
    `;
    document.body.appendChild(dot);
    trails.push({ el: dot, x: 0, y: 0 });
  }
  
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  function animateTrail() {
    let x = mouseX, y = mouseY;
    trails.forEach((t, i) => {
      t.el.style.left = x + 'px';
      t.el.style.top = y + 'px';
      x = (x + t.x) / 2;
      y = (y + t.y) / 2;
      t.x = parseFloat(t.el.style.left) || 0;
      t.y = parseFloat(t.el.style.top) || 0;
    });
    requestAnimationFrame(animateTrail);
  }
  animateTrail();
}

// ===== PARALLAX HERO IMAGE =====
window.addEventListener('scroll', () => {
  const heroImg = document.getElementById('hero-img');
  if (heroImg) {
    const scrolled = window.scrollY;
    heroImg.style.transform = `translateY(${scrolled * 0.1}px)`;
  }
});
