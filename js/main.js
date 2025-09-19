
// Mobile nav
const navToggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('primary-menu');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    menu.style.display = open ? 'none' : 'flex';
  });
}

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Fake submit for demo
function fakeSubmit(form, kind){
  const note = form.querySelector('.form-note');
  if (note){
    note.textContent = (kind === 'donate')
      ? 'Thank you! Your intention to donate has been recorded.'
      : 'Thanks! We've received your details.';
  }
  form.reset();
}
window.fakeSubmit = fakeSubmit;

// Carousel
(function(){
  const carousels = document.querySelectorAll('[data-carousel]');
  carousels.forEach(c => {
    const track = c.querySelector('.carousel-track');
    const prev = c.querySelector('.prev');
    const next = c.querySelector('.next');
    let index = 0;
    function update(){
      const slideWidth = c.querySelector('.testimonial').offsetWidth + 16;
      track.style.transform = `translateX(${-index * slideWidth}px)`;
    }
    prev.addEventListener('click', () => { index = Math.max(0, index - 1); update(); });
    next.addEventListener('click', () => { index = Math.min(track.children.length - 1, index + 1); update(); });
    window.addEventListener('resize', update);
    update();
  });
})();

// Count up
(function(){
  const counters = document.querySelectorAll('.count');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10);
        let cur = 0;
        const inc = Math.ceil(target / 80);
        const t = setInterval(() => {
          cur += inc;
          if (cur >= target){ cur = target; clearInterval(t); }
          el.textContent = cur.toLocaleString();
        }, 20);
        observer.unobserve(el);
      }
    });
  }, {threshold: 0.4});
  counters.forEach(c => observer.observe(c));
})();
