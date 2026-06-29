// Prestige Motors - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
  const header = document.querySelector('.fixed-header');
  if (header) {
    window.addEventListener('scroll', function() {
      header.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  const hamburger = document.querySelector('.hamburger');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.mobile-drawer-overlay');

  function toggleDrawer() {
    if (hamburger) hamburger.classList.toggle('active');
    if (mobileDrawer) mobileDrawer.classList.toggle('active');
    if (overlay) overlay.classList.toggle('active');
    document.body.style.overflow = mobileDrawer && mobileDrawer.classList.contains('active') ? 'hidden' : '';
  }

  if (hamburger) hamburger.addEventListener('click', toggleDrawer);
  if (overlay) overlay.addEventListener('click', toggleDrawer);

  document.querySelectorAll('.mobile-drawer .nav-link').forEach(function(link) {
    link.addEventListener('click', function() {
      if (mobileDrawer && mobileDrawer.classList.contains('active')) toggleDrawer();
    });
  });

  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function() {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    });
    backToTop.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.querySelectorAll('.faq-item').forEach(function(item) {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const inner = item.querySelector('.faq-answer-inner');
    if (question && answer && inner) {
      question.addEventListener('click', function() {
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(function(faq) {
          faq.classList.remove('active');
          faq.querySelector('.faq-answer').style.maxHeight = '0';
        });
        if (!isActive) {
          item.classList.add('active');
          answer.style.maxHeight = inner.scrollHeight + 40 + 'px';
        }
      });
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  const animateElements = document.querySelectorAll('.car-model-card, .service-card, .blog-card, .portfolio-item, .review-card');
  animateElements.forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  function checkScroll() {
    animateElements.forEach(function(el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  }

  window.addEventListener('scroll', checkScroll);
  checkScroll();

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu .nav-link').forEach(function(link) {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');
  });

  document.querySelectorAll('.testdrive-form, .contact-form').forEach(function(form) {
    form.addEventListener('submit', function(e) {
      const required = form.querySelectorAll('[required]');
      let valid = true;
      required.forEach(function(field) {
        if (!field.value.trim()) { valid = false; field.style.borderColor = '#c0c0c0'; }
        else { field.style.borderColor = ''; }
      });
      if (!valid) e.preventDefault();
    });
  });
});
