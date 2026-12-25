'use strict';
const menu = document.getElementById('menu');
const links = document.getElementById('links');
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
// P-26: preserve native POST submission when the form is enabled.
// Do not add preventDefault() or simulate successful submissions.
// Replace with the NEW deployment URL, after testing the backend.
const BACKEND = 'https://script.google.com/macros/s/AKfycbxxT14AYXfEY1dW16eGZ7pAUafUNU7KpDN-g1FcHW9myj6luFOXBJFj1XWbcp1tZDVi/exec';
if (/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(BACKEND)) {
  const form = document.getElementById('contact-form');
  form.action = BACKEND;
  form.querySelector('fieldset').disabled = false;
  document.getElementById('form-status').textContent = 'Please complete the form below.';
  let sid;
  try { sid = sessionStorage.getItem('academicVisit'); if (!sid) { sid = crypto.randomUUID(); sessionStorage.setItem('academicVisit',sid); } } catch { sid = crypto.randomUUID(); }
  // Cross-origin Apps Script response via JSONP; only public aggregate counts.
  window.showAcademicVisits = function(data) {
    if (Number.isSafeInteger(data.total) && Number.isSafeInteger(data.today)) {
      document.getElementById('total-visits').textContent = data.total.toLocaleString('en-IN');
      document.getElementById('today-visits').textContent = data.today.toLocaleString('en-IN');
    }
  };
  const counter = document.createElement('script');
  counter.src = BACKEND + '?action=visit&visitId=' + encodeURIComponent(sid);
  counter.onerror = () => { document.getElementById('visit-status').textContent = 'Visit count temporarily unavailable.'; };
  document.head.append(counter);
}
