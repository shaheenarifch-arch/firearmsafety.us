/* Class enquiry form on /choose-a-class/#ask. Sends to the enquiry service on bostondaily.us (same owner).
   Service code: https://github.com/shaheenarifch-arch/boston-daily/blob/main/src/class-inquiry.js */
(function () {
  var form = document.getElementById('class-form');
  if (!form || !window.fetch || !window.FormData) return;
  var msg = document.getElementById('class-form-msg');
  var btn = form.querySelector('button[type=submit]');
  var FIELDS = { name: 'your name', email: 'a valid email address', area: 'your area', class_type: 'a class type', adult: 'the 18 or older box', consent: 'the contact permission box' };
  function say(text, ok) { msg.textContent = text; msg.className = 'ask-msg ' + (ok ? 'ok' : 'bad'); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    btn.disabled = true; say('Sending…', true);
    fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.success) { form.reset(); say('Thanks. Your question has been sent, and we will reply by email.', true); return; }
        if (d && FIELDS[d.error]) { say('Please check ' + FIELDS[d.error] + '.', false); return; }
        throw new Error('send');
      })
      .catch(function () { say('Sorry, that did not go through. Please try again, or email agents@getservices.ai.', false); })
      .then(function () { btn.disabled = false; });
  });
})();
