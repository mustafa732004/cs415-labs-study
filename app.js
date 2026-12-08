// Reveal / hide every answer on a question page.
document.addEventListener('click', function (e) {
  var btn = e.target.closest('[data-toggle-all]');
  if (!btn) return;
  var open = btn.getAttribute('data-state') !== 'open';
  document.querySelectorAll('details.ans').forEach(function (d) { d.open = open; });
  btn.setAttribute('data-state', open ? 'open' : 'closed');
  btn.textContent = open ? 'Hide all answers' : 'Show all answers';
});

// Count how many answers were opened by the reader (a light self-test counter).
document.addEventListener('toggle', function (e) {
  var d = e.target;
  if (!d.matches || !d.matches('details.ans')) return;
  var el = document.getElementById('opened-count');
  if (!el) return;
  var n = document.querySelectorAll('details.ans[open]').length;
  var total = document.querySelectorAll('details.ans').length;
  el.textContent = n + ' / ' + total + ' answers open';
}, true);
