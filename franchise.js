const fcToggle = document.querySelector('.fc-menu');
const fcNavigation = document.querySelector('#fc-nav');
function closeFcMenu() { fcToggle.setAttribute('aria-expanded', 'false'); }
fcToggle.addEventListener('click', () => {
  fcToggle.setAttribute('aria-expanded', String(fcToggle.getAttribute('aria-expanded') !== 'true'));
});
fcNavigation.addEventListener('click', event => { if (event.target.closest('a')) closeFcMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && fcToggle.getAttribute('aria-expanded') === 'true') {
    closeFcMenu(); fcToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.fc-header')) closeFcMenu();
});
