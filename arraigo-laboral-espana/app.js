(function () {
  'use strict';

  function track(name, params) {
    try {
      window.dataLayer = window.dataLayer || [];
      var data = { event: name, lang: 'es' };
      if (params) {
        for (var k in params) {
          if (Object.prototype.hasOwnProperty.call(params, k)) data[k] = params[k];
        }
      }
      window.dataLayer.push(data);
    } catch (e) {}
  }

  // Menú móvil
  (function () {
    var toggle = document.getElementById('menu-toggle');
    var links = document.getElementById('nav-links');
    if (!toggle || !links) return;
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  })();

  // Formulario de consulta gratuita de 15 minutos (leadsCapture, producto ARRAIGO-LABORAL)
  (function () {
    var form = document.getElementById('consulta-form');
    var success = document.getElementById('consulta-success');
    var status = document.getElementById('consulta-status');
    if (!form || !success) return;

    var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id'];
    var CLICK_KEYS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid', 'msclkid', 'li_fat_id'];
    var submitBtn = form.querySelector('button[type="submit"]');
    var submitLabel = submitBtn ? submitBtn.textContent : '';
    var submitting = false;

    function newId() {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
      return 'sub-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
    }
    function setHidden(name, value) {
      var el = form.querySelector('input[type="hidden"][name="' + name + '"]');
      if (!el) {
        el = document.createElement('input');
        el.type = 'hidden';
        el.name = name;
        form.appendChild(el);
      }
      el.value = value == null ? '' : String(value);
    }
    function readAttribution() {
      var p = new URLSearchParams(window.location.search);
      var utm = {};
      var clickIds = {};
      UTM_KEYS.forEach(function (k) { var v = p.get(k); if (v) utm[k] = v.slice(0, 200); });
      CLICK_KEYS.forEach(function (k) { var v = p.get(k); if (v) clickIds[k] = v.slice(0, 300); });
      return {
        landing: window.location.pathname || '/',
        url: window.location.href,
        referrer: document.referrer || '',
        utm: utm,
        clickIds: clickIds,
        at: new Date().toISOString()
      };
    }
    function persistAttribution() {
      var current = readAttribution();
      var hasIds = Object.keys(current.utm).length > 0 || Object.keys(current.clickIds).length > 0;
      var first = null;
      var last = null;
      try { first = JSON.parse(window.localStorage.getItem('cp_first_touch') || 'null'); } catch (e) {}
      try { last = JSON.parse(window.localStorage.getItem('cp_last_touch') || 'null'); } catch (e) {}
      if (!first) first = current;
      if (hasIds || !last) last = current;
      try {
        window.localStorage.setItem('cp_first_touch', JSON.stringify(first));
        window.localStorage.setItem('cp_last_touch', JSON.stringify(last));
      } catch (e) {}
      return { first: first, last: last };
    }

    var attribution = persistAttribution();
    var submissionInput = form.querySelector('input[name="submissionId"]');
    if (submissionInput) submissionInput.value = newId();
    var isLocalTest = /^http:$/.test(window.location.protocol) && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);

    function prepareFields() {
      setHidden('referrer', document.referrer || '');
      if (isLocalTest) {
        setHidden('redirect', window.location.origin + window.location.pathname + '?lead=ok#consulta');
      }
      setHidden('submissionId', (submissionInput && submissionInput.value) ? submissionInput.value : newId());
      setHidden('firstTouch', JSON.stringify(attribution.first || {}));
      setHidden('lastTouch', JSON.stringify(attribution.last || {}));
      var touch = attribution.last || attribution.first || { utm: {}, clickIds: {} };
      UTM_KEYS.forEach(function (k) { setHidden(k, (touch.utm && touch.utm[k]) || ''); });
      CLICK_KEYS.forEach(function (k) { setHidden(k, (touch.clickIds && touch.clickIds[k]) || ''); });
      var casoEl = document.getElementById('caso');
      var caso = casoEl ? casoEl.value.trim().slice(0, 1800) : '';
      setHidden('meta', JSON.stringify({
        pageVariant: 'arraigo-sociolaboral-v1',
        formVariant: 'consulta-15',
        formId: 'arraigo-sociolaboral-consulta',
        oferta: '400 EUR + IVA; consulta 15 min gratis',
        caso: caso,
        submittedAt: new Date().toISOString()
      }));
    }
    function errorMessage(code) {
      return ({
        correo: 'Revisa tu correo: no parece una dirección válida.',
        producto: 'No pudimos identificar el servicio. Recarga la página e inténtalo de nuevo.',
        consentimiento: 'Marca la casilla de autorización para poder contactarte.',
        limite: 'La información enviada es demasiado extensa. Acórtala e inténtalo de nuevo.',
        datos: 'Revisa los datos del formulario e inténtalo de nuevo.',
        server: 'No pudimos guardar tus datos en este momento. Inténtalo de nuevo en unos minutos.'
      })[code] || 'No pudimos guardar tus datos. Inténtalo de nuevo en unos minutos.';
    }

    var params = new URLSearchParams(window.location.search);
    if (params.get('lead') === 'ok') {
      form.style.display = 'none';
      success.hidden = false;
      track('arraigo_form_success');
    } else if (params.get('error')) {
      if (status) status.textContent = errorMessage(params.get('error'));
    }

    form.addEventListener('submit', function (e) {
      if (submitting) { e.preventDefault(); return; }
      submitting = true;
      prepareFields();
      if (status) status.textContent = '';
      if (submitBtn) {
        submitBtn.setAttribute('aria-busy', 'true');
        submitBtn.textContent = 'Enviando…';
      }
      track('arraigo_form_submit', { formId: 'arraigo-sociolaboral-consulta' });
    });

    window.addEventListener('pageshow', function (ev) {
      if (!ev.persisted) return;
      submitting = false;
      if (submitBtn) {
        submitBtn.removeAttribute('aria-busy');
        submitBtn.textContent = submitLabel;
      }
      if (submissionInput) submissionInput.value = newId();
    });
  })();

  // WhatsApp flotante: aparece a los 4 s o al hacer scroll
  (function () {
    var b = document.getElementById('waFloat');
    if (!b) return;
    var show = function () { b.classList.add('show'); };
    setTimeout(show, 4000);
    window.addEventListener('scroll', function () { if (window.scrollY > 400) show(); }, { passive: true });
  })();

  // Clics en CTA de consulta/WhatsApp/email para medición
  document.querySelectorAll('[data-track-cta]').forEach(function (el) {
    el.addEventListener('click', function () {
      track('arraigo_cta_click', { cta: el.getAttribute('data-track-cta') || '' });
    });
  });
})();
