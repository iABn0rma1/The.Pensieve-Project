// The letter: inline fields grow with what is typed, the message box grows
// with its text, and the owl flies off before the form is sent.

const form = document.querySelector('#contact-form');

if (form) {
  const measure = document.createElement('span');
  measure.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;left:-9999px';
  document.body.append(measure);

  const fit = (input) => {
    measure.style.font = getComputedStyle(input).font;
    measure.textContent = input.value || input.placeholder;
    input.style.width = `calc(${measure.offsetWidth}px + 1.6rem)`;
  };
  form.querySelectorAll('input[type=text], input[type=email]').forEach((input) => {
    input.addEventListener('input', () => fit(input));
    document.fonts.ready.then(() => fit(input));
  });

  const area = form.querySelector('textarea');
  const grow = () => { area.style.height = 'auto'; area.style.height = `${area.scrollHeight}px`; };
  area?.addEventListener('input', grow);

  form.addEventListener('submit', (e) => {
    if (form.classList.contains('is-sending') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    form.classList.add('is-sending');
    setTimeout(() => form.submit(), 650);
  });
}
