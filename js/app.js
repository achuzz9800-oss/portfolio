document.addEventListener('DOMContentLoaded', () => {

  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 600);
  }

  AOS.init({
    duration: 800,
    once: true,
    offset: 100,
    easing: 'ease-in-out'
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('.btn');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #22C55E, #16A34A)';

        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.background = '';
          btn.disabled = false;
          contactForm.reset();
        }, 3000);
      }, 2000);
    });
  }

  const typewriterElement = document.querySelector('.hero-title');
  if (typewriterElement && window.innerWidth > 768) {
    const text = typewriterElement.textContent;
    typewriterElement.textContent = '';
    typewriterElement.classList.add('typing');
    let i = 0;
    const typeInterval = setInterval(() => {
      if (i < text.length) {
        typewriterElement.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(typeInterval);
      }
    }, 50);
  }

  const scrollRevealElements = document.querySelectorAll('[data-scroll]');
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  scrollRevealElements.forEach(el => scrollObserver.observe(el));

  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;

      const bg = heroSection.querySelector('.hero-bg');
      if (bg) {
        bg.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
      }

      const floatingIcons = heroSection.querySelectorAll('.floating-icon');
      floatingIcons.forEach((icon, index) => {
        const speed = 0.3 + index * 0.1;
        icon.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    });
  }

});
