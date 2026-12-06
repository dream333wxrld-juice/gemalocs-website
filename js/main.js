const form = document.getElementById('booking-form');

if (form) {
  const status = document.getElementById('form-status');
  const dateInput = document.getElementById('date');

  // Block past dates, using the visitor's local date
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  dateInput.min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

  const failMessage = 'Sorry, that did not send. Please call 0743 554 476 to book.';

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = 'Sending...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        form.reset();
        status.textContent = 'Thank you. We have your request and will contact you to confirm.';
      } else {
        status.textContent = failMessage;
      }
    } catch (error) {
      status.textContent = failMessage;
    }
  });
}