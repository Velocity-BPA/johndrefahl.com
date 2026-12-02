// Shared behaviour for project pages: theme toggle, mobile menu, screenshot zoom.
(function () {
  var html = document.documentElement;
  var toggle = document.getElementById('themeToggle');
  var icon = document.getElementById('themeIcon');
  var stored = null;
  try { stored = localStorage.getItem('theme'); } catch (e) {}
  if (stored) html.setAttribute('data-theme', stored);
  function updateIcon() {
    icon.innerHTML = html.getAttribute('data-theme') === 'dark' ? '&#9788;' : '&#9790;';
  }
  updateIcon();
  toggle.addEventListener('click', function () {
    var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    updateIcon();
  });

  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('navLinks');
  function closeMenu() {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = 'menu';
  }
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'close' : 'menu';
  });
  nav.querySelectorAll('.nav-link a').forEach(function (a) { a.addEventListener('click', closeMenu); });

  // Click a screenshot to see it full size.
  var dialog = document.createElement('dialog');
  dialog.className = 'zoom';
  var big = document.createElement('img');
  dialog.appendChild(big);
  document.body.appendChild(dialog);
  dialog.addEventListener('click', function () { dialog.close(); });
  document.querySelectorAll('img[data-zoom]').forEach(function (img) {
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    function open() {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      dialog.showModal();
    }
    img.addEventListener('click', open);
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
})();
