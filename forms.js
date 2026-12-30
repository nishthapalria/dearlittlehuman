document.querySelectorAll('form.dlh-form').forEach(function (f) {
  var msg = f.querySelector('[role=status]'), btn = f.querySelector('button');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!f.reportValidity()) return;
    btn.disabled = true; msg.textContent = 'Sending...';
    fetch('https://formsubmit.co/ajax/hello.dearlittlehuman@gmail.com', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || String(j.success) === 'false') throw 0; }); })
      .then(function () { f.reset(); msg.textContent = 'Thank you. It is on its way.'; })
      .catch(function () { msg.textContent = 'Sorry, that did not send. Please try again.'; })
      .then(function () { btn.disabled = false; });
  });
});
