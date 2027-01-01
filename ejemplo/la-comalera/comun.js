// Datos y funciones de la app (número de WhatsApp del negocio)
const APPCITO = { num: '50379854224', numTxt: '+503 7985-4224' };
function wa(texto) { return 'https://wa.me/' + APPCITO.num + '?text=' + encodeURIComponent(texto); }
function usd(n) { return '$' + n.toFixed(2); }
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function hoyLocal() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function fechaLarga(d) { return DIAS[d.getDay()] + ' ' + d.getDate() + ' de ' + MESES[d.getMonth()]; }
