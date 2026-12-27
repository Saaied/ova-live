/* OVA LIVE — page behaviour + contact form
 *
 * FORM_CONFIG is the one place to change where enquiries go.
 * The page is static (GitHub Pages), so the form has two modes:
 *
 *   endpoint: ""      -> opens the visitor's mail app with the enquiry
 *                        addressed to CONTACT_EMAIL (works today, no service).
 *   endpoint: "<url>" -> POSTs the form as JSON to that URL and shows a
 *                        confirmation. Use this once an Odoo endpoint exists,
 *                        e.g. "https://<odoo-host>/website/form/crm.lead".
 *
 * Nothing else on the page needs to change when we switch.
 */
var FORM_CONFIG = {
  endpoint: "https://script.google.com/macros/s/AKfycbzGvI-9mZ-Jq82Io8zcqvWfrx1pNZ4Q9ONkcekYxjUaZLNV-4zfyaIWhoitBWGuLneA/exec",  // Google Apps Script receiver (logs to the leads sheet, emails live@)
  method: "POST",
  contactEmail: "live@wh-ova.com",
  successMessage: "Thank you — your enquiry is with our team. We reply within one working day.",
  errorMessage: "That did not go through. Please email live@wh-ova.com directly."
};

(function () {
  // sticky header
  var header = document.getElementById('site-header');
  var onScroll = function () {
    if (window.scrollY > 40) header.classList.add('is-stuck');
    else header.classList.remove('is-stuck');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // contact form
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (!form) return;

  var setStatus = function (msg, kind) {
    status.textContent = msg;
    status.className = 'form-status' + (kind ? ' ' + kind : '');
  };

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var data = new FormData(form);
    if (data.get('_gotcha')) return; // bot

    var name = (data.get('name') || '').toString().trim();
    var email = (data.get('email') || '').toString().trim();
    var message = (data.get('message') || '').toString().trim();

    if (!name || !email || !message) {
      setStatus('Please fill in your name, email and message.', 'err');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('Please check the email address.', 'err');
      return;
    }

    var payload = {
      name: name,
      company: (data.get('company') || '').toString().trim(),
      email: email,
      phone: (data.get('phone') || '').toString().trim(),
      need: (data.get('need') || '').toString(),
      message: message,
      source: 'live.wh-ova.com'
    };

    if (!FORM_CONFIG.endpoint) {
      // mail fallback
      var subject = 'Website enquiry — ' + (payload.company || payload.name);
      var body = [
        'Name: ' + payload.name,
        'Company / venue: ' + payload.company,
        'Email: ' + payload.email,
        'Phone: ' + payload.phone,
        'Need: ' + payload.need,
        '',
        payload.message
      ].join('\n');
      window.location.href = 'mailto:' + FORM_CONFIG.contactEmail +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      setStatus('Opening your mail app — or write to ' + FORM_CONFIG.contactEmail + '.', 'ok');
      return;
    }

    var btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; }
    setStatus('Sending…');

    // Apps Script does not answer CORS preflights, so the body goes as text/plain
    // with mode:'no-cors'. The script logs the row and emails live@wh-ova.com.
    fetch(FORM_CONFIG.endpoint, {
      method: FORM_CONFIG.method,
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).then(function () {
      form.reset();
      setStatus(FORM_CONFIG.successMessage, 'ok');
    }).catch(function () {
      setStatus(FORM_CONFIG.errorMessage, 'err');
    }).then(function () {
      if (btn) { btn.disabled = false; }
    });
  });
})();
