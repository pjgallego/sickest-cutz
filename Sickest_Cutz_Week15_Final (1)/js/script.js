'use strict';
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const open = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
}
document.querySelectorAll('.year').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
const bookingForm = document.querySelector('#booking-form');
if (bookingForm) {
  const dateInput = document.querySelector('#date');
  const localToday = new Date();
  const yyyy = localToday.getFullYear();
  const mm = String(localToday.getMonth() + 1).padStart(2, '0');
  const dd = String(localToday.getDate()).padStart(2, '0');
  dateInput.min = `${yyyy}-${mm}-${dd}`;
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.querySelector('#full-name').value.trim();
    const service = document.querySelector('#service').value;
    const date = dateInput.value;
    document.querySelector('#form-message').textContent = `Thanks, ${name}! Your ${service} request for ${date} was previewed successfully. This demo does not send bookings.`;
    bookingForm.reset();
  });
}

// Week 15: persistent theme switch across all pages.
const themeButton = document.querySelector('.theme-toggle');
const root = document.documentElement;
function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
  themeButton.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
}
if (themeButton) {
  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
  themeButton.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('sickest-theme', next); } catch (error) {}
  });
}

const search = document.querySelector('#gallery-search');
if(search){search.addEventListener('input',()=>{let count=0;document.querySelectorAll('.cut-gallery figure').forEach(card=>{card.hidden=!card.textContent.toLowerCase().includes(search.value.trim().toLowerCase());if(!card.hidden)count++;});document.querySelector('#gallery-status').textContent=`${count} styles found`;});}
