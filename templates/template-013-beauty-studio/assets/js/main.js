// ========================================
// T013 Beauty Studio - Main JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function () {

  // === Mobile Drawer Toggle ===
  const hamburger = document.querySelector('.hamburger');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.drawer-overlay');
  const closeBtn = document.querySelector('.drawer-close');

  if (hamburger && drawer) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      drawer.classList.toggle('open');
      if (overlay) overlay.classList.toggle('show');
      document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
    });
  }

  if (closeBtn && drawer) {
    closeBtn.addEventListener('click', function () {
      drawer.classList.remove('open');
      hamburger.classList.remove('active');
      if (overlay) overlay.classList.remove('show');
      document.body.style.overflow = '';
    });
  }

  if (overlay) {
    overlay.addEventListener('click', function () {
      drawer.classList.remove('open');
      hamburger.classList.remove('active');
      overlay.classList.remove('show');
      document.body.style.overflow = '';
    });
  }

  // === FAQ Accordion ===
  const accHeaders = document.querySelectorAll('.accordion-header');
  accHeaders.forEach(function (header) {
    header.addEventListener('click', function () {
      const item = this.parentElement;
      const body = item.querySelector('.accordion-body');
      const isActive = item.classList.contains('active');

      // Close all
      document.querySelectorAll('.accordion-item').forEach(function (ai) {
        ai.classList.remove('active');
        ai.querySelector('.accordion-body').style.maxHeight = null;
      });

      // Open clicked (if wasn't active)
      if (!isActive) {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // === Form Fake Submit ===
  const forms = document.querySelectorAll('.booking-form, .contact-form');
  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 送出中...';
      btn.disabled = true;

      setTimeout(function () {
        btn.innerHTML = '<i class="fas fa-check"></i> 送出成功！';
        btn.style.background = 'linear-gradient(135deg, #6bba74, #4a9a55)';

        setTimeout(function () {
          btn.innerHTML = originalText;
          btn.style.background = '';
          btn.disabled = false;
          alert('感謝您的提交！我們會盡快與您聯繫。');
        }, 1500);
      }, 1500);
    });
  });

  // === Back to Top Button ===
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // === Smooth Scroll for Anchor Links ===
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header') ? document.querySelector('.header').offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });

        // Close mobile drawer if open
        if (drawer && drawer.classList.contains('open')) {
          drawer.classList.remove('open');
          hamburger.classList.remove('active');
          if (overlay) overlay.classList.remove('show');
          document.body.style.overflow = '';
        }
      }
    });
  });

  // === Header Scroll Effect ===
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // === Time Slot Selection ===
  const timeSlots = document.querySelectorAll('.time-slot');
  timeSlots.forEach(function (slot) {
    slot.addEventListener('click', function () {
      if (this.classList.contains('unavailable')) return;
      timeSlots.forEach(function (s) { s.classList.remove('selected'); });
      this.classList.add('selected');
    });
  });

  // === Active Nav Link Highlight ===
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a, .mobile-drawer .nav-links a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // === Scroll Reveal Animation ===
  const revealElements = document.querySelectorAll('.service-card, .portfolio-item, .blog-card, .review-card, .value-card, .team-card');
  revealElements.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  function checkReveal() {
    revealElements.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  }

  window.addEventListener('scroll', checkReveal);
  checkReveal();

});
