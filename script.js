// Animation simple au scroll
const elements = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
});

// Confirmation de formulaire
document.querySelector('#contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert("Merci pour votre message ! Je vous répondrai très bientôt.");
  e.target.reset();
});
