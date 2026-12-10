// Find the contact form and its status message.
const form = document.getElementById('contact-form');
const statusMessage = document.getElementById('status');

// Prevent actual submission: this is a demonstration only.
form.addEventListener('submit', function (event) {
    event.preventDefault();
    statusMessage.textContent = 'Form validation passed. Demo only: no message was sent or stored.';
    form.reset();
});

// Enable the button only after the event handler is ready.
form.querySelector('button').disabled = false;
