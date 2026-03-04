const $ = (sel, root = document) => root.querySelector(sel);

function enableSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* Dark mode functionality */
function initDarkMode() {
  const themeToggle = $('#themeToggle');
  const isDarkMode = localStorage.getItem('darkMode') === 'true';
  
  // Apply saved preference on page load
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
    updateThemeButtonText(true);
  }
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isNowDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('darkMode', isNowDark);
      updateThemeButtonText(isNowDark);
    });
  }
}

function updateThemeButtonText(isDark) {
  const themeToggle = $('#themeToggle');
  if (themeToggle) {
    themeToggle.textContent = isDark ? 'Light' : 'Dark';
  }
}

function init() {
  enableSmoothScroll();
  initDarkMode();
  initContactForm();
}

document.addEventListener('DOMContentLoaded', init);

/* Contact form handling (client-side only) */
function initContactForm() {
  const form = $('#contact-form');
  const status = $('#contact-status');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = (form.querySelector('#contact-name')?.value || '').trim();
    const email = (form.querySelector('#contact-email')?.value || '').trim();
    const message = (form.querySelector('#contact-message')?.value || '').trim();

    if (!name) {
      status.textContent = 'Please enter your name.';
      return;
    }
    if (!email || !email.includes('@')) {
      status.textContent = 'Please enter a valid email address.';
      return;
    }
    if (!message) {
      status.textContent = 'Please enter a message.';
      return;
    }

    // Simulate submission (no backend) — log and show success
    const payload = {
      name,
      email,
      address: form.querySelector('#contact-address')?.value || '',
      location: form.querySelector('#contact-location')?.value || '',
      message,
      sentAt: new Date().toISOString(),
    };
    console.log('Contact form submitted:', payload);

    status.style.color = 'var(--accent)';
    status.textContent = 'Thanks — your message has been received.';
    form.reset();

    setTimeout(() => { status.textContent = ''; status.style.color = 'var(--text-secondary)'; }, 6000);
  });
}
