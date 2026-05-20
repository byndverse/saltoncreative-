(function () {
  var btn = document.querySelector('.hamburger');
  var menu = document.getElementById('nav-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', !open);
    menu.classList.toggle('is-open', !open);
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.site-nav')) {
      btn.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
    }
  });
}());
