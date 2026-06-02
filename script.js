// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== MOBILE MENU =====
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}

// ===== FAQ ACCORDION =====
function toggleFaq(btn) {
  const item = btn.parentElement;
  const answer = item.querySelector('.faq-answer');
  const isActive = item.classList.contains('active');
  
  // Close all
  document.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('active');
    el.querySelector('.faq-answer').style.maxHeight = null;
  });
  
  // Open clicked if it wasn't active
  if (!isActive) {
    item.classList.add('active');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
}

// ===== PACKAGE ITINERARY TOGGLE =====
function toggleItinerary(btn) {
  const itinerary = btn.nextElementSibling;
  const isOpen = itinerary.classList.contains('open');
  
  // Close all itineraries first
  document.querySelectorAll('.package-itinerary').forEach(el => el.classList.remove('open'));
  document.querySelectorAll('.package-toggle-itin').forEach(el => el.textContent = '▶ ' + el.textContent.replace(/^[▶▼]\s*/, ''));
  
  if (!isOpen) {
    itinerary.classList.add('open');
    btn.textContent = btn.textContent.replace('▶', '▼');
  }
}

// ===== DESTINATION CATEGORY FILTER =====
document.querySelectorAll('.dest-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    // Update active tab
    document.querySelectorAll('.dest-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    const category = tab.dataset.cat;
    const cards = document.querySelectorAll('.dest-card');
    
    cards.forEach((card, i) => {
      const cardCat = card.dataset.category;
      if (category === 'all' || cardCat === category) {
        card.classList.remove('dest-hidden');
        card.style.animationDelay = (i * 0.05) + 's';
        card.style.animation = 'none';
        card.offsetHeight; // trigger reflow
        card.style.animation = 'scaleIn 0.4s ease both';
      } else {
        card.classList.add('dest-hidden');
      }
    });
  });
});

// ===== SCROLL REVEAL WITH STAGGER =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

// Apply stagger classes to grid children
function applyStagger() {
  const grids = document.querySelectorAll('.services-grid, .routes-grid, .why-grid, .testimonials-grid');
  grids.forEach(grid => {
    grid.querySelectorAll('.reveal').forEach((el, i) => {
      el.classList.add('stagger-' + Math.min(i + 1, 8));
    });
  });
}
applyStagger();

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== COUNTER ANIMATION =====
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'));
      const duration = 2000;
      const start = performance.now();
      
      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString() + '+';
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.trust-number').forEach(el => counterObserver.observe(el));

// ===== SMOOTH SCROLL FOR ANCHORS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    }
  });
});

// ===== PARALLAX HERO (subtle) =====
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-bg img');
  if (hero) {
    hero.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }
});
