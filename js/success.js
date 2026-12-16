// The ticket's departure date: one week from today.
const date = new Date();
date.setDate(date.getDate() + 7);
const label = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
document.querySelectorAll('.current-date').forEach((el) => { el.textContent = label; });
