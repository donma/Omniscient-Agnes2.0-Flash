// ============================================================
// T009 Night Spa - Main JavaScript
// ============================================================

document.addEventListener('DOMContentLoaded', function() {

  // --- Header Scroll Effect ---
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // --- Mobile Drawer Toggle ---
  const hamburger = document.querySelector('.hamburger');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.drawer-overlay');

  function openDrawer() {
    if (drawer) drawer.classList.add('open');
    if (overlay) overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
    if (hamburger) hamburger.classList.add('active');
  }

  function closeDrawer() {
    if (drawer) drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('visible');
    document.body.style.overflow = '';
    if (hamburger) hamburger.classList.remove('active');
  }

  if (hamburger) {
    hamburger.addEventListener('click', function() {
      if (drawer) {
        if (drawer.classList.contains('open')) {
          closeDrawer();
        } else {
          openDrawer();
        }
      }
    });
  }

  if (overlay) {
    overlay.addEventListener('click', closeDrawer);
  }

  // Close drawer on nav link click
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
  mobileNavLinks.forEach(function(link) {
    link.addEventListener('click', closeDrawer);
  });

  // --- FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function(item) {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (question && answer) {
      question.addEventListener('click', function() {
        const isActive = item.classList.contains('active');
        // Close all
        faqItems.forEach(function(faq) {
          faq.classList.remove('active');
          const faqAnswer = faq.querySelector('.faq-answer');
          if (faqAnswer) faqAnswer.style.maxHeight = null;
        });
        // Open clicked if wasn't active
        if (!isActive) {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });

  // --- Back to Top Button ---
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });

  // --- Active Nav Highlight ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-main > li > a');

  function highlightNav() {
    const scrollPos = window.scrollY + 150;
    sections.forEach(function(section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function(link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav);

  // --- Image Lazy Loading Animation ---
  const images = document.querySelectorAll('img[data-src]');
  if ('IntersectionObserver' in window) {
    const imgObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add('loaded');
          imgObserver.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    images.forEach(function(img) {
      imgObserver.observe(img);
    });
  }

  // --- Counter Animation ---
  function animateCounter(el, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    function step() {
      start += increment;
      if (start >= target) {
        el.textContent = target;
        return;
      }
      el.textContent = Math.floor(start);
      requestAnimationFrame(step);
    }
    step();
  }

  const counters = document.querySelectorAll('.stat-item .number');
  if ('IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count || el.textContent.replace(/[^0-9]/g, ''), 10);
          if (target && !el.dataset.animated) {
            el.dataset.animated = 'true';
            animateCounter(el, target, 2000);
          }
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function(counter) {
      counterObserver.observe(counter);
    });
  }

  // --- Gallery Lightbox (Simple) ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (galleryItems.length) {
    galleryItems.forEach(function(item) {
      item.addEventListener('click', function() {
        const img = item.querySelector('img');
        if (img) {
          const src = img.src;
          // Create lightbox overlay
          let lightbox = document.querySelector('.lightbox-overlay');
          if (!lightbox) {
            lightbox = document.createElement('div');
            lightbox.className = 'lightbox-overlay';
            lightbox.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.9);z-index:2000;display:flex;align-items:center;justify-content:center;cursor:pointer;animation:fadeIn 0.3s ease;';
            lightbox.innerHTML = '<img src="' + src + '" style="max-width:90%;max-height:90%;border-radius:8px;box-shadow:0 0 40px rgba(0,0,0,0.5);">';
            document.body.appendChild(lightbox);
            lightbox.addEventListener('click', function() {
              document.body.removeChild(lightbox);
            });
          }
        }
      });
    });
  }

  // --- Form Validation ---
  const forms = document.querySelectorAll('form[data-validate]');
  forms.forEach(function(form) {
    form.addEventListener('submit', function(e) {
      let isValid = true;
      const requiredFields = form.querySelectorAll('[required]');
      requiredFields.forEach(function(field) {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = '#c9a84c';
        } else {
          field.style.borderColor = '';
        }
      });
      if (!isValid) {
        e.preventDefault();
      }
    });
  });

  // --- Keyboard Accessibility ---
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeDrawer();
      const lightbox = document.querySelector('.lightbox-overlay');
      if (lightbox) document.body.removeChild(lightbox);
    }
  });

});
