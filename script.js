const progressBar = document.querySelector('.scroll-progress');
const revealElements = document.querySelectorAll('.fade-in, .reveal');
const parallaxItems = document.querySelectorAll('[data-speed]');

const updateScrollProgress = () => {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
  progressBar.style.width = `${progress}%`;
};

const onScrollParallax = () => {
  const viewportCenter = window.scrollY + window.innerHeight * 0.5;

  parallaxItems.forEach((item) => {
    const speed = Number(item.dataset.speed || 0.12);
    const offset = (viewportCenter - item.offsetTop) * speed;
    item.style.transform = `translate3d(0, ${offset * -0.1}px, 0)`;
  });
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  },
  {
    rootMargin: '0px 0px -14% 0px',
    threshold: 0.18,
  }
);

revealElements.forEach((element) => observer.observe(element));

let isTicking = false;
const onScroll = () => {
  if (isTicking) {
    return;
  }

  isTicking = true;
  window.requestAnimationFrame(() => {
    updateScrollProgress();
    onScrollParallax();
    isTicking = false;
  });
};

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', () => {
  updateScrollProgress();
  onScrollParallax();
});

updateScrollProgress();
onScrollParallax();
