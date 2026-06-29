/* ==================================================
   ShieldTech - Main JavaScript
   ================================================== */

document.addEventListener('DOMContentLoaded', function () {

  // ---- Mobile Drawer Toggle ----
  const hamburger = document.querySelector('.hamburger');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.mobile-drawer-overlay');

  if (hamburger && mobileDrawer) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      mobileDrawer.classList.toggle('open');
      if (overlay) overlay.classList.toggle('visible');
      document.body.style.overflow = mobileDrawer.classList.contains('open') ? 'hidden' : '';
    });

    if (overlay) {
      overlay.addEventListener('click', closeDrawer);
    }
  }

  function closeDrawer() {
    if (hamburger) hamburger.classList.remove('active');
    if (mobileDrawer) mobileDrawer.classList.remove('open');
    if (overlay) overlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  // Close drawer on nav link click
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });
  }

  // ---- Back to Top Button ----
  var backToTopBtn = document.querySelector('.back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Animated Stat Counters ----
  function animateCounters() {
    var counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(function (counter) {
      if (counter.dataset.animated) return;

      var target = parseInt(counter.dataset.target, 10);
      var duration = 2000;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          counter.textContent = target.toLocaleString();
          counter.dataset.animated = 'true';
        }
      }

      requestAnimationFrame(step);
    });
  }

  // Intersection Observer for counters
  var statBar = document.querySelector('.stat-bar');
  if (statBar) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(statBar);
  }

  // ---- FAQ Accordion ----
  document.querySelectorAll('.faq-question').forEach(function (question) {
    question.addEventListener('click', function () {
      var item = this.parentElement;
      var answer = item.querySelector('.faq-answer');
      var inner = item.querySelector('.faq-answer-inner');

      item.classList.toggle('active');

      if (item.classList.contains('active')) {
        answer.style.maxHeight = inner.scrollHeight + 20 + 'px';
      } else {
        answer.style.maxHeight = '0';
      }
    });
  });

  // ---- Smooth Scroll for Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        var headerOffset = 80;
        var elementPosition = targetEl.getBoundingClientRect().top;
        var offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ---- Active Nav Link Highlight ----
  var currentPath = window.location.pathname.split('/').pop();
  if (currentPath) {
    document.querySelectorAll('.nav-desktop a, .mobile-drawer nav a').forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === currentPath || (href === 'index.html' && currentPath === '')) {
        link.classList.add('active');
      }
    });
  }

  // ---- Progress Bar Animation ----
  var progressBars = document.querySelectorAll('.progress-fill, .data-bar-fill');
  var progressObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var width = el.style.width || el.getAttribute('data-width');
        if (width) {
          el.style.width = '0';
          setTimeout(function () {
            el.style.width = width;
          }, 100);
        }
        progressObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  progressBars.forEach(function (bar) {
    progressObserver.observe(bar);
  });

  // ---- Form Validation Feedback ----
  document.querySelectorAll('form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      var isValid = true;
      form.querySelectorAll('[required]').forEach(function (field) {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = '#ff6b6b';
        } else {
          field.style.borderColor = '';
        }
      });

      if (!isValid) {
        e.preventDefault();
      }
    });
  });

});
