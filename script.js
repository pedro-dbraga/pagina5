const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.scroll-animate,.scroll-animate-left,.scroll-animate-right,.scroll-animate-scale')
  .forEach(el => observer.observe(el));