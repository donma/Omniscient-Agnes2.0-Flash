document.addEventListener('DOMContentLoaded', function() {
  var h=document.querySelector('.hamburger'),d=document.querySelector('.mobile-drawer'),o=document.querySelector('.drawer-overlay'),c=document.querySelector('.drawer-close');
  function open(){if(d)d.classList.add('open');if(o)o.classList.add('show');document.body.style.overflow='hidden';}
  function close(){if(d)d.classList.remove('open');if(o)o.classList.remove('show');document.body.style.overflow='';}
  if(h)h.addEventListener('click',open);if(c)c.addEventListener('click',close);if(o)o.addEventListener('click',close);
  document.querySelectorAll('.mobile-nav a').forEach(function(l){l.addEventListener('click',close);});
  document.querySelectorAll('.faq-question').forEach(function(q){q.addEventListener('click',function(){var i=this.parentElement,a=i.classList.contains('active');document.querySelectorAll('.faq-item').forEach(function(x){x.classList.remove('active');});if(!a)i.classList.add('active');});});
  var b=document.querySelector('.back-to-top');if(b){window.addEventListener('scroll',function(){b.classList.toggle('show',window.scrollY>400);});b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});}
  document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var t=document.querySelector(this.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}});});
  var obs=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='translateY(0)';}});},{threshold:0.1});
  document.querySelectorAll('.product-card,.cert-badge,.review-card,.blog-card,.store-card').forEach(function(el){el.style.opacity='0';el.style.transform='translateY(30px)';el.style.transition='opacity 0.6s ease, transform 0.6s ease';obs.observe(el);});
});
