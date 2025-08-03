// Select burger icon and nav links container
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

// When burger clicked, toggle menu visibility and burger animation
burger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  burger.classList.toggle('toggle');
});

// Close mobile menu when any nav link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    burger.classList.remove('toggle');
  });
});

// Allow burger toggle using keyboard (Enter or Space)
burger.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    burger.click();
  }
});
