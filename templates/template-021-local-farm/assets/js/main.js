document.addEventListener('DOMContentLoaded', function() {
  // Mobile drawer
  const hamburger = document.querySelector('.hamburger');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.drawer-overlay');

  hamburger?.addEventListener('click', function() {
    drawer.classList.toggle('open');
    overlay?.classList.toggle('open');
  });

  overlay?.addEventListener('click', function() {
    drawer.classList.remove('open');
    this.classList.remove('open');
  });

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(function(q) {
    q.addEventListener('click', function() {
      const item = this.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function(i) { i.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  // Back to top
  const backTop = document.querySelector('.back-top');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 400) {
      backTop?.classList.add('show');
    } else {
      backTop?.classList.remove('show');
    }
  });

  backTop?.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Form submit fake
  document.querySelectorAll('form').forEach(function(form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const btn = this.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = '已送出 ✓';
      btn.style.background = '#28a745';
      setTimeout(function() {
        btn.textContent = originalText;
        btn.style.background = '';
        form.reset();
      }, 2000);
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
