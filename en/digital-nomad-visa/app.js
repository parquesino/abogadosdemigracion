(function () {
  'use strict';

  var LANG = document.documentElement.lang === 'en' ? 'en' : 'es';

  var COPY = {
    es: {
      pageVariant: 'visa-nomada-digital-es-v1',
      formIds: { hero: 'visa-nomada-digital-hero', ruta: 'visa-nomada-digital-ruta' },
      labels: {
        govFees: 'Tasas de gobierno',
        timeToApply: 'Tiempo para solicitarla',
        applicationTime: 'Tiempo de solicitud',
        duration: 'Duración',
        costs: 'Costos',
        confirmed: 'Se confirman en tu consulta.'
      },
      errors: {
        correo: 'Revisa tu correo: no parece una dirección válida. Corrígelo e inténtalo de nuevo.',
        producto: 'No pudimos identificar el servicio seleccionado. Recarga la página e inténtalo de nuevo.',
        consentimiento: 'Marca la casilla de autorización para poder responderte.',
        limite: 'La información enviada es demasiado extensa. Acórtala e inténtalo de nuevo.',
        datos: 'Revisa los datos del formulario e inténtalo de nuevo.',
        server: 'No pudimos guardar tus datos en este momento. Inténtalo de nuevo en unos minutos.'
      },
      routeSentTitle: 'Listo. Revisa tu correo.',
      routeSentText: 'Te enviamos esta ruta completa con pasos, tiempos, costos y requisitos.',
      routeSkipped: 'Recibimos tus datos, pero no pudimos enviar el correo automáticamente. Te escribiremos a tu correo.',
      routeError: 'No pudimos guardar tus datos en este momento. Inténtalo de nuevo en unos minutos.',
      routeFallbackTitle: 'Listo. Recibimos tu solicitud.',
      routeFallbackText: 'Te escribiremos a tu correo.',
      sendingLabel: 'Enviando…',
      fxNote: function (cop) {
        return 'Montos en USD aproximados a la tasa de cambio actual · 1 USD = ' + Math.round(cop).toLocaleString('es-CO') + ' COP.';
      },
      route: {
        key: 'nomada',
        titulo: 'Ruta: Nómada Digital (Visa V)',
        status: 'Visa temporal — no acumula a Visa R',
        aviso: 'La Visa V de Nómada Digital no suma años para la Visa R y normalmente no se otorga más de 2 veces (salvo excepciones). Si tu plan es quedarte a largo plazo, debes cambiar a una Visa M que acumule tiempo.',
        featuredStep: 1,
        dashedStep: 2,
        steps: [
          {
            titulo: 'Visa V de Nómada Digital',
            desc: 'Te permite vivir en Colombia trabajando remotamente para el exterior.',
            regla: 'Normalmente no se otorga más de 2 veces (salvo excepciones) y no acumula tiempo para la Visa R.',
            solicitud: '~ 30 días documentos + ~ 30 días aprobación',
            duracion: '6 meses a 2 años (según la autoridad).',
            costos: {
              tasas: [
                { label: 'Estudio', valor: '$56 USD' },
                { label: 'Expedición (V)', valor: '$183 USD' },
                { label: 'Cédula', valor: '$294.000 COP' }
              ]
            },
            requisitos: [
              'Nacionalidad autorizada: tu país debe estar en la lista oficial (EEUU, Canadá, UE, Reino Unido, Latinoamérica y 100+ más). Lo verificamos en la consulta.',
              'Extractos bancarios de 6 meses con ingresos recurrentes superiores a 3 salarios mínimos (~ <span data-cop="5783238">$1,655 USD</span>/mes).',
              'Carta de empleo (español o inglés) con contrato, cargo, salario, antigüedad - idealmente indicando que el trabajo es remoto desde Colombia.',
              'Contrato vigente o, si eres dueño, prueba de propiedad de la empresa (certificado equivalente al de existencia y representación).',
              'Seguro de salud internacional por 1 o 2 años: emergencias, accidentes, hospitalización y repatriación.'
            ]
          },
          {
            titulo: 'Pasar a una Visa M para acumular',
            desc: 'La Visa V no suma años para la R. Para quedarte a largo plazo debes cambiar a una Visa M que acumule. Ejemplos: Visa de Cónyuge o Compañero permanente (si tienes pareja colombiana), Padre o Madre de colombiano/a, Inversionista, Socio o Propietario, Trabajador, Profesional independiente o Pensionado.',
            hint: 'Ej.: pareja colombiana (casarse o unión libre), hijo/a colombiano/a, inversión o empresa, trabajo o pensión.',
            solicitud: '~ 30 días documentos + ~ 30 días aprobación',
            duracion: '1 a 3 años (según la autoridad).',
            costos: {
              tasas: [
                { label: 'Estudio', valor: '$56 USD' },
                { label: 'Expedición (M)', valor: '$279 USD' },
                { label: 'Cédula', valor: '$294.000 COP' }
              ],
              nota: 'Según la Visa M que elijas.'
            },
            requisitos: [
              'Los requisitos de la Visa M que elijas: Pareja, Hijo/a colombiano/a, Inversionista/Socio, Trabajo/Independiente o Pensionado.',
              'Puedes ver el detalle de cada una en nuestra <a href="https://www.abogadosdemigracion.com/residencia-colombiana/" target="_blank" rel="noopener">página de residencia colombiana</a>.'
            ]
          },
          {
            titulo: 'Visa de Residente (R)',
            desc: 'Cuando cumplas el tiempo de tu Visa M (2, 3 o 5 años según el tipo), puedes solicitar la Visa R. Se traspasa cada 5 años.',
            requisito: 'Tras 2, 3 o 5 años con Visa M',
            solicitud: '~ 30 días documentos + ~ 30 días aprobación',
            duracion: '5 años; se traspasa al vencer.',
            costos: {
              tasas: [
                { label: 'Estudio', valor: '$56 USD' },
                { label: 'Expedición (R)', valor: '$408 USD' },
                { label: 'Cédula', valor: '$294.000 COP' }
              ]
            },
            requisitos: [
              'Visas y salvoconductos de todo el periodo, siempre vigentes y sin vacíos.',
              'Certificado de movimientos migratorios de Migración Colombia, actualizado.',
              'Carta de solicitud de Residente: fuente de autosostenimiento y cómo se mantienen las condiciones de tus visas anteriores.',
              'Copia de la cédula de extranjería para verificación judicial.',
              'Si tu Visa M era de Cónyuge: carta de tu pareja confirmando convivencia, su cédula y poder especial autenticado.'
            ]
          },
          {
            titulo: 'Nacionalidad colombiana',
            desc: 'Puedes solicitar la nacionalidad; si te la otorgan, accedes al pasaporte colombiano.',
            requisito: 'Tras 5 años con Visa R (2 años si eres español, pareja o hijo de colombiano; 1 año si eres de Latinoamérica o el Caribe).',
            solicitud: '1 año a año y medio.',
            duracion: 'Definitiva (no vence).',
            costos: {
              tasas: [{ label: 'Estudio y expedición', valor: '$808.558 COP' }]
            },
            requisitos: [
              'Visa R vigente y domicilio continuo en Colombia (1, 2 o 5 años según tu nacionalidad o vínculo).',
              'Examen de conocimientos y demás requisitos de la Cancillería, salvo excepciones.',
              'Documentos de identidad y soportes apostillados; los requisitos específicos se confirman en tu consulta.'
            ]
          }
        ]
      }
    },
    en: {
      pageVariant: 'visa-nomada-digital-en-v1',
      formIds: { hero: 'digital-nomad-visa-hero', ruta: 'digital-nomad-visa-ruta' },
      labels: {
        govFees: 'Government fees',
        timeToApply: 'Time to apply',
        applicationTime: 'Application time',
        duration: 'Duration',
        costs: 'Costs',
        confirmed: 'Confirmed in your consultation.'
      },
      errors: {
        correo: 'Check your email: it does not look like a valid address. Fix it and try again.',
        producto: 'We could not identify the selected service. Reload the page and try again.',
        consentimiento: 'Please tick the consent box so we can reply to you.',
        limite: 'The information is too long. Shorten it and try again.',
        datos: 'Check the form details and try again.',
        server: 'We could not save your details right now. Please try again in a few minutes.'
      },
      routeSentTitle: 'Done. Check your inbox.',
      routeSentText: 'We sent you this full route with steps, timelines, costs and requirements.',
      routeSkipped: 'We received your details, but we could not send the email automatically. We will write to you by email.',
      routeError: 'We could not save your details right now. Please try again in a few minutes.',
      routeFallbackTitle: 'Done. We received your request.',
      routeFallbackText: 'We will write to you by email.',
      sendingLabel: 'Sending…',
      fxNote: function (cop) {
        return 'USD amounts approximate at today\'s exchange rate · 1 USD = ' + Math.round(cop).toLocaleString('en-US') + ' COP.';
      },
      route: {
        key: 'nomada',
        titulo: 'Route: Digital Nomad (V Visa)',
        status: 'Temporary visa — does not count toward R visa',
        aviso: 'The V visa does not add years toward the R visa and is usually not granted more than twice (with exceptions). If you want to stay long term, you must switch to an M visa that accumulates time.',
        featuredStep: 1,
        dashedStep: 2,
        steps: [
          {
            titulo: 'Digital Nomad V Visa',
            desc: 'Lets you live in Colombia while working remotely for clients or companies abroad.',
            regla: 'Usually granted no more than 2 times (with exceptions) and does not count toward the R visa.',
            solicitud: '~ 30 days documents + ~ 30 days approval',
            duracion: '6 months to 2 years (depending on the authority).',
            costos: {
              tasas: [
                { label: 'Study', valor: '$56 USD' },
                { label: 'Issuance (V)', valor: '$183 USD' },
                { label: 'Foreigner ID', valor: '$294.000 COP' }
              ]
            },
            requisitos: [
              'Approved nationality: your country must be on the official list (USA, Canada, EU, UK, Latin America and 100+ more). We verify it in the consultation.',
              '6 months of bank statements with recurring income above 3 minimum monthly wages (~ <span data-cop="5783238">$1,655 USD</span>/month).',
              'Employment letter (Spanish or English) with contract, role, salary, seniority - ideally stating that the work is remote from Colombia.',
              'Current contract or, if you own the company, proof of ownership (equivalent to a certificate of existence and legal representation).',
              'International health insurance for 1 or 2 years: emergencies, accidents, hospitalization and repatriation.'
            ]
          },
          {
            titulo: 'Move to an M visa to accumulate time',
            desc: 'The V visa does not add years toward R. To stay long term, you must switch to an M visa that accumulates time. Examples: Spouse or Permanent Partner visa (if you have a Colombian partner), Parent of a Colombian, Investor, Business Owner, Worker, Independent Professional or Pensioner.',
            hint: 'E.g.: Colombian partner (marriage or civil union), Colombian child, investment or company, work or pension.',
            solicitud: '~ 30 days documents + ~ 30 days approval',
            duracion: '1 to 3 years (depending on the authority).',
            costos: {
              tasas: [
                { label: 'Study', valor: '$56 USD' },
                { label: 'Issuance (M)', valor: '$279 USD' },
                { label: 'Foreigner ID', valor: '$294.000 COP' }
              ],
              nota: 'Depending on the M visa you choose.'
            },
            requisitos: [
              'The requirements of the M visa you choose: Spouse/Partner, Colombian Child, Investor/Business Owner, Work/Independent or Pensioner.',
              'You can see the details of each one on our <a href="https://www.abogadosdemigracion.com/en/colombian-residency/" target="_blank" rel="noopener">Colombian residency page</a>.'
            ]
          },
          {
            titulo: 'Resident (R) Visa',
            desc: 'Once you have held your M visa for the required time (2, 3 or 5 years depending on the type), you can apply for the R visa. It must be transferred every 5 years.',
            requisito: 'After 2, 3 or 5 years with an M visa',
            solicitud: '~ 30 days documents + ~ 30 days approval',
            duracion: '5 years; transferable upon expiry.',
            costos: {
              tasas: [
                { label: 'Study', valor: '$56 USD' },
                { label: 'Issuance (R)', valor: '$408 USD' },
                { label: 'Foreigner ID', valor: '$294.000 COP' }
              ]
            },
            requisitos: [
              'Visas and permits for the entire period, always valid and without gaps.',
              'Updated migration movement certificate from Migración Colombia.',
              'Resident application letter: source of self-support and how the conditions of your previous visas are maintained.',
              'Copy of your foreigner ID for judicial verification.',
              'If your M visa was a Spouse visa: a letter from your partner confirming cohabitation, their ID and an authenticated special power of attorney.'
            ]
          },
          {
            titulo: 'Colombian nationality',
            desc: 'You can apply for nationality; if granted, you get a Colombian passport.',
            requisito: 'After 5 years with a Resident (R) visa (2 years for Spanish nationals, spouses or parents of Colombians; 1 year for Latin American and Caribbean nationals).',
            solicitud: '1 year to 1.5 years.',
            duracion: 'Permanent (does not expire).',
            costos: {
              tasas: [{ label: 'Study and issuance', valor: '$808.558 COP' }]
            },
            requisitos: [
              'Valid R visa and continuous domicile in Colombia (1, 2 or 5 years depending on your nationality or tie).',
              'Knowledge exam and other Foreign Ministry requirements, unless exempt.',
              'Identity documents and apostilled supporting documents; specific requirements are confirmed in your consultation.'
            ]
          }
        ]
      }
    }
  };

  var L = COPY[LANG];

  function track(name, params) {
    try {
      window.dataLayer = window.dataLayer || [];
      var data = { event: name, lang: LANG };
      if (params) {
        for (var k in params) {
          if (Object.prototype.hasOwnProperty.call(params, k)) data[k] = params[k];
        }
      }
      window.dataLayer.push(data);
    } catch (e) {}
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function newId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'sub-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
  }

  // ---------------------------------------------------------------
  // Consulta: abrir/cerrar agenda (mismo iframe real) + evento
  // ---------------------------------------------------------------
  var bookingDialog = document.getElementById('booking-dialog');
  function openBooking() {
    track('nomad_consult_click');
    if (!bookingDialog) return;
    if (typeof bookingDialog.showModal === 'function') {
      if (!bookingDialog.open) bookingDialog.showModal();
    } else {
      bookingDialog.setAttribute('open', 'open');
    }
  }
  function closeBooking() {
    if (!bookingDialog) return;
    if (typeof bookingDialog.close === 'function' && bookingDialog.open) bookingDialog.close();
    else bookingDialog.removeAttribute('open');
  }
  document.querySelectorAll('[data-open-consult]').forEach(function (btn) {
    btn.addEventListener('click', openBooking);
  });
  var bookingClose = document.getElementById('booking-close');
  if (bookingClose) bookingClose.addEventListener('click', closeBooking);
  if (bookingDialog) {
    bookingDialog.addEventListener('click', function (e) {
      if (e.target === bookingDialog) closeBooking();
    });
  }

  // ---------------------------------------------------------------
  // Perfil: empleado remoto (VND-EMP) / dueño de empresa (VND-OWN)
  // Sincroniza toggle de la sección, radios del hero y campo producto.
  // ---------------------------------------------------------------
  (function () {
    var btns = document.querySelectorAll('[data-nomad-profile]');
    var radios = document.querySelectorAll('input[name="nomadProfile"]');
    var panels = document.querySelectorAll('[data-nomad-panel]');
    if (!btns.length || !panels.length) return;
    var products = { employee: 'VND-EMP', owner: 'VND-OWN' };
    var state = { profile: 'employee' };

    function applyProfile(key, fromUser) {
      if (key !== 'owner') key = 'employee';
      state.profile = key;
      btns.forEach(function (b) {
        var on = b.getAttribute('data-nomad-profile') === key;
        b.classList.toggle('cp-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      radios.forEach(function (r) {
        r.checked = r.value === key;
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-nomad-panel') !== key;
      });
      document.querySelectorAll('input[type="hidden"][name="producto"]').forEach(function (input) {
        input.value = products[key];
      });
      if (fromUser) {
        track('nomad_profile_select', { profile: key, product: products[key] });
      }
    }

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyProfile(btn.getAttribute('data-nomad-profile'), true);
      });
    });
    radios.forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (radio.checked) applyProfile(radio.value, true);
      });
    });

    applyProfile('employee', false);
    window.cpNomadProfile = function () { return state.profile; };
    window.cpNomadProduct = function () { return products[state.profile] || 'VND-EMP'; };
  })();

  // ---------------------------------------------------------------
  // Hero form: captura de leads (leadsCapture)
  // ---------------------------------------------------------------
  (function () {
    var form = document.getElementById('hero-route-form');
    var success = document.getElementById('hero-form-success');
    var status = document.getElementById('hero-form-status');
    if (!form || !success) return;

    var submitBtn = form.querySelector('button[type="submit"]');
    var submitLabel = submitBtn ? submitBtn.textContent : '';
    var storyField = document.getElementById('hf-story');
    if (storyField) {
      var storyPlaceholder = storyField.getAttribute('placeholder') || '';
      if (storyPlaceholder) {
        storyField.addEventListener('focus', function () {
          storyField.removeAttribute('placeholder');
        });
      }
    }
    var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id'];
    var CLICK_KEYS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid', 'msclkid', 'li_fat_id'];
    var submitting = false;

    function setHidden(name, value) {
      var el = form.querySelector('input[type="hidden"][name="' + name + '"]');
      if (!el) {
        el = document.createElement('input');
        el.type = 'hidden';
        el.name = name;
        el.setAttribute('data-generated', '1');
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

    function prepareLeadFields() {
      setHidden('referrer', document.referrer || '');
      if (isLocalTest) {
        setHidden('redirect', window.location.origin + window.location.pathname + '#formulario');
      }
      setHidden('submissionId', (submissionInput && submissionInput.value) ? submissionInput.value : newId());
      setHidden('firstTouch', JSON.stringify(attribution.first || {}));
      setHidden('lastTouch', JSON.stringify(attribution.last || {}));
      var touch = attribution.last || attribution.first || { utm: {}, clickIds: {} };
      UTM_KEYS.forEach(function (k) { setHidden(k, (touch.utm && touch.utm[k]) || ''); });
      CLICK_KEYS.forEach(function (k) { setHidden(k, (touch.clickIds && touch.clickIds[k]) || ''); });

      var storyEl = document.getElementById('hf-story');
      var story = storyEl ? storyEl.value.trim().slice(0, 1800) : '';
      var profile = window.cpNomadProfile ? window.cpNomadProfile() : 'employee';
      setHidden('producto', window.cpNomadProduct ? window.cpNomadProduct() : 'VND-EMP');
      var meta = {
        pageVariant: L.pageVariant,
        formVariant: 'hero',
        formId: L.formIds.hero,
        nomadProfile: profile,
        heroDetalle: story,
        submittedAt: new Date().toISOString()
      };
      setHidden('meta', JSON.stringify(meta));
    }

    function showStatus(message) {
      if (status) status.textContent = message || '';
    }
    function showSuccess() {
      form.style.display = 'none';
      success.hidden = false;
      showStatus('');
      track('nomad_hero_success');
    }
    function errorMessage(code) {
      return L.errors[code] || 'No pudimos guardar tus datos. Inténtalo de nuevo en unos minutos.';
    }

    var params = new URLSearchParams(window.location.search);
    if (params.get('lead') === 'ok' && params.get('form') !== 'ruta') {
      showSuccess();
    } else if (params.get('error')) {
      var code = params.get('error');
      showStatus(errorMessage(code));
      if (code === 'correo') {
        var emailEl = document.getElementById('hf-correo');
        if (emailEl) emailEl.focus();
      } else if (code === 'consentimiento') {
        var consentEl = document.getElementById('hf-consent');
        if (consentEl) consentEl.focus();
      }
    }

    form.addEventListener('submit', function (e) {
      if (submitting) { e.preventDefault(); return; }
      submitting = true;
      prepareLeadFields();
      showStatus('');
      track('nomad_hero_submit', { formId: L.formIds.hero });
      if (submitBtn) {
        submitBtn.setAttribute('aria-busy', 'true');
        submitBtn.textContent = L.sendingLabel;
      }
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

  // ---------------------------------------------------------------
  // Ruta fija (Visa Nómada): render, reglas/requisitos y email
  // ---------------------------------------------------------------
  (function () {
    var data = L.route;
    var stepsGrid = document.getElementById('cp-steps-grid');
    var resTitle = document.getElementById('cp-res-title');
    var statusPill = document.getElementById('cp-status-pill');
    var routeWarning = document.getElementById('cp-route-warning');
    var faqRoute = document.getElementById('cp-faq-route');
    var emailForm = document.getElementById('cp-route-email-form');
    var emailSuccess = document.getElementById('cp-route-success');
    var emailStatus = document.getElementById('cp-route-status');
    if (!stepsGrid) return;

    var clockIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
    var hourglassIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h12M6 22h12M7 2v4a5 5 0 0 0 5 5 5 5 0 0 0 5-5V2M7 22v-4a5 5 0 0 1 5-5 5 5 0 0 1 5 5v4"/></svg>';
    var calendarIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
    var costIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>';

    function cpInfoRow(icon, label, value) {
      return '<div class="cp-info-row">' +
        '<span class="cp-info-icon" aria-hidden="true">' + icon + '</span>' +
        '<div class="cp-info-content">' +
          '<span class="cp-info-label">' + label + '</span>' +
          '<span class="cp-info-value">' + value + '</span>' +
        '</div>' +
      '</div>';
    }

    function renderStep(step, idx) {
      var cardClass = 'cp-step-card';
      if (data.featuredStep === idx + 1) cardClass += ' cp-card-featured';
      if (data.dashedStep === idx + 1) cardClass += ' cp-card-dashed';
      var costHtml = '';
      if (step.costos) {
        if (step.costos.tasas && step.costos.tasas.length) {
          costHtml += '<div class="cp-cost-group">' +
            '<span class="cp-cost-group-title">' + L.labels.govFees + '</span>' +
            step.costos.tasas.map(function (row) {
              return '<div class="cp-cost-row"><span>' + row.label + '</span><strong>' + row.valor + '</strong></div>';
            }).join('') +
            (step.costos.nota ? '<span class="cp-cost-sub">' + step.costos.nota + '</span>' : '') +
          '</div>';
        }
      } else {
        costHtml = '<span class="cp-info-value">' + L.labels.confirmed + '</span>';
      }
      return '<article class="' + cardClass + '">' +
        '<span class="cp-step-num" aria-hidden="true">' + (idx + 1) + '</span>' +
        '<h3>' + step.titulo + '</h3>' +
        (step.hint ? '<p class="cp-step-hint">' + step.hint + '</p>' : '') +
        '<div class="cp-info-rows">' +
          (step.requisito ? cpInfoRow(hourglassIcon, L.labels.timeToApply, step.requisito) : '') +
          (step.solicitud ? cpInfoRow(clockIcon, L.labels.applicationTime, step.solicitud) : '') +
          (step.duracion ? cpInfoRow(calendarIcon, L.labels.duration, step.duracion) : '') +
          '<div class="cp-info-row">' +
            '<span class="cp-info-icon" aria-hidden="true">' + costIcon + '</span>' +
            '<div class="cp-info-content">' +
              '<span class="cp-info-label">' + L.labels.costs + '</span>' +
              costHtml +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
    }

    if (resTitle) resTitle.textContent = data.titulo;
    if (statusPill) statusPill.textContent = data.status;
    stepsGrid.classList.add('cp-steps-4');
    stepsGrid.innerHTML = data.steps.map(renderStep).join('');
    if (routeWarning) {
      routeWarning.hidden = !data.aviso;
      routeWarning.textContent = data.aviso || '';
    }
    if (faqRoute) {
      faqRoute.classList.add('cp-faq-route-4');
      faqRoute.innerHTML = data.steps.map(function (step) {
        return '<div class="cp-faq-route-item"><strong>' + step.titulo + '</strong><p>' + step.desc + '</p>' +
          (step.regla ? '<p class="cp-faq-rule"><strong>' + (LANG === 'en' ? 'V visa rule:' : 'Regla de la Visa V:') + '</strong> ' + step.regla + '</p>' : '') +
          (step.requisitos && step.requisitos.length
            ? '<ul class="cp-faq-req-list">' + step.requisitos.map(function (req) { return '<li>' + req + '</li>'; }).join('') + '</ul>'
            : '') +
          '</div>';
      }).join('');
      faqRoute.hidden = false;
    }
    if (window.cpFx && window.cpFx.rates) window.cpFx.apply();

    // CTA: enviar esta ruta al correo (leadsCapture)
    if (!emailForm) return;
    var submitBtn = emailForm.querySelector('button[type="submit"]');
    var submitLabel = submitBtn ? submitBtn.textContent : '';
    var routeSubmitting = false;
    var ROUTE_UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id'];
    var ROUTE_CLICK_KEYS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid', 'msclkid', 'li_fat_id'];

    function setField(name, value) {
      var el = emailForm.querySelector('input[type="hidden"][name="' + name + '"]');
      if (!el) {
        el = document.createElement('input');
        el.type = 'hidden';
        el.name = name;
        emailForm.appendChild(el);
      }
      el.value = value == null ? '' : String(value);
    }
    function readTouch() {
      var p = new URLSearchParams(window.location.search);
      var utm = {};
      var clickIds = {};
      ROUTE_UTM_KEYS.forEach(function (k) { var v = p.get(k); if (v) utm[k] = v.slice(0, 200); });
      ROUTE_CLICK_KEYS.forEach(function (k) { var v = p.get(k); if (v) clickIds[k] = v.slice(0, 300); });
      return {
        landing: window.location.pathname || '/',
        url: window.location.href,
        referrer: document.referrer || '',
        utm: utm,
        clickIds: clickIds,
        at: new Date().toISOString()
      };
    }
    var routeFirst = null;
    var routeLast = null;
    try { routeFirst = JSON.parse(window.localStorage.getItem('cp_first_touch') || 'null'); } catch (e) {}
    try { routeLast = JSON.parse(window.localStorage.getItem('cp_last_touch') || 'null'); } catch (e) {}
    var currentTouch = readTouch();
    var hasIds = Object.keys(currentTouch.utm).length > 0 || Object.keys(currentTouch.clickIds).length > 0;
    if (!routeFirst) routeFirst = currentTouch;
    if (hasIds || !routeLast) routeLast = currentTouch;
    try {
      window.localStorage.setItem('cp_first_touch', JSON.stringify(routeFirst));
      window.localStorage.setItem('cp_last_touch', JSON.stringify(routeLast));
    } catch (e) {}
    var isLocalTest = /^http:$/.test(window.location.protocol) && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
    var submissionInput = emailForm.querySelector('input[type="hidden"][name="submissionId"]');
    if (submissionInput) submissionInput.value = newId();

    function routePlainText(value) {
      var tmp = document.createElement('div');
      tmp.innerHTML = String(value == null ? '' : value);
      return (tmp.textContent || '').replace(/\s+/g, ' ').trim();
    }
    function routeSummary(rd) {
      var intro = (LANG === 'en' ? 'I want to receive this route by email with all the details: ' : 'Quiero recibir en mi correo esta ruta con todos los detalles: ') + routePlainText(rd.titulo) + '.';
      var steps = rd.steps.map(function (s, i) {
        return (i + 1) + ') ' + routePlainText(s.titulo) + ': ' + routePlainText(s.desc);
      }).join(' ');
      return (intro + ' ' + steps + (rd.aviso ? ' ' + routePlainText(rd.aviso) : '')).slice(0, 1900);
    }
    function prepareRouteFields() {
      setField('referrer', document.referrer || '');
      if (isLocalTest) setField('redirect', window.location.origin + window.location.pathname + '?form=ruta#ruta');
      setField('submissionId', (submissionInput && submissionInput.value) ? submissionInput.value : newId());
      setField('firstTouch', JSON.stringify(routeFirst || {}));
      setField('lastTouch', JSON.stringify(routeLast || {}));
      var touch = routeLast || routeFirst || { utm: {}, clickIds: {} };
      ROUTE_UTM_KEYS.forEach(function (k) { setField(k, (touch.utm && touch.utm[k]) || ''); });
      ROUTE_CLICK_KEYS.forEach(function (k) { setField(k, (touch.clickIds && touch.clickIds[k]) || ''); });
      setField('producto', window.cpNomadProduct ? window.cpNomadProduct() : 'VND-EMP');
      setField('nombre', '');
      setField('mensaje', routeSummary(data));
      var routeMeta = {
        key: data.key,
        titulo: routePlainText(data.titulo),
        aviso: data.aviso ? routePlainText(data.aviso) : null,
        steps: data.steps.map(function (s) {
          var costos = s.costos && s.costos.tasas ? {
            tasas: s.costos.tasas.map(function (t) {
              return { label: routePlainText(t.label), valor: routePlainText(t.valor) };
            }),
            nota: routePlainText(s.costos.nota || '')
          } : null;
          return {
            titulo: routePlainText(s.titulo),
            desc: routePlainText(s.desc),
            requisito: s.requisito ? routePlainText(s.requisito) : null,
            solicitud: s.solicitud ? routePlainText(s.solicitud) : null,
            duracion: s.duracion ? routePlainText(s.duracion) : null,
            costos: costos,
            regla: s.regla ? routePlainText(s.regla) : null,
            requisitos: (s.requisitos || []).map(routePlainText).filter(Boolean)
          };
        })
      };
      setField('meta', JSON.stringify({
        pageVariant: L.pageVariant,
        formVariant: 'route-email',
        formId: L.formIds.ruta,
        nomadProfile: window.cpNomadProfile ? window.cpNomadProfile() : 'employee',
        route: routeMeta,
        submittedAt: new Date().toISOString()
      }));
    }

    emailForm.addEventListener('submit', function (e) {
      if (routeSubmitting) { e.preventDefault(); return; }
      e.preventDefault();
      if (!emailForm.reportValidity()) return;
      routeSubmitting = true;
      prepareRouteFields();
      if (emailStatus) emailStatus.textContent = '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-busy', 'true');
        submitBtn.textContent = L.sendingLabel;
      }
      var payload = {};
      new FormData(emailForm).forEach(function (value, key) {
        if (!(key in payload)) payload[key] = value;
      });
      fetch(emailForm.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok || !j.ok) throw new Error(j.error || 'server_error');
          return j;
        });
      }).then(function (j) {
        var routeStatus = j && j.routeEmail ? j.routeEmail : '';
        track('nomad_route_email', { status: routeStatus || 'ok', formId: L.formIds.ruta });
        if (routeStatus === 'sent' || routeStatus === 'already_sent') {
          if (emailForm) emailForm.hidden = true;
          if (emailSuccess) {
            emailSuccess.hidden = false;
            var titleEl = document.getElementById('cp-route-success-title');
            var textEl = document.getElementById('cp-route-success-text');
            if (titleEl) titleEl.textContent = L.routeSentTitle;
            if (textEl) textEl.textContent = L.routeSentText;
          }
        } else if (routeStatus === 'failed' || routeStatus === 'skipped') {
          if (emailForm) emailForm.hidden = true;
          if (emailSuccess) emailSuccess.hidden = true;
          if (emailStatus) emailStatus.textContent = L.routeSkipped;
        } else {
          if (emailForm) emailForm.hidden = true;
          if (emailSuccess) {
            emailSuccess.hidden = false;
            var titleEl2 = document.getElementById('cp-route-success-title');
            var textEl2 = document.getElementById('cp-route-success-text');
            if (titleEl2) titleEl2.textContent = L.routeFallbackTitle;
            if (textEl2) textEl2.textContent = L.routeFallbackText;
          }
        }
        if (submissionInput) submissionInput.value = newId();
      }).catch(function () {
        track('nomad_route_email_error', { formId: L.formIds.ruta });
        if (emailStatus) emailStatus.textContent = L.routeError;
      }).finally(function () {
        routeSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-busy');
          submitBtn.textContent = submitLabel;
        }
      });
    });

    window.addEventListener('pageshow', function (ev) {
      if (!ev.persisted) return;
      routeSubmitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
        submitBtn.textContent = submitLabel;
      }
      if (submissionInput) submissionInput.value = newId();
    });
  })();

  // ---------------------------------------------------------------
  // Conversor COP → USD en vivo (mismos endpoints que sala de prensa)
  // ---------------------------------------------------------------
  (function () {
    var endpoints = [
      'https://api.exchangerate-api.com/v4/latest/USD',
      'https://open.er-api.com/v6/latest/USD'
    ];
    var note = document.getElementById('cp-fx-note');
    if (!document.querySelector('[data-cop]')) return;
    function formatUsd(amount) {
      return '$' + Math.round(amount).toLocaleString('en-US') + ' USD';
    }
    var fx = {
      rates: null,
      apply: function () {
        var cop = Number(fx.rates && fx.rates.COP);
        if (!cop) return;
        document.querySelectorAll('[data-cop]').forEach(function (el) {
          var copAmount = Number(el.getAttribute('data-cop'));
          if (copAmount) el.textContent = formatUsd(copAmount / cop);
        });
        if (note) note.textContent = L.fxNote(cop);
      }
    };
    window.cpFx = fx;
    function tryLoad(index) {
      if (index >= endpoints.length) return;
      fetch(endpoints[index], { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
        .then(function (data) {
          if (!data || !data.rates || !data.rates.COP) throw new Error('no COP');
          fx.rates = data.rates;
          fx.apply();
        })
        .catch(function () { tryLoad(index + 1); });
    }
    tryLoad(0);
  })();

  // ---------------------------------------------------------------
  // WhatsApp flotante: aparece a los 4 s o al hacer scroll + evento
  // ---------------------------------------------------------------
  (function () {
    var b = document.getElementById('waFloat');
    if (!b) return;
    var show = function () { b.classList.add('show'); };
    setTimeout(show, 4000);
    window.addEventListener('scroll', function () { if (window.scrollY > 400) show(); }, { passive: true });
    b.addEventListener('click', function () {
      track('nomad_whatsapp_click');
    });
  })();
})();
