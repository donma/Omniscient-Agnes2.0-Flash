document.addEventListener('DOMContentLoaded', function() {
  // Navbar scroll effect
  const navbar = document.querySelector('.navbar-custom');
  if (navbar) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Fade-in animation on scroll
  const fadeElements = document.querySelectorAll('.fade-in');
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(function(el) {
    observer.observe(el);
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId !== '#') {
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
          const offset = 80;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
      // Close offcanvas menu if open
      const offcanvasEl = document.getElementById('mobileMenu');
      if (offcanvasEl) {
        const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
        if (bsOffcanvas) {
          bsOffcanvas.hide();
        }
      }
    });
  });

  // Counter animation for stats
  function animateCounter(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(function() {
      start += increment;
      if (start >= target) {
        element.textContent = target + '+';
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(start) + '+';
      }
    }, 16);
  }

  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateCounter(entry.target, target, 2000);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(function(num) {
    statsObserver.observe(num);
  });

  // Form validation enhancement
  const forms = document.querySelectorAll('.booking-form, .contact-form');
  forms.forEach(function(form) {
    form.addEventListener('submit', function(e) {
      let isValid = true;
      const requiredFields = form.querySelectorAll('[required]');
      
      requiredFields.forEach(function(field) {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = '#ff4d4d';
        } else {
          field.style.borderColor = '';
        }
      });

      if (!isValid) {
        e.preventDefault();
        alert('請填寫所有必填欄位');
      }
    });
  });

  // Active nav link highlight
  const currentPath = window.location.pathname.split('/').pop();
  if (currentPath) {
    document.querySelectorAll('.nav-link-custom').forEach(function(link) {
      if (link.getAttribute('href') === currentPath) {
        link.classList.add('active');
      }
    });
  }

  // Blog card hover parallax effect
  document.querySelectorAll('.blog-card-img').forEach(function(imgContainer) {
    imgContainer.addEventListener('mousemove', function(e) {
      const rect = imgContainer.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const img = imgContainer.querySelector('img');
      if (img) {
        img.style.transform = 'scale(1.08) translate(' + (x * 10) + 'px, ' + (y * 10) + 'px)';
      }
    });

    imgContainer.addEventListener('mouseleave', function() {
      const img = imgContainer.querySelector('img');
      if (img) {
        img.style.transform = '';
      }
    });
  });

  // Testimonial auto-rotation if carousel exists
  const testimonialCarousels = document.querySelectorAll('.testimonial-carousel');
  testimonialCarousels.forEach(function(carousel) {
    if (typeof bootstrap !== 'undefined' && carousel.classList.contains('carousel')) {
      const bsCarousel = new bootstrap.Carousel(carousel, {
        interval: 5000,
        wrap: true
      });
    }
  });
});
