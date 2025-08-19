// Main JavaScript for CC Motors website
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu functionality
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const overlay = document.getElementById('overlay');
  const body = document.body;

  // Function to toggle menu
  const toggleMenu = () => {
    nav.classList.toggle('open');
    hamburger.classList.toggle('active');
    overlay.classList.toggle('show');
    body.classList.toggle('no-scroll');

    const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!isExpanded));
  };

  // Click on hamburger icon
  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }

  // Close menu when clicking on any menu link
  const navLinks = document.querySelectorAll('#nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.classList.remove('active');
      overlay.classList.remove('show');
      body.classList.remove('no-scroll');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu when clicking on overlay
  if (overlay) {
    overlay.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.classList.remove('active');
      overlay.classList.remove('show');
      body.classList.remove('no-scroll');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  }

  // Scroll fade effect
  const fadeElements = document.querySelectorAll('.fade-on-scroll');
  
  const handleScroll = () => {
    fadeElements.forEach(el => {
      const scrollY = window.scrollY;
      const elementTop = el.offsetTop;
      const elementHeight = el.offsetHeight;

      if (scrollY < elementTop + elementHeight) {
        const progress = scrollY / (elementHeight * 1.2);
        el.style.opacity = 1 - progress;
        el.style.transform = `translateY(${progress * 40}px)`;
      } else {
        el.style.opacity = 0;
      }
    });
  };

  // Throttle scroll events for better performance
  let ticking = false;
  const throttledScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', throttledScroll, { passive: true });

  // Initialize GSAP animations if available
  if (typeof gsap !== 'undefined') {
    // GSAP animations can be added here
    gsap.from('.hero h1', {
      duration: 1,
      y: 50,
      opacity: 0,
      ease: 'power2.out'
    });
    
    gsap.from('.btn-primary', {
      duration: 1,
      y: 30,
      opacity: 0,
      delay: 0.3,
      ease: 'power2.out'
    });
  }

  // Lazy load images
  const lazyImages = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  });

  lazyImages.forEach(img => imageObserver.observe(img));

  // Preload critical resources
  const preloadLinks = [
    { rel: 'preload', href: 'styles.css', as: 'style' },
    { rel: 'preload', href: 'https://fonts.googleapis.com/css2?family=Barlow:wght@300;500;700&display=swap', as: 'style' }
  ];

  preloadLinks.forEach(link => {
    const linkElement = document.createElement('link');
    Object.assign(linkElement, link);
    document.head.appendChild(linkElement);
  });
});

// Service Worker registration for caching
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}
