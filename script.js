// Smooth scrolling for anchor links
const navLinks = document.querySelectorAll('a[href^="#"]');
navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Sticky navbar effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinksContainer = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navLinksContainer.classList.toggle('open');
});

// Scroll reveal animations
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealElements.forEach((el) => revealObserver.observe(el));

// Counter animation
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.target || '0');
      let current = 0;
      const increment = Math.ceil(target / 80);
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        counter.textContent = current.toString();
      }, 20);
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

// Testimonial slider
const sliderTrack = document.getElementById('sliderTrack');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');
let sliderIndex = 0;

const updateSlider = () => {
  const cardWidth = sliderTrack.querySelector('.testimonial-card')?.offsetWidth || 280;
  const gap = 20;
  sliderTrack.style.transform = `translateX(-${sliderIndex * (cardWidth + gap)}px)`;
};

const maxIndex = () => {
  const cards = sliderTrack.querySelectorAll('.testimonial-card').length;
  const visible = Math.floor(sliderTrack.parentElement.offsetWidth / (sliderTrack.querySelector('.testimonial-card')?.offsetWidth || 280));
  return Math.max(0, cards - visible);
};

nextBtn.addEventListener('click', () => {
  sliderIndex = Math.min(sliderIndex + 1, maxIndex());
  updateSlider();
});

prevBtn.addEventListener('click', () => {
  sliderIndex = Math.max(sliderIndex - 1, 0);
  updateSlider();
});

window.addEventListener('resize', updateSlider);

setInterval(() => {
  sliderIndex = sliderIndex >= maxIndex() ? 0 : sliderIndex + 1;
  updateSlider();
}, 4500);

// Loader
window.addEventListener('load', () => {
  const loader = document.querySelector('.loader');
  if (loader) loader.classList.add('hide');
});
