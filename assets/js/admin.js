document.addEventListener('input', event => {
  if (!event.target.matches('.table-search')) return;
  const query = event.target.value.toLowerCase();
  document.querySelectorAll('.search-row').forEach(row => {
    row.hidden = !row.textContent.toLowerCase().includes(query);
  });
});
document.addEventListener('submit', event => {
  const loginForm = event.target.closest('.role-login');
  if (loginForm) {
    event.preventDefault();
    const email = loginForm.querySelector('input[type="email"]').value.trim().toLowerCase();
    const password = loginForm.querySelector('input[type="password"]').value;
    const message = loginForm.querySelector('.login-message');
    if (email !== 'admin@nadev.test' || password !== 'NadevAdmin!2026') {
      message.textContent = 'Email atau password demo admin tidak cocok.';
      return;
    }
    if (loginForm.dataset.redirect) {
      const siteBase = new URL('../', window.location.href);
      window.location.assign(new URL('admin/dashboard.html', siteBase).href);
    }
    return;
  }
  if (!event.target.matches('.demo-form')) return;
  event.preventDefault();
  window.nadevToast?.('Demo settings are not connected to a database.');
});
document.querySelectorAll('.role-login[data-role="admin"] .demo-fill').forEach(button => {
  button.addEventListener('click', () => {
    const form = button.closest('form');
    form.querySelector('input[type="email"]').value = 'admin@nadev.test';
    form.querySelector('input[type="password"]').value = 'NadevAdmin!2026';
    form.querySelector('input[type="email"]').focus();
  });
});
document.querySelectorAll('.role-login input[type="password"]').forEach(input => {
  const control = document.createElement('div');
  control.className = 'password-control';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'password-toggle';
  toggle.textContent = 'Show';
  input.after(control);
  control.append(input, toggle);
  toggle.addEventListener('click', () => {
    const visible = input.type === 'text';
    input.type = visible ? 'password' : 'text';
    toggle.textContent = visible ? 'Show' : 'Hide';
    toggle.setAttribute('aria-label', visible ? 'Show password' : 'Hide password');
  });
});

document.addEventListener('click', event => {
  if (event.target.closest('.mobile-sidebar-toggle')) document.querySelector('.admin-shell .portal-sidebar')?.classList.toggle('open');
});
