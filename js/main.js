
// Mobile Navigation
const menuToggle = document.getElementById('menuToggle');
const navlinks = document.getElementById('navlinks');

if (menuToggle && navlinks) {
  menuToggle.addEventListener('click', () => {
    navlinks.classList.toggle('open');
  });

  document.querySelectorAll('.navlinks a').forEach(link => {
    link.addEventListener('click', () => {
      navlinks.classList.remove('open');
    });
  });
}


// Product Catalogue
// Only runs on pages that include products.js
if (typeof window.loadProducts === 'function') {
  window.loadProducts();
}
