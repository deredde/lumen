/* Lumen · comportamenti senza dipendenze per le ricette CSS.
 * Lumen.boot(root)   mette le icone nella pagina e collega i campi (una volta sola, si può richiamare).
 * Lumen.format.*     le funzioni di formattazione, da usare anche lato server o in React.
 * Lumen.chart.*      grafici SVG che leggono i colori --chart-1…8 dal tema.
 * Lumen.palette      il generatore OKLCH (generate, cssVars, contrastReport…).
 */
(function (W) {
  'use strict';
  var D = W.document;
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------------- Icone: tratto 1,75 su griglia 24, stile Lucide ---------------- */
  var P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M10 17h4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    ticket: '<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
    back: '<path d="m15 18-6-6 6-6"/>', next: '<path d="m9 18 6-6-6-6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>', 'chevron-up': '<path d="m18 15-6-6-6 6"/>',
    share: '<path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>', check: '<path d="M20 6 9 17l-5-5"/>',
    alert: '<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    grid: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M17 21h4v-4M14 21v-.01"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.2-9.3A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9.2 4.1C19.5 15.4 12 20 12 20z"/>',
    hourglass: '<path d="M6 3h12M6 21h12"/><path d="M7 3v2a5 5 0 0 0 10 0V3M7 21v-2a5 5 0 0 1 10 0v2"/>',
    megaphone: '<path d="M3 10v4h4l8 5V5l-8 5z"/><path d="M19 9a4 4 0 0 1 0 6"/>',
    logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
    spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    inbox: '<path d="M3 13h5l1.5 3h5l1.5-3h5"/><path d="M5.5 5h13L21 13v6H3v-6z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M3 3l18 18M10.6 6a9.6 9.6 0 0 1 1.4-.1c6 0 9.5 6.1 9.5 6.1a17 17 0 0 1-2.6 3.4M6.4 6.9C3.9 8.5 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.6 0 3-.4 4.3-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    more: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
    'more-v': '<circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/>',
    filter: '<path d="M3 5h18l-7 8.5V20l-4-2v-4.5z"/>',
    sort: '<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>',
    'arrow-up': '<path d="M12 19V5M5 12l7-7 7 7"/>', 'arrow-down': '<path d="M12 5v14M19 12l-7 7-7-7"/>',
    'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h3l2.4 11.5h11.4l2-8.5H6.4"/>',
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
    package: '<path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9"/>',
    truck: '<path d="M2.5 6h11v10h-11zM13.5 9h4l3 3.5V16h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
    zap: '<path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    'wifi-off': '<path d="M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.2-2.7M19 13a10 10 0 0 0-2.1-1.6M2 9.5a15 15 0 0 1 4.6-2.8M22 9.5A15 15 0 0 0 11 5.6M12 20h.01"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4.5L3 9M4 13a8 8 0 0 0 14.5 4.5L21 15"/><path d="M3 4v5h5M21 20v-5h-5"/>',
    message: '<path d="M4 5h16v11H9l-5 4z"/>',
    send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
    map: '<path d="m9 4-6 2.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 7.5 4.5 9 8 12 8zM12 8s1.5-5 4.5-3.5S15 8 12 8z"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    euro: '<path d="M18 6.5A7 7 0 1 0 18 17.5M4 10h10M4 14h10"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    play: '<path d="M7 4v16l13-8z"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
    dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19 13 11"/>',
    building: '<path d="M4 21V4h11v17M15 9h5v12M8 8h3M8 12h3M8 16h3M3 21h18"/>',
    wallet: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H18v4"/><path d="M4 6.5V18a2 2 0 0 0 2 2h14V8H6.5A2.5 2.5 0 0 1 4 6.5z"/><circle cx="16" cy="14" r="1.3"/>',
    bank: '<path d="M3 9 12 4l9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
    apple: '<path d="M16 3c.3 1.6-.9 3.4-2.6 3.5C13.1 5 14.4 3.3 16 3zM12.5 7.5c1.2 0 2-.8 3.5-.8 1.2 0 2.6.7 3.4 2-3 1.7-2.5 6 .6 7.2-.6 1.6-1.9 4.1-3.6 4.1-1.4 0-1.8-.8-3.4-.8s-2.1.8-3.4.8c-2 0-4.6-4.3-4.6-8.3 0-3 2-4.9 3.9-4.9 1.4 0 2.4.7 3.6.7z"/>',
    command: '<path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z"/>',
    enter: '<path d="M20 5v7a3 3 0 0 1-3 3H5M9 11l-4 4 4 4"/>'
  };
  var ICONS = Object.keys(P);

  function sprite() {
    if (!D || D.getElementById('lumen-icons')) return;
    var s = '<svg xmlns="' + NS + '" id="lumen-icons" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>';
    ICONS.forEach(function (k) { s += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + P[k] + '</symbol>'; });
    s += '</defs></svg>';
    var host = D.body || D.documentElement;
    host.insertAdjacentHTML('afterbegin', s);
  }
  function icon(name, cls) { return '<svg class="i' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }

  /* ---------------- Formattazione ---------------- */
  var digits = function (v) { return String(v || '').replace(/\D+/g, ''); };
  function cardBrand(num) {
    var n = digits(num);
    if (/^4/.test(n)) return 'visa';
    if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(n)) return 'mastercard';
    if (/^3[47]/.test(n)) return 'amex';
    if (/^(5018|5020|5038|6304|6759|676[1-3])/.test(n)) return 'maestro';
    return '';
  }
  function luhn(num) {
    var n = digits(num), sum = 0, alt = false;
    if (n.length < 12) return false;
    for (var i = n.length - 1; i >= 0; i--) { var d = +n[i]; if (alt) { d *= 2; if (d > 9) d -= 9; } sum += d; alt = !alt; }
    return sum % 10 === 0;
  }
  var format = {
    card: function (v) {
      var n = digits(v), b = cardBrand(n);
      if (b === 'amex') { n = n.slice(0, 15); return [n.slice(0, 4), n.slice(4, 10), n.slice(10)].filter(Boolean).join(' '); }
      n = n.slice(0, 19); return n.replace(/(\d{4})(?=\d)/g, '$1 ');
    },
    expiry: function (v) { var n = digits(v).slice(0, 4); if (n.length === 1 && +n > 1) n = '0' + n; return n.length > 2 ? n.slice(0, 2) + '/' + n.slice(2) : n; },
    cvc: function (v) { return digits(v).slice(0, 4); },
    /* Importo all'italiana: punto per le migliaia, virgola per i decimali (al massimo 2). */
    amount: function (v, dec) {
      dec = dec == null ? 2 : dec;
      var s = String(v || '').replace(/[^\d,]/g, ''), i = s.indexOf(',');
      var int = (i < 0 ? s : s.slice(0, i)).replace(/^0+(?=\d)/, ''), frac = i < 0 ? null : s.slice(i + 1).replace(/,/g, '').slice(0, dec);
      int = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      return frac === null ? int : (int || '0') + ',' + frac;
    },
    percent: function (v) { var a = format.amount(v, 1); var n = parseFloat(a.replace(/\./g, '').replace(',', '.')); return n > 100 ? '100' : a; },
    phone: function (v) { var n = digits(v).slice(0, 11); return [n.slice(0, 3), n.slice(3, 6), n.slice(6)].filter(Boolean).join(' '); },
    iban: function (v) { return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 34).replace(/(.{4})(?=.)/g, '$1 '); },
    cf: function (v) { return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16); },
    vat: function (v) { return digits(v).slice(0, 11); },
    cap: function (v) { return digits(v).slice(0, 5); },
    date: function (v) { var n = digits(v).slice(0, 8); return n.replace(/^(\d{2})(\d)/, '$1/$2').replace(/^(\d{2}\/\d{2})(\d)/, '$1/$2'); },
    time: function (v) { var n = digits(v).slice(0, 4); return n.length > 2 ? n.slice(0, 2) + ':' + n.slice(2) : n; },
    euro: function (n) { return '€ ' + Number(n).toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); },
    number: function (n, d) { return Number(n).toLocaleString('it-IT', { maximumFractionDigits: d == null ? 0 : d }); },
    compact: function (n) { return n >= 1e6 ? format.number(n / 1e6, 1) + ' Mln' : n >= 1e4 ? format.number(n / 1e3, 1) + 'k' : format.number(n); }
  };
  var check = {
    card: function (v) { return luhn(v); },
    expiry: function (v) { var m = /^(\d{2})\/(\d{2})$/.exec(v || ''); if (!m || +m[1] < 1 || +m[1] > 12) return false; var now = new Date(), y = 2000 + +m[2]; return y > now.getFullYear() || (y === now.getFullYear() && +m[1] >= now.getMonth() + 1); },
    iban: function (v) {
      var s = String(v || '').replace(/\s+/g, '').toUpperCase(); if (s.length < 15) return false;
      s = s.slice(4) + s.slice(0, 4); var r = 0;
      for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i), x = c >= 65 ? String(c - 55) : s[i]; for (var j = 0; j < x.length; j++) r = (r * 10 + +x[j]) % 97; }
      return r === 1;
    },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v || ''); },
    password: function (v) { v = v || ''; var s = 0; if (v.length >= 8) s++; if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++; if (/\d/.test(v)) s++; if (/[^A-Za-z0-9]/.test(v) || v.length >= 14) s++; return v ? Math.max(1, s) : 0; }
  };

  /* Riposiziona il cursore dopo la formattazione contando le cifre/lettere prima di lui. */
  function applyFormat(el, fn) {
    var pos = el.selectionStart == null ? el.value.length : el.selectionStart;
    var sig = el.value.slice(0, pos).replace(/[^0-9A-Za-z,]/g, '').length;
    var out = fn(el.value);
    if (out === el.value) return;
    el.value = out;
    var i = 0, seen = 0;
    while (i < out.length && seen < sig) { if (/[0-9A-Za-z,]/.test(out[i])) seen++; i++; }
    try { el.setSelectionRange(i, i); } catch (e) { /* input non testuale */ }
  }

  function on(el, ev, fn) { el.addEventListener(ev, fn); }
  function once(el, key) { if (el['__l' + key]) return false; el['__l' + key] = 1; return true; }
  var $$ = function (sel, r) { return Array.prototype.slice.call((r || D).querySelectorAll(sel)); };

  function enhance(root) {
    root = root || D;
    $$('input[data-format]', root).forEach(function (el) {
      if (!once(el, 'f')) return;
      var kind = el.getAttribute('data-format'), fn = format[kind]; if (!fn) return;
      var ctrl = el.closest('.ds-control');
      var upd = function () {
        applyFormat(el, fn);
        if (kind === 'card' && ctrl) {
          var b = ctrl.querySelector('.ds-cardbrand'), br = cardBrand(el.value);
          if (b) { b.textContent = br ? ({ visa: 'Visa', mastercard: 'MC', amex: 'Amex', maestro: 'Maestro' })[br] : '····'; b.classList.toggle('is-known', !!br); }
          var full = digits(el.value).length >= (br === 'amex' ? 15 : 16);
          ctrl.classList.toggle('is-valid', full && luhn(el.value)); ctrl.classList.toggle('is-error', full && !luhn(el.value));
          var pv = D.querySelector('[data-card-preview="num"]'); if (pv) pv.textContent = (format.card(el.value) || '').padEnd(19, '•').replace(/(.{4}) ?/g, '$1 ').trim().slice(0, 19).replace(/[^\d ]/g, '•');
        }
        if (kind === 'expiry' && ctrl) { var ok = el.value.length === 5 && check.expiry(el.value); ctrl.classList.toggle('is-valid', ok); ctrl.classList.toggle('is-error', el.value.length === 5 && !ok); var pe = D.querySelector('[data-card-preview="exp"]'); if (pe) pe.textContent = el.value || 'MM/AA'; }
        if (kind === 'iban' && ctrl) { var full2 = el.value.replace(/\s/g, '').length >= 27; ctrl.classList.toggle('is-valid', full2 && check.iban(el.value)); ctrl.classList.toggle('is-error', full2 && !check.iban(el.value)); }
      };
      on(el, 'input', upd); upd();
    });
    $$('[data-card-preview-name]', root).forEach(function (el) { if (!once(el, 'n')) return; on(el, 'input', function () { var t = D.querySelector('[data-card-preview="name"]'); if (t) t.textContent = el.value || 'Nome sulla carta'; }); });
    // Mostra/nascondi password
    $$('[data-reveal]', root).forEach(function (b) {
      if (!once(b, 'r')) return;
      on(b, 'click', function () {
        var inp = b.closest('.ds-control').querySelector('input'); var show = inp.type === 'password';
        inp.type = show ? 'text' : 'password'; b.setAttribute('aria-pressed', String(show)); b.setAttribute('aria-label', show ? 'Nascondi password' : 'Mostra password');
        b.innerHTML = icon(show ? 'eye-off' : 'eye');
      });
    });
    // Forza della password
    $$('input[data-strength]', root).forEach(function (el) {
      if (!once(el, 's')) return;
      var meter = D.getElementById(el.getAttribute('data-strength')); if (!meter) return;
      var words = ['', 'Debole', 'Discreta', 'Buona', 'Forte'];
      var upd = function () {
        var lv = check.password(el.value); meter.setAttribute('data-level', lv);
        var w = meter.querySelector('.ds-strength__word'); if (w) w.textContent = words[lv] || '';
        $$('[data-rule]', meter.parentNode).forEach(function (li) {
          var r = li.getAttribute('data-rule'), v = el.value;
          var ok = r === 'len' ? v.length >= 8 : r === 'case' ? /[A-Z]/.test(v) && /[a-z]/.test(v) : r === 'num' ? /\d/.test(v) : /[^A-Za-z0-9]/.test(v);
          li.classList.toggle('is-ok', ok); li.querySelector('use').setAttribute('href', ok ? '#i-check' : '#i-minus');
        });
      };
      on(el, 'input', upd); upd();
    });
    // Contatore di caratteri
    $$('[data-count]', root).forEach(function (el) {
      if (!once(el, 'c')) return;
      var out = D.getElementById(el.getAttribute('data-count')), max = +el.getAttribute('maxlength') || +el.getAttribute('data-max') || 0;
      var upd = function () { if (out) { out.textContent = el.value.length + (max ? ' / ' + max : ''); out.classList.toggle('is-over', max && el.value.length > max); } };
      on(el, 'input', upd); upd();
    });
    // Codice a celle: avanza, torna indietro, incolla tutto
    $$('.ds-otp', root).forEach(function (box) {
      if (!once(box, 'o')) return;
      var cells = $$('input', box);
      cells.forEach(function (c, i) {
        on(c, 'input', function () {
          c.value = digits(c.value).slice(-1); c.classList.toggle('is-filled', !!c.value);
          if (c.value && cells[i + 1]) cells[i + 1].focus();
          box.classList.remove('is-error', 'is-ok');
          if (cells.every(function (x) { return x.value; })) box.dispatchEvent(new CustomEvent('complete', { detail: cells.map(function (x) { return x.value; }).join('') }));
        });
        on(c, 'keydown', function (e) { if (e.key === 'Backspace' && !c.value && cells[i - 1]) { cells[i - 1].focus(); cells[i - 1].value = ''; cells[i - 1].classList.remove('is-filled'); } });
        on(c, 'paste', function (e) {
          var t = digits((e.clipboardData || W.clipboardData).getData('text')); if (!t) return; e.preventDefault();
          cells.forEach(function (x, j) { x.value = t[j] || ''; x.classList.toggle('is-filled', !!x.value); });
          (cells[Math.min(t.length, cells.length) - 1] || c).focus();
        });
      });
    });
    // Cursori
    $$('.ds-slider', root).forEach(function (s) {
      if (!once(s, 'sl')) return;
      var ins = $$('input[type=range]', s), bub = $$('.ds-slider__bubble', s), unit = s.getAttribute('data-unit') || '', pre = s.getAttribute('data-prefix') || '';
      var pct = function (el) { var mn = +el.min || 0, mx = +el.max || 100; return (el.value - mn) / (mx - mn) * 100; };
      var upd = function () {
        if (ins.length === 2 && +ins[0].value > +ins[1].value) { var t = ins[0].value; ins[0].value = ins[1].value; ins[1].value = t; }
        var a = ins.length === 2 ? pct(ins[0]) : 0, b = pct(ins[ins.length - 1]);
        s.style.setProperty('--a', a + '%'); s.style.setProperty('--b', b + '%');
        ins.forEach(function (el, i) { if (bub[i]) { var p = pct(el); bub[i].style.left = 'calc(' + p + '% + ' + (11 - p * 0.22) + 'px)'; bub[i].textContent = pre + format.number(el.value) + unit; } });
      };
      ins.forEach(function (el) { on(el, 'input', upd); }); upd();
    });
    // Quantità
    $$('.ds-stepper', root).forEach(function (s) {
      if (!once(s, 'st')) return;
      var out = s.querySelector('output,input'), btn = $$('button', s), mn = +(s.getAttribute('data-min') || 0), mx = +(s.getAttribute('data-max') || 99);
      var set = function (v) { v = Math.max(mn, Math.min(mx, v)); if (out.tagName === 'INPUT') out.value = v; else out.textContent = v; btn[0].disabled = v <= mn; btn[1].disabled = v >= mx; };
      var get = function () { return +(out.value || out.textContent) || 0; };
      on(btn[0], 'click', function () { set(get() - 1); }); on(btn[1], 'click', function () { set(get() + 1); }); set(get());
    });
    // Etichette nel campo
    $$('.ds-tags', root).forEach(function (box) {
      if (!once(box, 'tg')) return;
      var inp = box.querySelector('input');
      var add = function (t) { t = t.trim(); if (!t) return; var s = D.createElement('span'); s.className = 'ds-tag'; s.innerHTML = '<span></span><button type="button" aria-label="Togli">' + icon('x') + '</button>'; s.firstChild.textContent = t; box.insertBefore(s, inp); };
      on(box, 'click', function (e) { var b = e.target.closest('.ds-tag button'); if (b) b.parentNode.remove(); else inp.focus(); });
      on(inp, 'keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ',') && inp.value.trim()) { e.preventDefault(); add(inp.value); inp.value = ''; }
        if (e.key === 'Backspace' && !inp.value) { var last = inp.previousElementSibling; if (last && last.classList.contains('ds-tag')) last.remove(); }
      });
    });
    // Scelte a pressione: chip, gruppi di bottoni, giorni, voti
    $$('[data-toggle-group]', root).forEach(function (g) {
      if (!once(g, 'tgl')) return;
      var multi = g.getAttribute('data-toggle-group') === 'multi';
      on(g, 'click', function (e) {
        var b = e.target.closest('[aria-pressed]'); if (!b || !g.contains(b)) return;
        if (multi) { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); return; }
        $$('[aria-pressed]', g).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      });
    });
    $$('[role=tablist]', root).forEach(function (g) {
      if (!once(g, 'tab')) return;
      on(g, 'click', function (e) { var b = e.target.closest('[role=tab]'); if (!b) return; $$('[role=tab]', g).forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); });
    });
    $$('.ds-rating[data-rate]', root).forEach(function (r) {
      if (!once(r, 'rt')) return;
      var bs = $$('button', r), out = r.parentNode.querySelector('.ds-rating__value');
      bs.forEach(function (b, i) {
        on(b, 'click', function () { bs.forEach(function (x, j) { x.classList.toggle('is-on', j <= i); x.setAttribute('aria-checked', String(j === i)); }); if (out) out.textContent = (i + 1) + ',0'; });
      });
    });
    $$('.ds-drop', root).forEach(function (d) {
      if (!once(d, 'dr')) return;
      ['dragenter', 'dragover'].forEach(function (ev) { on(d, ev, function (e) { e.preventDefault(); d.classList.add('is-over'); }); });
      ['dragleave', 'drop'].forEach(function (ev) { on(d, ev, function (e) { e.preventDefault(); d.classList.remove('is-over'); }); });
    });
  }

  /* ---------------- Grafici (SVG, colori dal tema) ---------------- */
  function el(tag, attrs, parent) {
    var n = D.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n); return n;
  }
  function svg(host, w, h) { host.innerHTML = ''; return el('svg', { viewBox: '0 0 ' + w + ' ' + h, role: 'img' }, host); }
  var col = function (c) { return typeof c === 'number' ? 'var(--chart-' + c + ')' : (c || 'var(--chart-1)'); };
  function niceMax(v) { var p = Math.pow(10, Math.floor(Math.log10(v || 1))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
  function smooth(pts) {
    if (pts.length < 3) return 'M' + pts.map(function (p) { return p.join(','); }).join('L');
    var d = 'M' + pts[0][0] + ',' + pts[0][1];
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2, t = 0.18;
      d += 'C' + (p1[0] + (p2[0] - p0[0]) * t) + ',' + (p1[1] + (p2[1] - p0[1]) * t) + ' ' + (p2[0] - (p3[0] - p1[0]) * t) + ',' + (p2[1] - (p3[1] - p1[1]) * t) + ' ' + p2[0] + ',' + p2[1];
    }
    return d;
  }
  function axisY(s, o, max, ticks, fmt) {
    for (var i = 0; i <= ticks; i++) {
      var v = max / ticks * i, y = o.t + o.h - o.h * (v / max);
      el('line', { x1: o.l, x2: o.l + o.w, y1: y, y2: y, class: 'c-grid' }, s);
      el('text', { x: o.l - 8, y: y + 4, 'text-anchor': 'end', class: 'c-axis' }, s).textContent = (fmt || format.compact)(v);
    }
  }
  var chart = {
    /* Linee e aree. opt: {labels, series:[{data, color, area, dash, name}], height, max, ticks, format, marker:true|index} */
    line: function (host, o) {
      var W0 = o.width || (host.clientWidth > 200 ? Math.round(host.clientWidth) : 600), H0 = o.height || 240, m = { l: 44, r: 12, t: 12, b: 28 }, s = svg(host, W0, H0);
      var g = { l: m.l, t: m.t, w: W0 - m.l - m.r, h: H0 - m.t - m.b };
      var all = []; o.series.forEach(function (se) { all = all.concat(se.data); });
      var max = o.max || niceMax(Math.max.apply(null, all)), n = o.labels.length, ticks = o.ticks || 4;
      axisY(s, g, max, ticks, o.format);
      var step = Math.max(1, Math.ceil(n / (o.xTicks || 7)));
      o.labels.forEach(function (lb, i) { if (i % step === 0 || i === n - 1) el('text', { x: g.l + g.w * i / (n - 1), y: H0 - 8, 'text-anchor': i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle', class: 'c-axis' }, s).textContent = lb; });
      o.series.forEach(function (se) {
        var pts = se.data.map(function (v, i) { return [+(g.l + g.w * i / (n - 1)).toFixed(1), +(g.t + g.h - g.h * v / max).toFixed(1)]; });
        var d = o.curve === false ? 'M' + pts.map(function (p) { return p.join(','); }).join('L') : smooth(pts);
        var st = '--c:' + col(se.color);
        if (se.area) el('path', { d: d + 'L' + pts[pts.length - 1][0] + ',' + (g.t + g.h) + 'L' + pts[0][0] + ',' + (g.t + g.h) + 'Z', class: 'c-area', style: st }, s);
        el('path', { d: d, class: 'c-line' + (se.dash ? ' c-line--dash' : ''), style: st }, s);
        var mk = o.marker === true ? pts.length - 1 : o.marker;
        if (mk != null && !se.dash) { var p = pts[mk]; if (o.cursor) el('line', { x1: p[0], x2: p[0], y1: g.t, y2: g.t + g.h, class: 'c-cursor' }, s); el('circle', { cx: p[0], cy: p[1], r: 5, class: 'c-dot', style: st }, s); }
      });
      return s;
    },
    /* Barre verticali: semplici, raggruppate o impilate. opt: {labels, series:[{data,color}], stacked, highlight} */
    bar: function (host, o) {
      var W0 = o.width || (host.clientWidth > 200 ? Math.round(host.clientWidth) : 600), H0 = o.height || 240, m = { l: 44, r: 8, t: 12, b: 28 }, s = svg(host, W0, H0);
      var g = { l: m.l, t: m.t, w: W0 - m.l - m.r, h: H0 - m.t - m.b }, n = o.labels.length, k = o.series.length;
      var tot = o.labels.map(function (_, i) { return o.series.reduce(function (a, se) { return a + se.data[i]; }, 0); });
      var max = o.max || niceMax(o.stacked ? Math.max.apply(null, tot) : Math.max.apply(null, o.series.map(function (se) { return Math.max.apply(null, se.data); })));
      axisY(s, g, max, o.ticks || 4, o.format);
      var slot = g.w / n, bw = o.stacked || k === 1 ? Math.min(36, slot * 0.56) : Math.min(18, slot * 0.7 / k), r = Math.min(6, bw / 2.5);
      o.labels.forEach(function (lb, i) {
        var x0 = g.l + slot * i + slot / 2, acc = 0;
        el('text', { x: x0, y: H0 - 8, 'text-anchor': 'middle', class: 'c-axis' }, s).textContent = lb;
        o.series.forEach(function (se, j) {
          var v = se.data[i], h = g.h * v / max, x, y;
          if (o.stacked) { x = x0 - bw / 2; y = g.t + g.h - h - g.h * acc / max; acc += v; }
          else { x = x0 - (bw * k + 3 * (k - 1)) / 2 + j * (bw + 3); y = g.t + g.h - h; }
          var top = o.stacked ? j === k - 1 : true, soft = o.highlight != null && o.highlight !== i;
          el('path', { d: barPath(x, y, bw, h, top ? r : 0), class: soft ? 'c-bar c-bar--soft' : 'c-bar', style: '--c:' + col(se.color) }, s);
        });
      });
      return s;
    },
    /* Ciambella. opt: {data:[{name,value,color}], value, label, thickness} */
    donut: function (host, o) {
      var S = 220, R = 96, th = o.thickness || 26, s = svg(host, S, S), c = S / 2, tot = o.data.reduce(function (a, d) { return a + d.value; }, 0), a0 = -Math.PI / 2, gap = 0.025;
      o.data.forEach(function (d) {
        var a1 = a0 + Math.PI * 2 * d.value / tot;
        el('path', { d: arcPath(c, c, R - th / 2, a0 + gap / 2, a1 - gap / 2), class: 'c-arc', 'stroke-width': th, 'stroke-linecap': 'butt', style: '--c:' + col(d.color) }, s);
        a0 = a1;
      });
      if (o.value != null) { el('text', { x: c, y: c + 4, 'text-anchor': 'middle', class: 'c-label', style: 'font-size:30px;font-weight:800' }, s).textContent = o.value; }
      if (o.label) el('text', { x: c, y: c + 26, 'text-anchor': 'middle', class: 'c-label c-label--muted', style: 'font-size:12px' }, s).textContent = o.label;
      return s;
    },
    /* Lancetta a semicerchio. opt: {value, max, label, color, zones:true} */
    gauge: function (host, o) {
      var Wd = 240, Ht = 140, s = svg(host, Wd, Ht), cx = Wd / 2, cy = 120, R = 96, th = 18, p = Math.max(0, Math.min(1, o.value / (o.max || 100)));
      el('path', { d: arcPath(cx, cy, R, Math.PI, Math.PI * 2), class: 'c-track', 'stroke-width': th, 'stroke-linecap': 'round' }, s);
      el('path', { d: arcPath(cx, cy, R, Math.PI, Math.PI * (1 + p)), class: 'c-arc', 'stroke-width': th, style: '--c:' + col(o.color || 'var(--primary-text)') }, s);
      el('text', { x: cx, y: cy - 14, 'text-anchor': 'middle', class: 'c-label', style: 'font-size:34px;font-weight:800' }, s).textContent = o.text || o.value;
      if (o.label) el('text', { x: cx, y: cy + 10, 'text-anchor': 'middle', class: 'c-label c-label--muted' }, s).textContent = o.label;
      return s;
    },
    /* Linea minima per i numeri. */
    spark: function (host, data, color, area) {
      var Wd = 96, Ht = 36, s = svg(host, Wd, Ht), mx = Math.max.apply(null, data), mn = Math.min.apply(null, data), n = data.length;
      var pts = data.map(function (v, i) { return [+(2 + (Wd - 4) * i / (n - 1)).toFixed(1), +(4 + (Ht - 8) * (1 - (v - mn) / ((mx - mn) || 1))).toFixed(1)]; });
      var d = smooth(pts), st = '--c:' + col(color || 1);
      if (area !== false) el('path', { d: d + 'L' + (Wd - 2) + ',' + Ht + 'L2,' + Ht + 'Z', class: 'c-area', style: st }, s);
      el('path', { d: d, class: 'c-line', style: st, 'stroke-width': 2 }, s);
      var p = pts[n - 1]; el('circle', { cx: p[0], cy: p[1], r: 3, class: 'c-dot', style: st, 'stroke-width': 1.5 }, s);
      host.parentNode && host.parentNode.closest && host.closest('.ds-chart--brand');
      return s;
    },
    /* Ragnatela. opt: {axes:[...], series:[{data(0..1), color}]} */
    radar: function (host, o) {
      var S = 280, s = svg(host, S, S), c = S / 2, R = 96, n = o.axes.length;
      var pt = function (i, r) { var a = -Math.PI / 2 + Math.PI * 2 * i / n; return [c + Math.cos(a) * R * r, c + Math.sin(a) * R * r]; };
      [0.25, 0.5, 0.75, 1].forEach(function (r) { el('polygon', { points: o.axes.map(function (_, i) { return pt(i, r).join(','); }).join(' '), class: 'c-web' }, s); });
      o.axes.forEach(function (lb, i) { var p = pt(i, 1), q = pt(i, 1.22); el('line', { x1: c, y1: c, x2: p[0], y2: p[1], class: 'c-web' }, s); el('text', { x: q[0], y: q[1] + 4, 'text-anchor': Math.abs(q[0] - c) < 4 ? 'middle' : q[0] < c ? 'end' : 'start', class: 'c-axis' }, s).textContent = lb; });
      o.series.forEach(function (se) { el('polygon', { points: se.data.map(function (v, i) { return pt(i, v).join(','); }).join(' '), class: 'c-shape', style: '--c:' + col(se.color) }, s); });
      return s;
    },
    /* Dispersione e bolle. opt: {series:[{points:[[x,y,r?]], color}], xMax, yMax, xLabel, yLabel} */
    scatter: function (host, o) {
      var W0 = o.width || (host.clientWidth > 200 ? Math.round(host.clientWidth) : 600), H0 = o.height || 260, m = { l: 44, r: 16, t: 12, b: 32 }, s = svg(host, W0, H0), g = { l: m.l, t: m.t, w: W0 - m.l - m.r, h: H0 - m.t - m.b };
      axisY(s, g, o.yMax, 4, o.format);
      for (var i = 0; i <= 5; i++) el('text', { x: g.l + g.w * i / 5, y: H0 - 12, 'text-anchor': i === 0 ? 'start' : i === 5 ? 'end' : 'middle', class: 'c-axis' }, s).textContent = format.compact(o.xMax * i / 5);
      if (o.xLabel) el('text', { x: g.l + g.w, y: H0, 'text-anchor': 'end', class: 'c-axis' }, s).textContent = o.xLabel;
      o.series.forEach(function (se) { se.points.forEach(function (p) { el('circle', { cx: g.l + g.w * p[0] / o.xMax, cy: g.t + g.h - g.h * p[1] / o.yMax, r: p[2] || 5, class: 'c-bubble', style: '--c:' + col(se.color) }, s); }); });
      return s;
    },
    /* Imbuto: passi di un percorso con il tasso di passaggio. opt: {steps:[{name,value}]} */
    funnel: function (host, o) {
      var W0 = host.clientWidth > 200 ? Math.round(host.clientWidth) : 600, rowH = 46, gap = 8, n = o.steps.length, H0 = n * (rowH + gap), s = svg(host, W0, H0), max = o.steps[0].value, lw = 200;
      o.steps.forEach(function (st, i) {
        var w = (W0 - lw - 70) * st.value / max, x = lw + ((W0 - lw - 70) - w) / 2, y = i * (rowH + gap);
        el('text', { x: 0, y: y + rowH / 2 + 4, class: 'c-label c-label--muted' }, s).textContent = st.name;
        el('rect', { x: x, y: y, width: Math.max(w, 4), height: rowH, rx: 10, class: 'c-bar', style: '--c:' + col(i === n - 1 ? 1 : 'var(--chart-seq-' + Math.max(2, 5 - i) + ')') }, s);
        el('text', { x: lw - 16, y: y + rowH / 2 + 4, 'text-anchor': 'end', class: 'c-label' }, s).textContent = format.number(st.value);
        el('text', { x: W0, y: y + rowH / 2 + 4, 'text-anchor': 'end', class: 'c-label c-label--muted' }, s).textContent = i ? format.number(st.value / o.steps[i - 1].value * 100, 0) + '%' : '100%';
      });
      return s;
    },
    /* Mappa di calore a celle (HTML): values 0..5. */
    heat: function (host, values) { host.innerHTML = values.map(function (v) { return '<i data-v="' + v + '"></i>'; }).join(''); }
  };
  function barPath(x, y, w, h, r) { if (h <= 0) return ''; r = Math.min(r, h); return 'M' + x + ',' + (y + h) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h) + 'Z'; }
  function arcPath(cx, cy, r, a0, a1) {
    var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    return 'M' + x0.toFixed(2) + ',' + y0.toFixed(2) + 'A' + r + ',' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + x1.toFixed(2) + ',' + y1.toFixed(2);
  }

  /* Ricolora un contenitore (o la pagina) partendo da un primario: usa il generatore. */
  function recolor(primary, opts) {
    opts = opts || {};
    if (!W.__lumenPalette) return null;
    var pal = W.__lumenPalette, r = pal.generate({ primary: primary }), target = opts.target || D.documentElement;
    var mode = opts.mode || (target.closest && target.closest('[data-theme]') ? target.closest('[data-theme]').getAttribute('data-theme') : 'dark');
    var decls = pal.themeDecls(r, mode === 'light' ? 'light' : 'dark', '');
    decls.split('\n').forEach(function (line) { var m = /^\s*(--[\w-]+):\s*(.+);\s*$/.exec(line); if (m) target.style.setProperty(m[1], m[2]); });
    return r;
  }

  var booted = false;
  function boot(root) { sprite(); enhance(root || D); booted = true; }
  if (D) { if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { boot(); }); else boot(); }

  W.Lumen = { version: '2.0.0', boot: boot, enhance: enhance, icon: icon, icons: ICONS, format: format, check: check, cardBrand: cardBrand, chart: chart, recolor: recolor, get palette() { return W.__lumenPalette; } };
})(window);

/* ===== Lumen · Tab in vetro: la pillola scivola da una scheda all'altra ===== */
(function () {
  if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
  var SEL = ".ds-utab, .ds-tab", last = new WeakMap();
  function keep(list) { var s = list && list.querySelector('[aria-selected="true"]'); if (s) { var r = s.getBoundingClientRect(); last.set(list, { l: r.left, w: r.width }); } }
  function moved(tab) {
    var list = tab.parentElement; if (!list || tab.getAttribute("aria-selected") !== "true") return;
    var prev = last.get(list), r = tab.getBoundingClientRect();
    var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prev && r.width && !calm && Math.abs(prev.l - r.left) > 1) {
      tab.style.setProperty("--tg-dx", (prev.l - r.left) + "px");
      tab.style.setProperty("--tg-sx", (prev.w / r.width).toFixed(3));
      tab.classList.remove("is-tg-move"); void tab.offsetWidth; tab.classList.add("is-tg-move");
    }
    last.set(list, { l: r.left, w: r.width });
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { var t = m.target; if (t.matches && t.matches(SEL)) moved(t); }); })
    .observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["aria-selected"] });
  function grab(e) { var t = e.target && e.target.closest && e.target.closest(SEL); if (t) keep(t.parentElement); }
  document.addEventListener("pointerdown", grab, true);
  document.addEventListener("keydown", function () { var t = document.activeElement; if (t && t.matches && t.matches(SEL)) keep(t.parentElement); }, true);
  if (window.Lumen) window.Lumen.tabGlass = { variant: "B", note: "Pillola di vetro con luce del primario che scorre lenta" };
})();
