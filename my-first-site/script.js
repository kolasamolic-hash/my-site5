// Меню "три полоски"
const burger = document.querySelector('.burger');
const menu = document.querySelector('.side-menu');

burger.addEventListener('click', () => {
  menu.classList.toggle('open');
});


