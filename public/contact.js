const form = document.getElementById('proposal');
const send = form.querySelector('[type=submit]');
const statusLine = form.querySelector('.form-status');
const params = new URLSearchParams(location.search);
const selected = [...form.elements.pkg.options].find(o=>o.dataset.key === params.get('package'));
if(selected)selected.selected=true;
const report=document.getElementById('requested-report').textContent;
if(report && !report.startsWith('@@')){
 form.querySelector('h3').textContent='Request a report';
 form.elements.msg.value='Please let me know how to obtain the report “'+report+'”.';
}
const documentType = params.get('document');
if (['invoice','contract'].includes(documentType)) {
  form.querySelector('h3').textContent = 'Research documents';
  form.elements.msg.value = 'Please send me the research services ' + documentType + '.';
}
function showPrivacy() {
  if (location.hash === '#privacy') document.getElementById('privacy').open = true;
}
window.addEventListener('hashchange', showPrivacy);
showPrivacy();

form.querySelector('.form-alternatives').hidden = false;
function draft(chat) {
  if (!form.reportValidity()) return;
  const lines = ['Stafida Analytica enquiry'];
  for (const field of form.querySelectorAll('[id^=f-]')) {
    if (field.value.trim()) lines.push(field.labels[0].textContent + ': ' + field.value.trim());
  }
  const text = encodeURIComponent(lines.join('\n'));
  if (chat) window.open('https://wa.me/' + document.querySelector('footer a[href*="wa.me"]').pathname.slice(1) + '?text=' + text, '_blank', 'noopener');
  else location.href = document.querySelector('.contact-info-card a[href^="mailto:"]').href + '?subject=Website%20enquiry&body=' + text;
}
document.getElementById('draft-email').onclick = () => draft(false);
document.getElementById('draft-chat').onclick = () => draft(true);

// Static hosting still supports the two draft options.
if (window.isSecureContext && location.protocol.startsWith('http')) {
  fetch('/api/enquiries', {cache: 'no-store'}).then(r => r.json()).then(data => {
    if (data.accepting === true) send.hidden = false;
  }).catch(() => {});
}
let pendingId;
form.addEventListener('input', () => {
  pendingId = undefined;
  statusLine.textContent = '';
});
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (send.hidden || send.disabled) return;
  const payload = Object.fromEntries(new FormData(form));
  pendingId ||= crypto.randomUUID();
  payload.id = pendingId;
  const controls = [...form.elements];
  controls.forEach(field => field.disabled = true);
  statusLine.textContent = 'Sending your enquiry…';
  try {
    const response = await fetch('/api/enquiries', {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload), signal: AbortSignal.timeout(15000)
    });
    const result = await response.json();
    if (response.status === 429) {
      statusLine.textContent = 'Too many requests. Please try again later or contact us by email.';
    } else if (response.status === 400) {
      statusLine.textContent = 'Check your name and email address and try again.';
    } else if (response.ok && result.id === pendingId) {
      statusLine.textContent = 'Thank you. We received your enquiry. Reference ' + result.id.slice(0, 8).toUpperCase();
      form.reset();
      pendingId = undefined;
    } else throw new Error('Unconfirmed');
  } catch {
    statusLine.textContent = 'We could not confirm receipt. Your details are still here. Please retry or use email or WhatsApp.';
  } finally {
    controls.forEach(field => field.disabled = false);
  }
});
