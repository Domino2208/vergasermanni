// Vergasermanni – gemeinsames Script für alle Seiten

document.addEventListener('DOMContentLoaded', function () {

  // ---- Mobiles Menü --------------------------------------------------------
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Schließen ✕' : 'Menü ☰';
    });
  }

  // ---- Jahr im Footer ------------------------------------------------------
  document.querySelectorAll('.js-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // ---- Shop-Filter ---------------------------------------------------------
  var filterButtons = document.querySelectorAll('.filter-btn');
  var products = document.querySelectorAll('.product');
  if (filterButtons.length && products.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var cat = btn.getAttribute('data-filter');
        products.forEach(function (p) {
          var match = cat === 'alle' || p.getAttribute('data-cat') === cat;
          p.classList.toggle('hidden', !match);
        });
      });
    });
  }

  // ---- Kontaktformular: Produkt aus URL übernehmen -------------------------
  var betreffFeld = document.getElementById('f-betreff');
  if (betreffFeld) {
    var params = new URLSearchParams(window.location.search);
    var produkt = params.get('produkt');
    if (produkt) {
      betreffFeld.value = 'Anfrage zu: ' + produkt;
    }
  }

  // ---- Kontaktformular: Versand per E-Mail-Programm -------------------------
  var form = document.getElementById('anfrage-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : '';
      };
      var betreff = val('f-betreff') || 'Anfrage über die Webseite';
      var body =
        'Name: ' + val('f-name') + '\n' +
        'Telefon: ' + val('f-telefon') + '\n\n' +
        'Fahrzeugmodell: ' + val('f-fahrzeug') + '\n' +
        'Baujahr: ' + val('f-baujahr') + '\n' +
        'Motortyp: ' + val('f-motor') + '\n' +
        'Vergasertyp: ' + val('f-vergaser') + '\n\n' +
        'Nachricht:\n' + val('f-nachricht');
      window.location.href = 'mailto:vergasermanni@web.de'
        + '?subject=' + encodeURIComponent(betreff)
        + '&body=' + encodeURIComponent(body);
    });
  }
});
