document.addEventListener('input', event => {
  if (!event.target.matches('.table-search')) return;
  const query = event.target.value.toLowerCase();
  document.querySelectorAll('.search-row').forEach(row => {
    row.hidden = !row.textContent.toLowerCase().includes(query);
  });
});
document.addEventListener('submit', event => {
  if (!event.target.matches('.demo-form')) return;
  event.preventDefault();
  window.nadevToast?.('Demo settings are not connected to a database.');
});

document.addEventListener('click', event => {
  if (event.target.closest('.mobile-sidebar-toggle')) document.querySelector('.admin-shell .portal-sidebar')?.classList.toggle('open');
});
