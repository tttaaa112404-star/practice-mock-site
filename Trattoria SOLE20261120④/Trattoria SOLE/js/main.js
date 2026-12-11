/**
 * Trattoria SOLE - Main JavaScript
 * Handles navigation, mobile menu toggle, smooth scroll animations
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const headerNav = document.querySelector('.header-nav');

  if (mobileToggle && headerNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = headerNav.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
      
      const lines = mobileToggle.querySelectorAll('.hamburger-line');
      if (lines.length === 3) {
        if (isOpen) {
          lines[0].style.transform = 'translateY(8px) rotate(45deg)';
          lines[1].style.opacity = '0';
          lines[2].style.transform = 'translateY(-8px) rotate(-45deg)';
        } else {
          lines[0].style.transform = 'none';
          lines[1].style.opacity = '1';
          lines[2].style.transform = 'none';
        }
      }
    });

    // Close mobile nav on click outside
    document.addEventListener('click', (e) => {
      if (!mobileToggle.contains(e.target) && !headerNav.contains(e.target) && headerNav.classList.contains('is-open')) {
        headerNav.classList.remove('is-open');
        const lines = mobileToggle.querySelectorAll('.hamburger-line');
        if (lines.length === 3) {
          lines[0].style.transform = 'none';
          lines[1].style.opacity = '1';
          lines[2].style.transform = 'none';
        }
      }
    });
  }

  // Header Scroll Effect & Floating Button adjustment
  const header = document.querySelector('.header-wrapper');
  const floatingBar = document.querySelector('.floating-reserve-bar');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    if (header) {
      if (scrollPos > 60) {
        header.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.4)';
      } else {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.25)';
      }
    }
  });

  // Highlight Current Navigation Item based on current path
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-item');
  navLinks.forEach(item => {
    const link = item.querySelector('a');
    if (link) {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    }
  });

  // Intersection Observer for Smooth Reveal Animations
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  };

  const revealElements = document.querySelectorAll('.seasonal-card, .course-preview-card, .review-card, .featured-dish-spotlight, .pairing-card, .course-full-card');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)';
      observer.observe(el);
    });
  }
});
