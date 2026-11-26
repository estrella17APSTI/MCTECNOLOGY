// Menú hamburguesa
const toggle = document.querySelector('.menu-toggle');
const navUl = document.querySelector('nav ul');

toggle.addEventListener('click', () => {
  navUl.classList.toggle('active');
});
