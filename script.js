// Mobile navigation
const menuToggle = document.querySelector('.menuToggle');
const primaryNav = document.querySelector('.primaryNav');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('menuOpen');
  primaryNav.classList.toggle('isOpen');
});

primaryNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('menuOpen');
    primaryNav.classList.remove('isOpen');
  });
});

// FAQ accordion: clicking one question closes the others.
const faqItems = document.querySelectorAll('.faqItem');

faqItems.forEach((item) => {
  const button = item.querySelector('.faqQuestion');
  const answer = item.querySelector('.faqAnswer');
  const icon = item.querySelector('.faqToggle');

  button.addEventListener('click', () => {
    const shouldOpen = !item.classList.contains('isOpen');

    faqItems.forEach((otherItem) => {
      otherItem.classList.remove('isOpen');
      otherItem.querySelector('.faqAnswer').hidden = true;
      otherItem.querySelector('.faqToggle').textContent = '＋';
    });

    if (shouldOpen) {
      item.classList.add('isOpen');
      answer.hidden = false;
      icon.textContent = '−';
    }
  });
});

// Count up the statistics when the stats section enters the screen.
const counters = document.querySelectorAll('.count');
let countersStarted = false;

function animateCounter(element) {
  const target = Number(element.dataset.count);
  const duration = 1100;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = String(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

const statsSection = document.querySelector('#statsSection');
const statsObserver = new IntersectionObserver((entries) => {
  if (entries.some((entry) => entry.isIntersecting) && !countersStarted) {
    countersStarted = true;
    counters.forEach(animateCounter);
    statsObserver.disconnect();
  }
}, { threshold: 0.35 });

if (statsSection) statsObserver.observe(statsSection);
