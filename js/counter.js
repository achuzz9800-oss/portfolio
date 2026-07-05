function animateCounter() {
  const counters = document.querySelectorAll('.stat-number');
  const speed = 50;

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const suffix = counter.textContent.includes('+') ? '+' : '';
    let count = 0;

    const updateCount = () => {
      const increment = Math.ceil(target / speed);
      count += increment;

      if (count < target) {
        counter.textContent = count + suffix;
        requestAnimationFrame(updateCount);
      } else {
        counter.textContent = target + suffix;
      }
    };

    updateCount();
  });
}

function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-progress');
  skillBars.forEach(bar => {
    const progress = bar.getAttribute('data-progress');
    bar.style.setProperty('--progress-width', progress + '%');
    bar.classList.add('animate');
    bar.style.width = progress + '%';
  });
}

const observerOptions = {
  threshold: 0.3,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (entry.target.classList.contains('stat-number')) {
        animateCounter();
      }
      if (entry.target.closest('.skills') || entry.target.closest('.learning')) {
        animateSkillBars();
      }
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(el => observer.observe(el));

  const skillSections = document.querySelectorAll('.skills, .learning');
  skillSections.forEach(el => observer.observe(el));
});
