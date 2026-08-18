const button = document.querySelector('.menu-button');
const nav = document.querySelector('.nav nav');
button?.addEventListener('click', () => {
  const open = nav.style.display === 'flex';
  nav.style.display = open ? 'none' : 'flex';
  button.textContent = open ? 'Menu' : 'Close';
});
