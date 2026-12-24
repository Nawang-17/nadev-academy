const demoAccounts = {
  member: { email: 'member@nadev.test', password: 'NadevMember!2026', label: 'Anggota kursus' },
  mentor: { email: 'mentor@nadev.test', password: 'NadevMentor!2026', label: 'Mentor' },
  admin: { email: 'admin@nadev.test', password: 'NadevAdmin!2026', label: 'Admin' }
};

const siteBase = new URL(
  /\/(?:admin|mentor)\/login\.html$/.test(window.location.pathname) ? '../' : './',
  window.location.href
);

document.querySelectorAll('.role-login').forEach(form => {
  const account = demoAccounts[form.dataset.role];
  if (!account) return;
  const card = document.createElement('div');
  card.className = 'demo-account';
  card.innerHTML = `<div><span>Akun demo ${account.label}</span><b>${account.email}</b><small>${account.password}</small></div><button type="button" class="demo-fill">Gunakan akun</button>`;
  const submit = form.querySelector('button[type="submit"],button:not([type])');
  form.insertBefore(card, submit);
  card.querySelector('.demo-fill').addEventListener('click', () => {
    form.querySelector('input[type="email"]').value = account.email;
    form.querySelector('input[type="password"]').value = account.password;
    form.querySelector('input[type="email"]').focus();
  });
});

document.addEventListener('submit', event => {
  const loginForm = event.target.closest('.role-login');
  if (loginForm) {
    event.preventDefault();
    const message = loginForm.querySelector('.login-message');
    const role = loginForm.dataset.role;
    const account = demoAccounts[role];
    const email = loginForm.querySelector('input[type="email"]').value.trim().toLowerCase();
    const password = loginForm.querySelector('input[type="password"]').value;
    if (!account || email !== account.email || password !== account.password) {
      message.textContent = 'Email atau password demo tidak cocok. Gunakan detail akun demo yang tersedia.';
      return;
    }
    if (role === 'mentor') {
      window.location.assign(new URL('mentor/dashboard.html', siteBase).href);
      return;
    }
    if (role === 'admin') {
      window.location.assign(new URL('dashboard.html', window.location.href).href);
      return;
    }
    if (role === 'member') {
      window.location.assign(new URL('student/dashboard.html', window.location.href).href);
      return;
    }
    if (loginForm.dataset.redirect) {
      const destination = loginForm.dataset.redirect.replace(/^\.\//, '');
      window.location.assign(new URL(destination, siteBase).href);
    }
    return;
  }
  if (!event.target.matches('.demo-form')) return;
  event.preventDefault();
  window.nadevToast?.('Thanks! This demo form is not connected to a live service.');
});

document.querySelectorAll('.auth-form input[type="password"]').forEach(input => {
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
