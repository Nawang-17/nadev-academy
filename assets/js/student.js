document.addEventListener('click', event => {
  if (event.target.closest('.mobile-sidebar-toggle')) document.querySelector('.portal-sidebar')?.classList.toggle('open');
  if (event.target.matches('.portal-tabs button')) {
    event.target.parentElement.querySelectorAll('button').forEach(button => button.classList.remove('active'));
    event.target.classList.add('active');
  }
});
document.addEventListener('submit', event => {
  if (event.target.matches('.quiz-form')) {
    event.preventDefault();
    const answer = new FormData(event.target).get('q1');
    event.target.querySelector('.quiz-feedback').textContent = answer === '1' ? 'That’s right. CSS Grid is used for two-dimensional layouts.' : 'Not quite. CSS Grid helps arrange content in rows and columns.';
  } else if (event.target.matches('.demo-form')) {
    event.preventDefault();
    window.nadevToast?.('Demo changes are not stored.');
  }
});
