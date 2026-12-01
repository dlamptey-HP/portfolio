const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const menuButton = document.getElementById('menu-toggle');
const navigation = document.getElementById('navigation');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.querySelector('span').textContent = isOpen ? '−' : '+';
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.querySelector('span').textContent = '+';
  }));
}
const form = document.querySelector('.contact-form');
const status = document.getElementById('form-status');
if (form && status) form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const button = form.querySelector('button[type="submit"]');
  const original = button.innerHTML;
  button.disabled = true; button.textContent = 'Sending…';
  status.textContent = 'Submitting your message…'; status.className = 'form-status';
  try {
    const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('The form service could not accept the message. Please try again or email David directly.');
    form.reset(); status.textContent = 'Thank you. Your message has been submitted successfully.'; status.classList.add('success');
  } catch (error) {
    status.textContent = error.message || 'Unable to send right now. Please check your connection or email dlamptey6592@gmail.com.'; status.classList.add('error');
  } finally { button.disabled = false; button.innerHTML = original; }
});
