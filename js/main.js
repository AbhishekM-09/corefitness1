// =========================================
//   MODERN GYM WEBSITE - JAVASCRIPT
//   Advanced Animations & Interactivity
// =========================================

// ========== HAMBURGER MENU ==========
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
  });

  // Close menu when link is clicked
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });
}

// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  lastScrollTop = scrollTop;
});

// ========== STAT COUNTER ANIMATION ==========
function animateCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        stat.textContent = target + '+';
        clearInterval(timer);
      } else {
        stat.textContent = Math.floor(current) + '+';
      }
    }, 16);
  });
}

// Trigger counter when stats section is visible
const statsSection = document.querySelector('.stats');
let statsAnimated = false;

if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        animateCounter();
        statsAnimated = true;
      }
    });
  }, { threshold: 0.5 });

  statsObserver.observe(statsSection);
}

// ========== TESTIMONIAL CAROUSEL ==========
let currentTestimonial = 0;

function showTestimonial(index) {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  
  if (index >= slides.length) currentTestimonial = 0;
  if (index < 0) currentTestimonial = slides.length - 1;
  
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));
  
  if (slides[currentTestimonial]) {
    slides[currentTestimonial].classList.add('active');
  }
  if (dots[currentTestimonial]) {
    dots[currentTestimonial].classList.add('active');
  }
}

function nextTestimonial() {
  currentTestimonial++;
  showTestimonial(currentTestimonial);
}

function previousTestimonial() {
  currentTestimonial--;
  showTestimonial(currentTestimonial);
}

function goToTestimonial(index) {
  currentTestimonial = index;
  showTestimonial(currentTestimonial);
}

// Auto-rotate testimonials every 5 seconds
const testimonialInterval = setInterval(() => {
  nextTestimonial();
}, 5000);

// ========== SCROLL ANIMATIONS ==========
function handleScrollAnimations() {
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  
  animateElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;
    
    if (elementTop < window.innerHeight && elementBottom > 0) {
      element.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', handleScrollAnimations);
window.addEventListener('load', handleScrollAnimations);

// ========== SMOOTH SCROLL FOR INTERNAL LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
    if (href === '#') return;
    
    const target = document.querySelector(href);
    if (!target) return;
    
    e.preventDefault();
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
});

// ========== FORM SUBMISSION ==========
const contactForm = document.querySelector('.contact-form form');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = this.querySelector('input[placeholder="Your Name"]')?.value;
    const phone = this.querySelector('input[placeholder="Phone Number"]')?.value;
    const message = this.querySelector('textarea[placeholder="Your Message"]')?.value;
    
    if (!name || !phone || !message) {
      showNotification('Please fill in all required fields', 'error');
      return;
    }
    
    showNotification('✓ Message sent successfully!', 'success');
    this.reset();
  });
}

// ========== NOTIFICATION SYSTEM ==========
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  const isSuccess = type === 'success';
  
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, ${isSuccess ? '#00FF9C' : '#FF6A00'}, ${isSuccess ? '#00D1FF' : '#FFB800'});
    color: #0A0E27;
    padding: 1rem 2rem;
    border-radius: 50px;
    font-weight: 600;
    z-index: 3000;
    box-shadow: 0 0 30px rgba(${isSuccess ? '0, 255, 156' : '255, 106, 0'}, 0.5);
    animation: slideInUp 0.5s ease-out;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// ========== BUTTON RIPPLE EFFECT ==========
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
  button.addEventListener('click', function(e) {
    if (!this.querySelector('.ripple')) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.className = 'ripple';
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        top: ${y}px;
        left: ${x}px;
        pointer-events: none;
        animation: ripple 0.6s ease-out;
      `;
      
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    }
  });
});

// ========== PARALLAX SCROLL EFFECT ==========
function updateParallax() {
  const scrollTop = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  
  if (heroContent) {
    heroContent.style.transform = `translateY(${scrollTop * 0.5}px)`;
  }
}

window.addEventListener('scroll', updateParallax);

// ========== 3D TILT EFFECT ON CARDS ==========
const cards = document.querySelectorAll('.program-card, .pricing-card');

function setCardTransform(card, e) {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  
  const rotateX = (y - centerY) / 10;
  const rotateY = (centerX - x) / 10;
  
  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

cards.forEach(card => {
  card.addEventListener('mousemove', (e) => setCardTransform(card, e));
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  });
});

// ========== SCROLL TO TOP BUTTON ==========
function createScrollToTopButton() {
  const button = document.createElement('button');
  button.innerHTML = '↑';
  button.setAttribute('aria-label', 'Scroll to top');
  button.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #00FF9C, #00D1FF);
    color: #0A0E27;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    display: none;
    z-index: 999;
    transition: all 0.3s cubic-bezier(0.23, 1, 0.320, 1);
    box-shadow: 0 0 30px rgba(0, 255, 156, 0.5);
    font-weight: 700;
  `;
  
  document.body.appendChild(button);
  
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      button.style.display = 'block';
    } else {
      button.style.display = 'none';
    }
  });
  
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  
  button.addEventListener('mouseenter', () => {
    button.style.transform = 'scale(1.1)';
    button.style.boxShadow = '0 5px 40px rgba(0, 255, 156, 0.8)';
  });
  
  button.addEventListener('mouseleave', () => {
    button.style.transform = 'scale(1)';
    button.style.boxShadow = '0 0 30px rgba(0, 255, 156, 0.5)';
  });
}

createScrollToTopButton();

// ========== LAZY LOADING IMAGES ==========
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      }
    });
  });
  
  document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ========== ACTIVE NAVIGATION LINK HIGHLIGHTING ==========
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (current && link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink);

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  // Initialize scroll animations
  handleScrollAnimations();
  
  // Initialize first testimonial
  showTestimonial(0);
  
  console.log('🚀 CORE MULTI FITNESS - Website Loaded Successfully!');
});

// Prevent console errors in production
window.addEventListener('error', (e) => {
  console.log('Error:', e.message);
});
