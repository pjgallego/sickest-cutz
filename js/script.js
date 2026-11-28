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
