// Simple interactions: animations reveal + mockup hover
document.addEventListener('DOMContentLoaded', () => {
  // ===== Reveal animations using IntersectionObserver =====
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // لو الأنيميشن في CSS متوقفه بـ paused
        entry.target.style.animationPlayState = 'running';
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.anim').forEach(el => obs.observe(el));

  // ===== Hover effect for mockup image =====
  const mockup = document.querySelector('.mockup');
  if (mockup) {
    mockup.addEventListener('mousemove', (e) => {
      const rX = (e.offsetX / mockup.offsetWidth - 0.5) * 6;
      const rY = (e.offsetY / mockup.offsetHeight - 0.5) * -6;
      mockup.style.transform = `rotateX(${rY}deg) rotateY(${rX}deg)`;
    });

    mockup.addEventListener('mouseleave', () => {
      mockup.style.transform = '';
    });
  }

  // ===== Bootstrap Carousel =====
  // Bootstrap Carousel بيتحكم فيه تلقائياً من مكتبة bootstrap.bundle.js
  // لو حابب تتحكم فيه بالـ JS:
  const carouselEl = document.querySelector('#systemCarousel');
  if (carouselEl) {
    const carousel = new bootstrap.Carousel(carouselEl, {
      interval: 4000, // تغيير الصورة كل 4 ثواني
      ride: 'carousel', // يشتغل تلقائي
      pause: 'hover' // يوقف عند الـ hover
    });
  }
});
