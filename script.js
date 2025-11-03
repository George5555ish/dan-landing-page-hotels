document.addEventListener('DOMContentLoaded', function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  function attachHandler(form) {
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var formData = new FormData(form);
      var name = (formData.get('name') || '').toString().trim();
      var email = (formData.get('email') || '').toString().trim();

      var nameErrors = document.querySelectorAll('[data-for="name"]');
      var emailErrors = document.querySelectorAll('[data-for="email"]');
      nameErrors.forEach(function (n) { n.textContent = ''; });
      emailErrors.forEach(function (n) { n.textContent = ''; });

      var valid = true;
      if (!name) {
        valid = false;
        nameErrors.forEach(function (n) { n.textContent = 'Please enter your name'; });
      }
      var emailOk = /.+@.+\..+/.test(email);
      if (!emailOk) {
        valid = false;
        emailErrors.forEach(function (n) { n.textContent = 'Please enter a valid email'; });
      }

      if (!valid) return;

      // Placeholder submission – replace with your backend endpoint
      alert('Thanks, ' + name + '! Check your email for access.');
      form.reset();
    });
  }

  attachHandler(document.getElementById('access-form'));
  attachHandler(document.getElementById('access-form-cta'));
});


