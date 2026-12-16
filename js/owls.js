// The letter: inline fields grow with what is typed, the message box grows
// with its text, and the owl flies off while the letter is sent.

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

  // Send the letter to Web3Forms in the background so visitors land on our own
  // success page. Without JavaScript the form still posts to Web3Forms directly.
  const status = form.querySelector('.letter__status');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.classList.contains('is-sending')) return;
    if (form.elements.access_key?.value === 'YOUR_ACCESS_KEY') {
      status.textContent = 'The owlery is not set up yet: add your Web3Forms access key to send-an-owl.html.';
      return;
    }
    status.textContent = '';
    form.classList.add('is-sending');
    try {
      const [res] = await Promise.all([
        fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } }),
        wait(still.matches ? 0 : 650),
      ]);
      const reply = await res.json().catch(() => ({}));
      if (!res.ok || !reply.success) throw new Error(reply.message || res.status);
      location.href = 'owl-sent';
    } catch {
      form.classList.remove('is-sending');
      status.textContent = 'Your owl could not get through. Please try again in a moment.';
    }
  });
}
