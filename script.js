/**
 * Hyperfact Landing Page — Interactive Scripts
 */

(function () {
  'use strict';

  /* ----------------------------------------
     DOM References
     ---------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const backToTop = document.getElementById('backToTop');
  const contactForm = document.getElementById('contactForm');
  const faqItems = document.querySelectorAll('.faq-item');
  const revealElements = document.querySelectorAll('.reveal');

  /* ----------------------------------------
     Navbar Scroll Behavior
     ---------------------------------------- */
  function handleNavbarScroll() {
    if (window.scrollY > 1) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ----------------------------------------
     Mobile Navigation Toggle
     ---------------------------------------- */
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('.navbar__link').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });

    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }

  /* ----------------------------------------
     Smooth Scroll for Anchor Links
     ---------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    });
  });

  /* ----------------------------------------
     Back to Top
     ---------------------------------------- */
  const heroSection = document.getElementById('hero');

  function updateBackToTopVisibility() {
    if (!backToTop || !heroSection) return;

    if (window.scrollY >= heroSection.offsetHeight) {
      backToTop.classList.add('is-visible');
    } else {
      backToTop.classList.remove('is-visible');
    }
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
    window.addEventListener('resize', updateBackToTopVisibility);
    updateBackToTopVisibility();
  }

  /* ----------------------------------------
     FAQ Accordion
     ---------------------------------------- */
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-item__trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach((other) => {
        other.classList.remove('active');
        other.querySelector('.faq-item__trigger')?.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ----------------------------------------
     Scroll Reveal (Intersection Observer)
     ---------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ----------------------------------------
     Tech Stack Pill Slide-In Animation
     ---------------------------------------- */
  const techStack = document.querySelector('.tech-stack');

  if (techStack) {
    const techStackObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            techStack.classList.add('tech-stack--visible');
            techStackObserver.unobserve(techStack);
          }
        });
      },
      { threshold: 0.25 }
    );

    techStackObserver.observe(techStack);
  }

  /* ----------------------------------------
     Simplicity Feature Cards Slide-In
     ---------------------------------------- */
  const simplicitySection = document.querySelector('.simplicity');

  if (simplicitySection) {
    const simplicityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            simplicitySection.classList.add('simplicity--visible');
            simplicityObserver.unobserve(simplicitySection);
          }
        });
      },
      { threshold: 0.2 }
    );

    simplicityObserver.observe(simplicitySection);
  }

  /* ----------------------------------------
     Portfolio Scroll Animation
     ---------------------------------------- */
  const portfolioSection = document.querySelector('.portfolio');

  if (portfolioSection) {
    const portfolioObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            portfolioSection.classList.add('portfolio--visible');
            portfolioObserver.unobserve(portfolioSection);
          }
        });
      },
      { threshold: 0.2 }
    );

    portfolioObserver.observe(portfolioSection);
  }

  /* ----------------------------------------
     Testimonials Scroll Animation
     ---------------------------------------- */
  const testimonialsSection = document.querySelector('.testimonials');

  if (testimonialsSection) {
    const testimonialsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            testimonialsSection.classList.add('testimonials--visible');
            testimonialsObserver.unobserve(testimonialsSection);
          }
        });
      },
      { threshold: 0.2 }
    );

    testimonialsObserver.observe(testimonialsSection);
  }

  /* ----------------------------------------
     Team Scroll Animation
     ---------------------------------------- */
  const teamSection = document.querySelector('.team');

  if (teamSection) {
    const teamObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            teamSection.classList.add('team--visible');
            teamObserver.unobserve(teamSection);
          }
        });
      },
      { threshold: 0.2 }
    );

    teamObserver.observe(teamSection);
  }

  /* ----------------------------------------
     Process Scroll Animation
     ---------------------------------------- */
  const processSection = document.querySelector('.process');

  if (processSection) {
    const processObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            processSection.classList.add('process--visible');
            processObserver.unobserve(processSection);
          }
        });
      },
      { threshold: 0.2 }
    );

    processObserver.observe(processSection);
  }

  /* ----------------------------------------
     FAQ Scroll Animation
     ---------------------------------------- */
  const faqSection = document.querySelector('.faq');

  if (faqSection) {
    const faqObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            faqSection.classList.add('faq--visible');
            faqObserver.unobserve(faqSection);
          }
        });
      },
      { threshold: 0.2 }
    );

    faqObserver.observe(faqSection);
  }

  /* ----------------------------------------
     Contact Scroll Animation
     ---------------------------------------- */
  const contactSection = document.querySelector('.contact');

  if (contactSection) {
    const contactObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            contactSection.classList.add('contact--visible');
            contactObserver.unobserve(contactSection);
          }
        });
      },
      { threshold: 0.2 }
    );

    contactObserver.observe(contactSection);
  }

  /* ----------------------------------------
     Hero Stat Count-Up Animation
     ---------------------------------------- */
  const statCounts = document.querySelectorAll('.stat__count');

  function animateCount(element, target, duration = 1800) {
    const startTime = performance.now();

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.round(easeOutCubic(progress) * target);
      element.textContent = value;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        element.textContent = target;
      }
    }

    requestAnimationFrame(tick);
  }

  if (statCounts.length) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          statCounts.forEach((countEl) => {
            if (countEl.dataset.animated === 'true') return;

            const target = Number(countEl.dataset.value);
            if (!Number.isFinite(target)) return;

            countEl.dataset.animated = 'true';
            animateCount(countEl, target);
          });

          statsObserver.disconnect();
        });
      },
      { threshold: 0.3 }
    );

    const heroStats = document.querySelector('.hero__stats');
    if (heroStats) {
      statsObserver.observe(heroStats);
    }
  }

  /* ----------------------------------------
     Contact Form Handler
     ---------------------------------------- */
  const contactSubmitBtn = document.getElementById('contactSubmit');
  const CONTACT_EMAIL = 'hello@crystalcatdev.com';

  function isContactFormValid() {
    if (!contactForm) return false;

    return Array.from(contactForm.querySelectorAll('[required]')).every((field) => {
      if (field.tagName === 'SELECT') {
        return field.value.trim() !== '';
      }

      return field.validity.valid && field.value.trim() !== '';
    });
  }

  function updateContactSubmitState() {
    if (!contactSubmitBtn) return;
    contactSubmitBtn.disabled = !isContactFormValid();
  }

  if (contactForm) {
    contactForm.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', updateContactSubmitState);
      field.addEventListener('change', updateContactSubmitState);
    });

    updateContactSubmitState();

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!isContactFormValid()) {
        updateContactSubmitState();
        return;
      }

      const originalHTML = contactSubmitBtn.innerHTML;

      contactSubmitBtn.disabled = true;
      contactSubmitBtn.innerHTML = 'Sending...';

      try {
        const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
          },
          body: new FormData(contactForm),
        });

        if (!response.ok) {
          throw new Error('Form submission failed');
        }

        contactSubmitBtn.innerHTML = 'Message Sent!';
        contactForm.reset();
        updateContactSubmitState();

        setTimeout(() => {
          contactSubmitBtn.innerHTML = originalHTML;
          updateContactSubmitState();
        }, 3000);
      } catch (error) {
        contactSubmitBtn.innerHTML = originalHTML;
        updateContactSubmitState();
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('CrystalCatDev project inquiry')}&body=${encodeURIComponent('Please include your name, company, situation, and project details.')}`;
      }
    });
  }

  /* ----------------------------------------
     Subtle Parallax on Hero Image
     ---------------------------------------- */
  const heroVisual = document.querySelector('.hero__visual');
  if (heroVisual && window.matchMedia('(min-width: 1024px)').matches) {
    window.addEventListener(
      'scroll',
      () => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
          heroVisual.style.transform = `translateY(${scrolled * 0.04}px)`;
        }
      },
      { passive: true }
    );
  }
})();
