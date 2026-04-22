/* ============================================================
   BRGR NOIR — script.js
   Handles: Custom cursor, navbar scroll, mobile menu,
            scroll reveal, marquee pause on hover,
            quick-add feedback, smooth anchor scrolling
   ============================================================ */

(function() {
  'use strict';
  
  /* ── 1. CUSTOM CURSOR ── */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  
  let mouseX = 0,
    mouseY = 0;
  let followerX = 0,
    followerY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });
  
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();
  
  /* Hide cursor when it leaves the window */
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    follower.style.opacity = '0.6';
  });
  
  
  /* ── 2. NAVBAR SCROLL BEHAVIOUR ── */
  const navbar = document.getElementById('navbar');
  
  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
  
  
  /* ── 3. MOBILE MENU TOGGLE ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeLinks = document.querySelectorAll('.close-menu');
  
  function openMenu() {
    hamburger.classList.add('active');
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  
  function closeMenu() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }
  
  hamburger.addEventListener('click', () => {
    if (mobileMenu.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });
  
  closeLinks.forEach(link => link.addEventListener('click', closeMenu));
  
  
  /* ── 4. SCROLL REVEAL ── */
  const revealElements = document.querySelectorAll(
    '.burger-card, .side-card, .bev-card, .section-header, .story-text-col, .story-img-col, .feature-banner-content'
  );
  
  // Add reveal class
  revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger cards within the same grid
    const delay = (i % 6) * 80; // 0–400ms stagger within batches of 6
    el.style.transitionDelay = delay + 'ms';
  });
  
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  
  revealElements.forEach(el => revealObserver.observe(el));
  
  
  /* ── 5. SMOOTH SCROLL FOR ANCHOR LINKS ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = navbar.offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
  
  
  /* ── 6. QUICK-ADD BUTTON FEEDBACK ── */
  document.querySelectorAll('.quick-add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const original = btn.textContent;
      btn.textContent = '✓ Added!';
      btn.style.background = '#27ae60';
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
      }, 1600);
    });
  });
  
  
  /* ── 7. MARQUEE PAUSE ON HOVER ── */
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    marqueeTrack.addEventListener('mouseenter', () => {
      marqueeTrack.style.animationPlayState = 'paused';
    });
    marqueeTrack.addEventListener('mouseleave', () => {
      marqueeTrack.style.animationPlayState = 'running';
    });
  }
  
  
  /* ── 8. HERO PARALLAX (subtle) ── */
  const heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroImg.style.transform = `scale(1) translateY(${scrolled * 0.25}px)`;
      }
    }, { passive: true });
  }
  
  
  /* ── 9. NAV ACTIVE LINK HIGHLIGHT ── */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  
  function highlightNav() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - navbar.offsetHeight - 80;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    
    navAnchors.forEach(a => {
      a.style.color = '';
      if (a.getAttribute('href') === '#' + current) {
        a.style.color = 'var(--mustard)';
      }
    });
  }
  
  window.addEventListener('scroll', highlightNav, { passive: true });
  
  
  /* ── 10. LAZY-LOAD IMAGES FALLBACK ── */
  if ('loading' in HTMLImageElement.prototype === false) {
    const lazyImgs = document.querySelectorAll('img[loading="lazy"]');
    const lazyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          lazyObserver.unobserve(img);
        }
      });
    });
    lazyImgs.forEach(img => lazyObserver.observe(img));
  }
  
})();