document.addEventListener('input', event => {
  if (!['course-search', 'course-category'].includes(event.target.id)) return;
  const query = document.querySelector('#course-search')?.value.toLowerCase() || '';
  const category = document.querySelector('#course-category')?.value || 'all';
  let visible = 0;
  document.querySelectorAll('.course-result').forEach(card => {
    const matches = card.dataset.search.includes(query) && (category === 'all' || card.dataset.category === category);
    card.hidden = !matches;
    if (matches) visible += 1;
  });
  const empty = document.querySelector('#empty-results');
  if (empty) empty.hidden = visible > 0;
});
