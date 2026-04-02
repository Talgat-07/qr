const input = document.getElementById('scanInput');
const lastCodeEl = document.getElementById('lastCode');

function focusInput() {
  if (document.activeElement !== input) {
    input.focus();
    input.select();
  }
}

window.addEventListener('load', () => {
  focusInput();
});

input.addEventListener('blur', () => {
  setTimeout(focusInput, 0);
});

window.addEventListener('mousedown', focusInput);
window.addEventListener('touchstart', focusInput, { passive: true });
window.addEventListener('focus', focusInput);

input.addEventListener('keydown', async (e) => {
  if (e.key === 'Enter' || e.keyCode === 13) {
    e.preventDefault();

    const code = input.value.trim();
    if (!code) {
      input.value = '';
      return;
    }

    input.value = '';

    lastCodeEl.textContent = code;

    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });

      if (!res.ok) {
        console.error('Server responded with error', res.status);
      }
    } catch (err) {
      console.error('Failed to send code', err);
    }

    focusInput();
  }
});
