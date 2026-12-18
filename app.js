{
// ---------- Fiscal parameters (approximate, to be confirmed with the commercialista) ----------
const TAX = {
  forfLimit: 85000, forfHardLimit: 100000, coeff: 0.86, // ATECO 41-43 construction
  forfRate: 0.15, forfStartRate: 0.05,
  inpsRate: 0.24, inpsMin: 18555, inpsForfCut: 0.35,     // Gestione artigiani, approx.
  irpef: [[28000, 0.23], [50000, 0.33], [Infinity, 0.43]]
};
// Share of a cost that lowers income (ded) and share of its VAT that is recoverable (iva), regime ordinario
const CATS = {
  mat:  { ded: 1,   iva: 1 },
  tool: { ded: 1,   iva: 1 },
  van:  { ded: 1,   iva: 1 },
  car:  { ded: 0.2, iva: 0.4 },
  tel:  { ded: 0.8, iva: 0.5 },
  sub:  { ded: 1,   iva: 1 },
  oth:  { ded: 1,   iva: 1 }
};

// ---------- Header engravings (public domain, The Met Open Access) ----------
const MET = ' · The Met';
const PLATES = {
  home: { src: 'img/colosseo.jpg', cap: 'G.B. Piranesi, Colosseo, 1776' + MET, pos: '50% 40%' },
  movs: { src: 'img/apollo.jpg', cap: 'Marcantonio Raimondi, Apollo del Belvedere, 1520 ca.' + MET, pos: '60% 30%' },
  quo: { src: 'img/piazza-popolo.jpg', cap: 'G.B. Piranesi, Piazza del Popolo, 1750 ca.' + MET, pos: '35% 35%' },
  sim: { src: 'img/laocoonte.jpg', cap: 'Marco Dente, Laocoonte, XVI sec.' + MET, pos: '40% 25%' },
  set: { src: 'img/pantheon.jpg', cap: 'G.B. Piranesi, Pantheon, 1761 ca.' + MET, pos: '40% 30%' }
};

// ---------- Texts ----------
const T = {
  it: {
    tabQuo: 'Preventivi',
    qTitle: 'Preventivi', qOpen: 'Aperti (bozza o inviati)', qWon: 'Accettati', qToBill: 'Da fatturare',
    qEmpty: 'Nessun preventivo. Tocca + per crearne uno.', qBack: '‹ Preventivi',
    st: { draft: 'Bozza', sent: 'Inviato', ok: 'Accettato', no: 'Rifiutato' },
    client: 'Cliente', clientAddr: 'Indirizzo cliente', clientType: 'Tipo di cliente',
    ctypes: { priv: 'Privato (casa)', imp: 'Impresa edile (subappalto)', alt: 'Altro' },
    jobTitle: 'Lavori', validity: 'Validità (giorni)', items: 'Voci', addItem: '+ Aggiungi voce',
    iDesc: 'Descrizione', iQty: 'Quantità', iUnit: 'Unità', iPrice: 'Prezzo unitario (€)', iKind: 'Tipo',
    kinds: { lab: 'Lavoro', mat: 'Materiale' }, qVat: 'IVA del preventivo',
    qVats: { '10': '10% – ristrutturazione casa', '22': '22%', '4': '4%', rc: 'Reverse charge (subappalto)', forf: 'Senza IVA (forfettario)' },
    deposit: 'Acconto all\'accettazione (%)', matCost: 'Costo materiali previsto (€)', notes: 'Note per il cliente',
    qNet: 'Imponibile', qVatAmt: 'IVA', qTot: 'Totale', qMargin: 'Guadagno stimato', qMarginNote: 'imponibile meno materiali previsti',
    labour: 'di cui lavoro', materials: 'di cui materiali',
    preview: 'Vedi / Stampa PDF', duplicate: 'Duplica', billDep: 'Fattura acconto', billRest: 'Fattura saldo',
    billed: 'Già fatturato: {x}', billedNote: 'Crea l\'entrata nei Movimenti. La fattura elettronica va emessa comunque con il programma del commercialista.',
    actual: 'Spese reali registrate su questo cantiere: {x}', print: 'Stampa o salva PDF', share: 'Condividi testo', close: 'Chiudi',
    copied: 'Testo copiato', billCreated: 'Entrata creata in Movimenti', needItems: 'Aggiungi almeno una voce',
    regime: 'Regime attuale', biz: 'Dati dell\'impresa (per i preventivi)', bizName: 'Nome o ragione sociale', bizAddr: 'Indirizzo',
    bizPiva: 'Partita IVA', bizTel: 'Telefono', bizMail: 'Email',
    tabHome: 'Riepilogo', tabMovs: 'Movimenti', tabSim: 'Regime', tabSet: 'Impostazioni',
    betterIs: 'Quest\'anno ti conviene', forf: 'Forfettario', ord: 'Ordinario',
    moreInPocket: 'ti restano circa {x} in più', inPocket: 'In tasca',
    notAllowed: 'Sopra 85.000 € il forfettario non è possibile dal prossimo anno.',
    income: 'Entrate', expenses: 'Spese', vatIn: 'IVA sugli acquisti', withheld: 'Ritenute subite',
    limit: 'Limite forfettario', limitLeft: 'mancano {x}', limitOver: 'superato di {x}',
    sites: 'Per cantiere', noSite: 'Generale',
    all: 'Tutti', ins: 'Entrate', outs: 'Spese',
    empty: 'Nessun movimento. Tocca + per aggiungere uno scontrino o una fattura.',
    newMov: 'Nuovo movimento', newQuo: 'Nuovo preventivo', editMov: 'Modifica movimento',
    type: 'Tipo', tIn: 'Entrata', tOut: 'Spesa',
    date: 'Data', desc: 'Descrizione', site: 'Cantiere', net: 'Importo senza IVA (€)', vat: 'IVA',
    vatRc: 'Reverse charge / esente', cat: 'Categoria', wh: 'Ritenuta bonifico (bonus edilizi)',
    whNone: 'Nessuna', photo: 'Foto scontrino o fattura', takePhoto: 'Scatta o scegli foto', changePhoto: 'Cambia foto', save: 'Salva', del: 'Elimina', cancel: 'Annulla',
    cats: { mat: 'Materiali', tool: 'Attrezzi', van: 'Furgone', car: 'Auto (20%)', tel: 'Telefono (80%)', sub: 'Subappalti', oth: 'Altro' },
    simTitle: 'Forfettario o ordinario?', simNote: 'Valori presi dai movimenti dell\'anno. Puoi cambiarli per fare prove.',
    rev: 'Fatturato senza IVA (€)', costs: 'Spese senza IVA (€)', costsVat: 'IVA pagata sulle spese (€)',
    taxable: 'Reddito imponibile', inps: 'Contributi INPS', tax: 'Imposta (IRPEF o sostitutiva)',
    lostVat: 'IVA non recuperata', costsRow: 'Spese', left: 'Ti resta', totalTax: 'Tasse + contributi',
    simFoot: 'Stima semplificata: niente detrazioni personali, addizionali regionali e comunali come percentuale unica. Confermare sempre con il commercialista.',
    lang: 'Lingua', startYear: 'Anno di apertura partita IVA', inpsCut: 'Riduzione INPS 35% (solo forfettario)',
    addiz: 'Addizionali regionali e comunali (%)', export: 'Esporta CSV per il commercialista',
    sample: 'Carica dati di esempio', wipe: 'Cancella tutti i dati', wipeAsk: 'Tocca di nuovo per confermare',
    sampleBanner: 'Questi sono dati di esempio. Cancellali in Impostazioni quando inizi.',
    saved: 'Salvato', deleted: 'Eliminato', install: 'Per installarla: menu del browser → "Aggiungi a schermata Home".',
    dataLocal: 'I dati restano solo su questo telefono. Esporta il CSV ogni tanto come copia.'
  },
  es: {
    tabQuo: 'Presupuestos',
    qTitle: 'Presupuestos', qOpen: 'Abiertos (borrador o enviados)', qWon: 'Aceptados', qToBill: 'Por facturar',
    qEmpty: 'No hay presupuestos. Toca + para crear uno.', qBack: '‹ Presupuestos',
    st: { draft: 'Borrador', sent: 'Enviado', ok: 'Aceptado', no: 'Rechazado' },
    client: 'Cliente', clientAddr: 'Dirección del cliente', clientType: 'Tipo de cliente',
    ctypes: { priv: 'Particular (vivienda)', imp: 'Empresa de construcción (subcontrato)', alt: 'Otro' },
    jobTitle: 'Trabajos', validity: 'Validez (días)', items: 'Partidas', addItem: '+ Agregar partida',
    iDesc: 'Descripción', iQty: 'Cantidad', iUnit: 'Unidad', iPrice: 'Precio unitario (€)', iKind: 'Tipo',
    kinds: { lab: 'Mano de obra', mat: 'Material' }, qVat: 'IVA del presupuesto',
    qVats: { '10': '10% – remodelación de vivienda', '22': '22%', '4': '4%', rc: 'Reverse charge (subcontrato)', forf: 'Sin IVA (forfettario)' },
    deposit: 'Adelanto al aceptar (%)', matCost: 'Costo previsto de materiales (€)', notes: 'Notas para el cliente',
    qNet: 'Base imponible', qVatAmt: 'IVA', qTot: 'Total', qMargin: 'Ganancia estimada', qMarginNote: 'base imponible menos materiales previstos',
    labour: 'mano de obra', materials: 'materiales',
    preview: 'Ver / Imprimir PDF', duplicate: 'Duplicar', billDep: 'Facturar adelanto', billRest: 'Facturar saldo',
    billed: 'Ya facturado: {x}', billedNote: 'Crea el ingreso en Movimientos. La factura electrónica igual se emite con el programa del commercialista.',
    actual: 'Gastos reales registrados en esta obra: {x}', print: 'Imprimir o guardar PDF', share: 'Compartir texto', close: 'Cerrar',
    copied: 'Texto copiado', billCreated: 'Ingreso creado en Movimientos', needItems: 'Agrega al menos una partida',
    regime: 'Régimen actual', biz: 'Datos de la empresa (para los presupuestos)', bizName: 'Nombre o razón social', bizAddr: 'Dirección',
    bizPiva: 'Partita IVA', bizTel: 'Teléfono', bizMail: 'Email',
    tabHome: 'Resumen', tabMovs: 'Movimientos', tabSim: 'Régimen', tabSet: 'Ajustes',
    betterIs: 'Este año te conviene', forf: 'Forfettario', ord: 'Ordinario',
    moreInPocket: 'te quedan unos {x} más', inPocket: 'En el bolsillo',
    notAllowed: 'Por encima de 85.000 € no puede seguir en forfettario el próximo año.',
    income: 'Ingresos', expenses: 'Gastos', vatIn: 'IVA de las compras', withheld: 'Retenciones',
    limit: 'Límite forfettario', limitLeft: 'faltan {x}', limitOver: 'superado por {x}',
    sites: 'Por obra', noSite: 'General',
    all: 'Todos', ins: 'Ingresos', outs: 'Gastos',
    empty: 'No hay movimientos. Toca + para agregar un ticket o una factura.',
    newMov: 'Nuevo movimiento', newQuo: 'Nuevo presupuesto', editMov: 'Editar movimiento',
    type: 'Tipo', tIn: 'Ingreso', tOut: 'Gasto',
    date: 'Fecha', desc: 'Descripción', site: 'Obra', net: 'Importe sin IVA (€)', vat: 'IVA',
    vatRc: 'Reverse charge / exento', cat: 'Categoría', wh: 'Retención del banco (bonos de obra)',
    whNone: 'Ninguna', photo: 'Foto del ticket o factura', takePhoto: 'Tomar o elegir foto', changePhoto: 'Cambiar foto', save: 'Guardar', del: 'Eliminar', cancel: 'Cancelar',
    cats: { mat: 'Materiales', tool: 'Herramientas', van: 'Furgoneta', car: 'Auto (20%)', tel: 'Teléfono (80%)', sub: 'Subcontratos', oth: 'Otros' },
    simTitle: '¿Forfettario u ordinario?', simNote: 'Valores tomados de los movimientos del año. Puedes cambiarlos para hacer pruebas.',
    rev: 'Facturado sin IVA (€)', costs: 'Gastos sin IVA (€)', costsVat: 'IVA pagado en gastos (€)',
    taxable: 'Renta imponible', inps: 'Aportes INPS', tax: 'Impuesto (IRPEF o sustitutivo)',
    lostVat: 'IVA no recuperado', costsRow: 'Gastos', left: 'Te queda', totalTax: 'Impuestos + aportes',
    simFoot: 'Cálculo simplificado: sin deducciones personales y con los recargos regional y municipal como un solo porcentaje. Confirmar siempre con el commercialista.',
    lang: 'Idioma', startYear: 'Año en que abrió la partita IVA', inpsCut: 'Rebaja INPS 35% (solo forfettario)',
    addiz: 'Recargos regional y municipal (%)', export: 'Exportar CSV para el commercialista',
    sample: 'Cargar datos de ejemplo', wipe: 'Borrar todos los datos', wipeAsk: 'Toca otra vez para confirmar',
    sampleBanner: 'Estos son datos de ejemplo. Bórralos en Ajustes cuando empieces.',
    saved: 'Guardado', deleted: 'Eliminado', install: 'Para instalarla: menú del navegador → "Agregar a pantalla de inicio".',
    dataLocal: 'Los datos quedan solo en este teléfono. Exporta el CSV de vez en cuando como copia.'
  }
};

// ---------- Settings ----------
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const thisYear = new Date().getFullYear();
let S = { lang: 'it', startYear: thisYear - 6, inpsCut: false, addiz: 2.3, sample: false, regime: 'ord', biz: { name: '', addr: '', piva: '', tel: '', mail: '' } };
try { Object.assign(S, JSON.parse(localStorage.getItem('cc-settings') || '{}')); } catch (e) {}
S.biz = Object.assign({ name: '', addr: '', piva: '', tel: '', mail: '' }, S.biz);
const saveS = () => { try { localStorage.setItem('cc-settings', JSON.stringify(S)); } catch (e) {} };
const t = (k, x) => { const v = T[S.lang][k] ?? T.it[k]; return x === undefined ? v : v.replace('{x}', x); };
const eur = n => new Intl.NumberFormat(S.lang === 'it' ? 'it-IT' : 'es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(Math.round(n || 0));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- Storage (IndexedDB, photos included) ----------
let db = null, movs = [];
const openDB = () => new Promise((res, rej) => {
  const r = indexedDB.open('conti-cantiere', 2);
  r.onupgradeneeded = () => {
    const d = r.result;
    if (!d.objectStoreNames.contains('movs')) d.createObjectStore('movs', { keyPath: 'id' });
    if (!d.objectStoreNames.contains('quotes')) d.createObjectStore('quotes', { keyPath: 'id' });
  };
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
});
const tx = (mode, fn, store = 'movs') => new Promise((res, rej) => {
  const s = db.transaction(store, mode).objectStore(store); const r = fn(s);
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
});
let quotes = [];
const loadAll = async () => { if (db) { movs = await tx('readonly', s => s.getAll()); quotes = await tx('readonly', s => s.getAll(), 'quotes'); } };
const putQ = async q => { if (db) await tx('readwrite', s => s.put(q), 'quotes'); else { quotes = quotes.filter(x => x.id !== q.id); quotes.push(q); } };
const removeQ = async id => { if (db) await tx('readwrite', s => s.delete(id), 'quotes'); else quotes = quotes.filter(x => x.id !== id); };
const put = async m => { if (db) await tx('readwrite', s => s.put(m)); else { movs = movs.filter(x => x.id !== m.id); movs.push(m); } };
const remove = async id => { if (db) await tx('readwrite', s => s.delete(id)); else movs = movs.filter(x => x.id !== id); };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// ---------- Calculations ----------
function totals(year) {
  const list = movs.filter(m => m.date.startsWith(String(year)));
  const o = { rev: 0, costs: 0, costsVat: 0, ded: 0, vatRec: 0, wh: 0, sites: {} };
  for (const m of list) {
    const site = m.site || '';
    o.sites[site] ??= { in: 0, out: 0 };
    if (m.type === 'in') { o.rev += m.net; o.wh += m.net * (m.wh || 0) / 100; o.sites[site].in += m.net; }
    else {
      const c = CATS[m.cat] || CATS.oth, v = m.net * m.vat / 100;
      o.costs += m.net; o.costsVat += v; o.ded += m.net * c.ded; o.vatRec += v * c.iva; o.sites[site].out += m.net;
    }
  }
  o.dedShare = o.costs ? o.ded / o.costs : 1; o.vatRecShare = o.costsVat ? o.vatRec / o.costsVat : 1;
  return o;
}
function irpef(x) { let tax = 0, prev = 0; for (const [cap, r] of TAX.irpef) { if (x > prev) tax += (Math.min(x, cap) - prev) * r; prev = cap; } return tax; }
function compare(rev, costs, costsVat, dedShare, vatRecShare, year) {
  const fInc = rev * TAX.coeff;
  const fInps = Math.max(fInc, TAX.inpsMin) * TAX.inpsRate * (S.inpsCut ? 1 - TAX.inpsCut : 1);
  const fRate = year - S.startYear < 5 ? TAX.forfStartRate : TAX.forfRate;
  const fTaxable = Math.max(0, fInc - fInps), fTax = fTaxable * fRate;
  const f = { taxable: fTaxable, inps: fInps, tax: fTax, costs, lostVat: costsVat, rate: fRate };
  f.left = rev - costs - costsVat - fInps - fTax;
  const oInc = rev - costs * dedShare;
  const oInps = Math.max(oInc, TAX.inpsMin) * TAX.inpsRate;
  const oTaxable = Math.max(0, oInc - oInps), oTax = irpef(oTaxable) + oTaxable * S.addiz / 100;
  const oLost = costsVat * (1 - vatRecShare);
  const o = { taxable: oTaxable, inps: oInps, tax: oTax, costs, lostVat: oLost };
  o.left = rev - costs - oLost - oInps - oTax;
  return { f, o, forfOk: rev <= TAX.forfLimit };
}

// ---------- UI ----------
const $ = s => document.querySelector(s), view = $('#view');
let cur = 'home', filter = 'all', year = thisYear, simOverride = null, qEdit = null;

function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('show'), 1800); }
function fillYears() {
  const ys = new Set([thisYear, ...movs.map(m => +m.date.slice(0, 4))]);
  $('#year').innerHTML = [...ys].sort((a, b) => b - a).map(y => `<option ${y === year ? 'selected' : ''}>${y}</option>`).join('');
}
function labels() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
}
function render() {
  view.oninput = view.onchange = null;
  labels(); fillYears();
  document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === cur));
  const showFab = cur === 'home' || cur === 'movs' || (cur === 'quo' && !qEdit);
  $('#fab').style.display = showFab ? '' : 'none';
  document.body.classList.toggle('has-fab', showFab);
  $('#fab').innerHTML = '<b>+</b> ' + t(cur === 'quo' ? 'newQuo' : 'newMov');
  ({ home: renderHome, movs: renderMovs, quo: renderQuotes, sim: renderSim, set: renderSet })[cur]();
  const p = PLATES[cur];
  if (p && !qEdit) view.insertAdjacentHTML('afterbegin', `<figure class="plate"><img src="${p.src}" alt="${esc(p.cap)}" style="object-position:${p.pos}"><figcaption>${esc(p.cap)}</figcaption></figure>`);
}

function verdictCard(c) {
  const winF = c.forfOk && c.f.left >= c.o.left;
  const diff = Math.abs(c.f.left - c.o.left), max = Math.max(c.f.left, c.o.left, 1);
  const bar = (name, r, win) => `<div class="bar ${win ? 'win' : ''}"><div class="row"><span>${name}</span><strong>${eur(r.left)}</strong></div><div class="trk"><div class="fill" style="width:${Math.max(2, r.left / max * 100)}%"></div></div></div>`;
  return `<section class="sign">
    <div class="tape"></div>
    <div class="sign-in">
      <div class="lab">${t('betterIs')}</div>
      <div class="big">${winF ? t('forf') : t('ord')}</div>
      <div class="sub">${c.forfOk ? t('moreInPocket', eur(diff)) : t('notAllowed')}</div>
      <div class="lab rule">${t('inPocket')}</div>
      <div class="bars">${bar(t('forf') + ' ' + Math.round(c.f.rate * 100) + '%', c.f, winF)}${bar(t('ord'), c.o, !winF)}</div>
    </div>
  </section>`;
}

function renderHome() {
  const o = totals(year), c = compare(o.rev, o.costs, o.costsVat, o.dedShare, o.vatRecShare, year);
  const pct = Math.min(100, o.rev / TAX.forfLimit * 100), over = o.rev > TAX.forfLimit * 0.8;
  const sites = Object.entries(o.sites).sort((a, b) => b[1].in - a[1].in);
  view.innerHTML = `${S.sample ? `<div class="banner">${t('sampleBanner')}</div>` : ''}
  ${verdictCard(c)}
  <h2>${year}</h2>
  <dl class="ledger">
    <div><dt>${t('income')}</dt><dd class="in">${eur(o.rev)}</dd></div>
    <div><dt>${t('expenses')}</dt><dd class="out">${eur(o.costs)}</dd></div>
    <div><dt>${t('vatIn')}</dt><dd>${eur(o.costsVat)}</dd></div>
    <div><dt>${t('withheld')}</dt><dd>${eur(o.wh)}</dd></div>
  </dl>
  <h2>${t('limit')}</h2>
  <section class="limit">
    <div class="ruler"><div class="fill ${over ? 'warn' : ''}" style="width:${pct}%"></div></div>
    <div class="scale"><span>0 €</span><span>85.000 €</span></div>
    <div class="small">${eur(o.rev)} · ${o.rev <= TAX.forfLimit ? t('limitLeft', eur(TAX.forfLimit - o.rev)) : t('limitOver', eur(o.rev - TAX.forfLimit))}</div>
  </section>
  <h2>${t('sites')}</h2>
  ${sites.length ? `<div class="scroll"><table><thead><tr><th>${t('site')}</th><th>${t('income')}</th><th>${t('expenses')}</th><th>±</th></tr></thead><tbody>
    ${sites.map(([k, v]) => `<tr><td>${esc(k || t('noSite'))}</td><td>${eur(v.in)}</td><td>${eur(v.out)}</td><td>${eur(v.in - v.out)}</td></tr>`).join('')}
  </tbody></table></div>` : `<div class="empty">${t('empty')}</div>`}`;
}

function renderMovs() {
  const list = movs.filter(m => m.date.startsWith(String(year)) && (filter === 'all' || m.type === filter))
    .sort((a, b) => b.date.localeCompare(a.date));
  const fmtM = k => new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, 1).toLocaleDateString(S.lang, { month: 'long', year: 'numeric' });
  let html = `<div class="seg">${[['all', 'all'], ['in', 'ins'], ['out', 'outs']].map(([v, k]) => `<button data-f="${v}" class="${filter === v ? 'on' : ''}">${t(k)}</button>`).join('')}</div>`;
  if (!list.length) html += `<div class="empty">${t('empty')}</div>`;
  let month = '';
  const groups = [];
  for (const m of list) { const k = m.date.slice(0, 7); if (k !== month) { groups.push({ k, items: [] }); month = k; } groups.at(-1).items.push(m); }
  html += groups.map(g => `<div class="month">${esc(fmtM(g.k))}</div><div class="list">${g.items.map(m => {
    const total = m.net * (1 + m.vat / 100);
    const th = m.photo ? `<img class="thumb" alt="" data-ph="${m.id}">` : `<span class="thumb">${m.type === 'in' ? 'FT' : esc((t('cats')[m.cat] || '').slice(0, 3))}</span>`;
    return `<button class="item" data-id="${m.id}">${th}<span><span class="d">${esc(m.desc)}</span><span class="s">${esc(m.date.split('-').reverse().join('/'))}${m.site ? ' · ' + esc(m.site) : ''}</span></span><span class="amt ${m.type}">${m.type === 'in' ? '+' : '−'}${eur(total)}</span></button>`;
  }).join('')}</div>`).join('');
  view.innerHTML = html;
  view.querySelectorAll('img[data-ph]').forEach(img => { const m = movs.find(x => x.id === img.dataset.ph); if (m?.photo) img.src = URL.createObjectURL(m.photo); });
}

function renderSim() {
  const o = totals(year);
  const v = simOverride || { rev: Math.round(o.rev), costs: Math.round(o.costs), costsVat: Math.round(o.costsVat) };
  const c = compare(v.rev, v.costs, v.costsVat, o.dedShare, o.vatRecShare, year);
  const row = (k, a, b, cls = '') => `<tr class="${cls}"><td>${t(k)}</td><td>${eur(a)}</td><td>${eur(b)}</td></tr>`;
  view.innerHTML = `<h2 style="margin-top:4px">${t('simTitle')}</h2>
  <p class="note">${t('simNote')}</p>
  <div class="card">
    <label for="s-rev">${t('rev')}</label><input id="s-rev" type="number" inputmode="decimal" value="${v.rev}">
    <div class="two">
      <div><label for="s-costs">${t('costs')}</label><input id="s-costs" type="number" inputmode="decimal" value="${v.costs}"></div>
      <div><label for="s-vat">${t('costsVat')}</label><input id="s-vat" type="number" inputmode="decimal" value="${v.costsVat}"></div>
    </div>
  </div>
  <div id="s-out"></div>`;
  const out = () => {
    const r = compare(v.rev, v.costs, v.costsVat, o.dedShare, o.vatRecShare, year);
    $('#s-out').innerHTML = verdictCard(r) + `<div class="card scroll"><table>
      <thead><tr><th></th><th>${t('forf')}</th><th>${t('ord')}</th></tr></thead><tbody>
      ${row('rev', v.rev, v.rev)}${row('costsRow', -r.f.costs, -r.o.costs)}${row('lostVat', -r.f.lostVat, -r.o.lostVat)}
      ${row('taxable', r.f.taxable, r.o.taxable)}${row('inps', -r.f.inps, -r.o.inps)}${row('tax', -r.f.tax, -r.o.tax)}
      ${row('totalTax', -(r.f.inps + r.f.tax), -(r.o.inps + r.o.tax))}${row('left', r.f.left, r.o.left, 'tot')}
      </tbody></table></div><p class="note">${t('simFoot')}</p>`;
  };
  ['rev', 'costs', 'vat'].forEach(k => $('#s-' + k).addEventListener('input', e => {
    const key = k === 'vat' ? 'costsVat' : k; v[key] = +e.target.value || 0; simOverride = { ...v }; out();
  }));
  out(); void c;
}

function renderSet() {
  view.innerHTML = `<h2 style="margin-top:4px">${t('tabSet')}</h2>
  <div class="card">
    <label for="o-lang">${t('lang')}</label>
    <select id="o-lang"><option value="it">Italiano</option><option value="es">Español</option></select>
    <label for="o-start">${t('startYear')}</label><input id="o-start" type="number" inputmode="numeric" value="${S.startYear}">
    <label for="o-add">${t('addiz')}</label><input id="o-add" type="number" step="0.1" inputmode="decimal" value="${S.addiz}">
    <label class="check"><input id="o-cut" type="checkbox" ${S.inpsCut ? 'checked' : ''}> ${t('inpsCut')}</label>
    <label for="o-reg">${t('regime')}</label>
    <select id="o-reg"><option value="ord">${t('ord')}</option><option value="forf">${t('forf')}</option></select>
  </div>
  <h2>${t('biz')}</h2>
  <div class="card">
    ${[['name', 'bizName'], ['addr', 'bizAddr'], ['piva', 'bizPiva'], ['tel', 'bizTel'], ['mail', 'bizMail']].map(([k, l]) =>
      `<label for="b-${k}">${t(l)}</label><input id="b-${k}" data-b="${k}" value="${esc(S.biz[k])}" ${k === 'tel' ? 'type="tel"' : k === 'mail' ? 'type="email"' : ''}>`).join('')}
  </div>
  <div class="card">
    <p class="small" style="margin-top:0">${t('dataLocal')}</p>
    <div class="btns" style="flex-direction:column">
      <button class="btn pri" id="o-exp">${t('export')}</button>
      <button class="btn" id="o-sample">${t('sample')}</button>
      <button class="btn del" id="o-wipe">${t('wipe')}</button>
    </div>
  </div>
  <p class="note">${t('install')}</p>`;
  $('#o-lang').value = S.lang;
  $('#o-lang').onchange = e => { S.lang = e.target.value; saveS(); render(); };
  $('#o-start').onchange = e => { S.startYear = +e.target.value || thisYear; saveS(); };
  $('#o-add').onchange = e => { S.addiz = +e.target.value || 0; saveS(); };
  $('#o-cut').onchange = e => { S.inpsCut = e.target.checked; saveS(); };
  $('#o-reg').value = S.regime;
  $('#o-reg').onchange = e => { S.regime = e.target.value; saveS(); };
  view.querySelectorAll('[data-b]').forEach(el => el.onchange = () => { S.biz[el.dataset.b] = el.value.trim(); saveS(); });
  $('#o-exp').onclick = exportCSV;
  $('#o-sample').onclick = async () => { await seed(); toast(t('saved')); render(); };
  let armed = false;
  $('#o-wipe').onclick = async e => {
    if (!armed) { armed = true; e.target.textContent = t('wipeAsk'); return; }
    for (const m of movs) await remove(m.id);
    for (const q of quotes) await removeQ(q.id);
    S.sample = false; saveS(); await loadAll(); toast(t('deleted')); render();
  };
}

function exportCSV() {
  const head = ['data', 'tipo', 'descrizione', 'cantiere', 'categoria', 'imponibile', 'iva_%', 'iva_euro', 'totale', 'ritenuta_%'];
  const q = s => `"${String(s ?? '').replace(/"/g, '""')}"`;
  const rows = movs.filter(m => m.date.startsWith(String(year))).sort((a, b) => a.date.localeCompare(b.date)).map(m => {
    const iva = m.net * m.vat / 100;
    return [m.date, m.type === 'in' ? 'entrata' : 'spesa', q(m.desc), q(m.site), m.type === 'in' ? '' : T.it.cats[m.cat], m.net.toFixed(2), m.vat, iva.toFixed(2), (m.net + iva).toFixed(2), m.wh || 0].join(';');
  });
  const blob = new Blob(['\ufeff' + [head.join(';'), ...rows].join('\n')], { type: 'text/csv' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `conti-${year}.csv`; a.click();
}

// ---------- Add / edit sheet ----------
async function shrink(file) {
  try {
    const bmp = await createImageBitmap(file), k = Math.min(1, 1400 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas'); c.width = bmp.width * k; c.height = bmp.height * k;
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(r, 'image/jpeg', 0.75));
  } catch (e) { return file; }
}
function openSheet(m) {
  const isNew = !m;
  m = m ? { ...m } : { id: uid(), type: 'out', date: today(), desc: '', site: '', net: '', vat: 22, cat: 'mat', wh: 0, photo: null };
  const sites = [...new Set(movs.map(x => x.site).filter(Boolean))];
  const dlg = $('#sheet');
  dlg.innerHTML = `<form class="sheet" method="dialog">
    <h3>${isNew ? t('newMov') : t('editMov')}</h3>
    <div class="seg" style="margin-top:10px"><button type="button" data-ty="out">${t('tOut')}</button><button type="button" data-ty="in">${t('tIn')}</button></div>
    <div class="lblt">${t('photo')}</div>
    <label for="f-photo" class="btn photo-btn"><svg width="22" height="20" viewBox="0 0 22 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 6h4l2-3h6l2 3h4v12H2z"/><circle cx="11" cy="11" r="4"/></svg><span id="f-photo-t">${t('takePhoto')}</span></label>
    <input id="f-photo" type="file" accept="image/*" class="vh">
    <img id="f-prev" class="photo" alt="" hidden>
    <label for="f-desc">${t('desc')}</label><input id="f-desc" required value="${esc(m.desc)}">
    <div class="two">
      <div><label for="f-date">${t('date')}</label><input id="f-date" type="date" required value="${esc(m.date)}"></div>
      <div><label for="f-site">${t('site')}</label><input id="f-site" list="f-sites" value="${esc(m.site)}"><datalist id="f-sites">${sites.map(s => `<option value="${esc(s)}">`).join('')}</datalist></div>
    </div>
    <div class="two">
      <div><label for="f-net">${t('net')}</label><input id="f-net" type="number" step="0.01" inputmode="decimal" required value="${m.net}"></div>
      <div><label for="f-vat">${t('vat')}</label><select id="f-vat">${[22, 10, 4, 0].map(v => `<option value="${v}">${v ? v + '%' : t('vatRc')}</option>`).join('')}</select></div>
    </div>
    <div id="f-outOnly"><label for="f-cat">${t('cat')}</label><select id="f-cat">${Object.keys(CATS).map(k => `<option value="${k}">${t('cats')[k]}</option>`).join('')}</select></div>
    <div id="f-inOnly"><label for="f-wh">${t('wh')}</label><select id="f-wh"><option value="0">${t('whNone')}</option><option value="11">11%</option><option value="8">8%</option></select></div>
    <div class="btns">
      ${isNew ? '' : `<button type="button" class="btn del" id="f-del">${t('del')}</button>`}
      <button type="button" class="btn" id="f-cancel">${t('cancel')}</button>
      <button type="submit" class="btn pri">${t('save')}</button>
    </div></form>`;
  const setType = ty => {
    m.type = ty;
    dlg.querySelectorAll('[data-ty]').forEach(b => b.classList.toggle('on', b.dataset.ty === ty));
    $('#f-outOnly').hidden = ty !== 'out'; $('#f-inOnly').hidden = ty !== 'in';
  };
  dlg.querySelectorAll('[data-ty]').forEach(b => b.onclick = () => setType(b.dataset.ty));
  setType(m.type);
  $('#f-vat').value = m.vat; $('#f-cat').value = m.cat || 'mat'; $('#f-wh').value = m.wh || 0;
  const prev = $('#f-prev');
  if (m.photo) { prev.src = URL.createObjectURL(m.photo); prev.hidden = false; $('#f-photo-t').textContent = t('changePhoto'); }
  $('#f-photo').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    m.photo = await shrink(f); prev.src = URL.createObjectURL(m.photo); prev.hidden = false; $('#f-photo-t').textContent = t('changePhoto');
  };
  $('#f-cancel').onclick = () => dlg.close();
  if (!isNew) $('#f-del').onclick = async () => { await remove(m.id); await loadAll(); dlg.close(); toast(t('deleted')); render(); };
  dlg.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    Object.assign(m, { desc: $('#f-desc').value.trim(), date: $('#f-date').value, site: $('#f-site').value.trim(),
      net: +$('#f-net').value || 0, vat: +$('#f-vat').value, cat: $('#f-cat').value, wh: m.type === 'in' ? +$('#f-wh').value : 0 });
    await put(m); await loadAll(); simOverride = null; dlg.close(); toast(t('saved')); render();
  };
  dlg.showModal();
}

// ---------- Quotes (preventivi) ----------
const VATP = { '22': 22, '10': 10, '4': 4, rc: 0, forf: 0 };
const UNITS = ['m²', 'ml', 'm³', 'pz', 'h', 'kg', 'a corpo'];
const eur2 = n => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(n || 0);
const fmtD = d => d ? d.split('-').reverse().join('/') : '';
function qCalc(q) {
  let net = 0, lab = 0, mat = 0;
  for (const it of q.items) { const v = (+it.qty || 0) * (+it.price || 0); net += v; if (it.kind === 'mat') mat += v; else lab += v; }
  const vat = net * (VATP[q.vat] ?? 0) / 100;
  const billed = movs.filter(m => m.quoteId === q.id).reduce((a, m) => a + m.net, 0);
  const actual = q.site ? movs.filter(m => m.type === 'out' && m.site === q.site).reduce((a, m) => a + m.net, 0) : 0;
  return { net, lab, mat, vat, tot: net + vat, margin: net - (+q.matCost || 0), billed, actual };
}
function nextNum() {
  const y = String(thisYear), n = quotes.filter(q => (q.num || '').startsWith(y)).map(q => +q.num.split('-')[1] || 0);
  return `${y}-${String((n.length ? Math.max(...n) : 0) + 1).padStart(3, '0')}`;
}
function knownItems() {
  const map = {};
  for (const q of quotes) for (const it of q.items) if (it.desc) map[it.desc] = it;
  return map;
}
function openQuote(q) {
  qEdit = q ? JSON.parse(JSON.stringify(q)) : {
    id: uid(), num: nextNum(), date: today(), status: 'draft', client: '', clientAddr: '', ctype: 'priv', site: '', title: '',
    validity: 30, vat: S.regime === 'forf' ? 'forf' : '10', deposit: 30, matCost: '', notes: '',
    items: [{ desc: '', qty: 1, unit: 'm²', price: '', kind: 'lab' }]
  };
  cur = 'quo'; render(); window.scrollTo(0, 0);
}
async function saveQuote() {
  const q = qEdit; if (!q) return;
  const empty = !q.client && !q.title && !q.items.some(i => i.desc || +i.price);
  if (empty) return;
  q.items = q.items.filter(i => i.desc || +i.price);
  if (!q.items.length) q.items.push({ desc: '', qty: 1, unit: 'm²', price: '', kind: 'lab' });
  await putQ(JSON.parse(JSON.stringify(q))); await loadAll();
}
let qSaveT;
const qAutosave = () => { clearTimeout(qSaveT); qSaveT = setTimeout(saveQuote, 500); };

function renderQuotes() {
  if (qEdit) return renderQuoteEdit();
  const list = [...quotes].sort((a, b) => (b.num || '').localeCompare(a.num || ''));
  let open = 0, won = 0, toBill = 0;
  for (const q of list) {
    const c = qCalc(q);
    if (q.status === 'draft' || q.status === 'sent') open += c.net;
    if (q.status === 'ok') { won += c.net; toBill += Math.max(0, c.net - c.billed); }
  }
  view.innerHTML = `<h2 style="margin-top:4px">${t('qTitle')}</h2>
  <dl class="ledger">
    <div><dt>${t('qOpen')}</dt><dd>${eur(open)}</dd></div>
    <div><dt>${t('qWon')}</dt><dd class="in">${eur(won)}</dd></div>
    <div><dt>${t('qToBill')}</dt><dd>${eur(toBill)}</dd></div>
  </dl>
  ${list.length ? `<div class="list" style="margin-top:18px">${list.map(q => {
    const c = qCalc(q);
    return `<button class="item" data-q="${esc(q.id)}"><span class="thumb st-${esc(q.status)}">${esc(t('st')[q.status].slice(0, 3))}</span><span><span class="d">${esc(q.title || q.client || '—')}</span><span class="s">${esc(q.num)} · ${esc(q.client)}${q.site ? ' · ' + esc(q.site) : ''}</span></span><span class="amt">${eur(c.tot)}</span></button>`;
  }).join('')}</div>` : `<div class="empty">${t('qEmpty')}</div>`}`;
}

function itemRows(q, known) {
  return q.items.map((it, i) => `<div class="qitem">
    <div class="qi-top"><input data-i="${i}" data-f="desc" list="q-known" placeholder="${esc(t('iDesc'))}" aria-label="${esc(t('iDesc'))}" value="${esc(it.desc)}">
      <button type="button" class="x" data-del="${i}" aria-label="${esc(t('del'))}">×</button></div>
    <div class="qi-grid">
      <label>${t('iQty')}<input data-i="${i}" data-f="qty" type="number" step="0.01" inputmode="decimal" value="${esc(it.qty)}"></label>
      <label>${t('iUnit')}<select data-i="${i}" data-f="unit">${UNITS.map(u => `<option ${u === it.unit ? 'selected' : ''}>${u}</option>`).join('')}</select></label>
      <label>${t('iPrice')}<input data-i="${i}" data-f="price" type="number" step="0.01" inputmode="decimal" value="${esc(it.price)}"></label>
      <label>${t('iKind')}<select data-i="${i}" data-f="kind">${Object.entries(t('kinds')).map(([k, v]) => `<option value="${k}" ${k === it.kind ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
    </div>
    <div class="qi-sum" id="qs-${i}">${eur2((+it.qty || 0) * (+it.price || 0))}</div>
  </div>`).join('') + `<datalist id="q-known">${Object.keys(known).map(d => `<option value="${esc(d)}">`).join('')}</datalist>`;
}

function renderQuoteEdit() {
  const q = qEdit, known = knownItems();
  const sites = [...new Set([...movs.map(x => x.site), ...quotes.map(x => x.site)].filter(Boolean))];
  view.innerHTML = `<button class="back" id="q-back">${t('qBack')}</button>
  <h2 style="margin-top:8px">${esc(q.num)}</h2>
  <div class="seg st" style="margin-top:12px">${Object.entries(t('st')).map(([k, v]) => `<button type="button" data-st="${k}" class="${q.status === k ? 'on' : ''}">${v}</button>`).join('')}</div>
  <label for="q-client">${t('client')}</label><input id="q-client" data-k="client" value="${esc(q.client)}">
  <label for="q-caddr">${t('clientAddr')}</label><input id="q-caddr" data-k="clientAddr" value="${esc(q.clientAddr)}">
  <label for="q-ctype">${t('clientType')}</label><select id="q-ctype" data-k="ctype">${Object.entries(t('ctypes')).map(([k, v]) => `<option value="${k}" ${k === q.ctype ? 'selected' : ''}>${v}</option>`).join('')}</select>
  <label for="q-title">${t('jobTitle')}</label><input id="q-title" data-k="title" value="${esc(q.title)}">
  <div class="two">
    <div><label for="q-site">${t('site')}</label><input id="q-site" data-k="site" list="q-sites" value="${esc(q.site)}"><datalist id="q-sites">${sites.map(s => `<option value="${esc(s)}">`).join('')}</datalist></div>
    <div><label for="q-date">${t('date')}</label><input id="q-date" data-k="date" type="date" value="${esc(q.date)}"></div>
  </div>
  <h2>${t('items')}</h2>
  <div id="q-items">${itemRows(q, known)}</div>
  <button type="button" class="btn" id="q-add" style="width:100%;margin-top:12px">${t('addItem')}</button>
  <h2>${t('qTot')}</h2>
  <label for="q-vat">${t('qVat')}</label><select id="q-vat" data-k="vat">${Object.entries(t('qVats')).map(([k, v]) => `<option value="${k}" ${k === q.vat ? 'selected' : ''}>${v}</option>`).join('')}</select>
  <div class="two">
    <div><label for="q-dep">${t('deposit')}</label><input id="q-dep" data-k="deposit" type="number" inputmode="numeric" value="${esc(q.deposit)}"></div>
    <div><label for="q-val">${t('validity')}</label><input id="q-val" data-k="validity" type="number" inputmode="numeric" value="${esc(q.validity)}"></div>
  </div>
  <label for="q-mat">${t('matCost')}</label><input id="q-mat" data-k="matCost" type="number" step="0.01" inputmode="decimal" value="${esc(q.matCost)}">
  <label for="q-notes">${t('notes')}</label><textarea id="q-notes" data-k="notes" rows="3">${esc(q.notes)}</textarea>
  <div id="q-tot"></div>
  <div class="btns" style="flex-direction:column">
    <button class="btn pri" id="q-prev">${t('preview')}</button>
    <div id="q-bill"></div>
    <div class="btns" style="margin-top:0"><button class="btn" id="q-dup">${t('duplicate')}</button><button class="btn del" id="q-del">${t('del')}</button></div>
  </div>`;
  const tot = () => {
    const c = qCalc(q);
    $('#q-tot').innerHTML = `<section class="sign" style="margin-top:18px"><div class="tape"></div><div class="sign-in">
      <dl class="ledger">
        <div><dt>${t('qNet')}</dt><dd>${eur2(c.net)}</dd></div>
        <div><dt>${t('qVatAmt')}</dt><dd>${eur2(c.vat)}</dd></div>
        <div><dt><b>${t('qTot')}</b></dt><dd>${eur2(c.tot)}</dd></div>
      </dl>
      <div class="lab rule">${t('qMargin')}</div>
      <div class="big" style="font-size:clamp(36px,11vw,52px)">${eur(c.margin)}</div>
      <div class="small">${t('qMarginNote')} · ${t('labour')} ${eur(c.lab)} · ${t('materials')} ${eur(c.mat)}</div>
      ${q.site && c.actual ? `<div class="small" style="margin-top:6px">${t('actual', eur(c.actual))}</div>` : ''}
    </div></section>`;
    $('#q-bill').innerHTML = q.status === 'ok' ? `<div class="billbox">
      <div><b>${t('billed', eur2(c.billed))}</b> / ${eur2(c.net)}</div>
      <div class="btns" style="margin-top:8px"><button class="btn" id="q-bdep" ${c.billed > 0 ? 'disabled' : ''}>${t('billDep')} ${esc(q.deposit)}%</button><button class="btn" id="q-brest" ${c.net - c.billed < 0.5 ? 'disabled' : ''}>${t('billRest')}</button></div>
      <p class="small" style="margin:8px 0 0">${t('billedNote')}</p></div>` : '';
    const bd = $('#q-bdep'), br = $('#q-brest');
    if (bd) bd.onclick = () => bill(q, 'dep');
    if (br) br.onclick = () => bill(q, 'rest');
    q.items.forEach((it, i) => { const el = $('#qs-' + i); if (el) el.textContent = eur2((+it.qty || 0) * (+it.price || 0)); });
  };
  tot();
  view.oninput = e => {
    const el = e.target;
    if (el.dataset.k) {
      q[el.dataset.k] = el.value;
      if (el.dataset.k === 'ctype' && S.regime !== 'forf') { q.vat = { priv: '10', imp: 'rc', alt: '22' }[el.value]; $('#q-vat').value = q.vat; }
    } else if (el.dataset.i !== undefined) {
      const it = q.items[+el.dataset.i]; it[el.dataset.f] = el.value;
      if (el.dataset.f === 'desc' && known[el.value] && !+it.price) {
        const k = known[el.value]; Object.assign(it, { unit: k.unit, price: k.price, kind: k.kind });
        $('#q-items').innerHTML = itemRows(q, known);
      }
    } else return;
    tot(); qAutosave();
  };
  view.onchange = view.oninput;
  $('#q-items').onclick = e => { const d = e.target.closest('[data-del]'); if (!d) return; q.items.splice(+d.dataset.del, 1); if (!q.items.length) q.items.push({ desc: '', qty: 1, unit: 'm²', price: '', kind: 'lab' }); $('#q-items').innerHTML = itemRows(q, known); tot(); qAutosave(); };
  $('#q-add').onclick = () => { q.items.push({ desc: '', qty: 1, unit: q.items.at(-1)?.unit || 'm²', price: '', kind: 'lab' }); $('#q-items').innerHTML = itemRows(q, known); const ins = view.querySelectorAll('[data-f=desc]'); ins[ins.length - 1].focus(); };
  view.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { q.status = b.dataset.st; view.querySelectorAll('[data-st]').forEach(x => x.classList.toggle('on', x === b)); tot(); qAutosave(); });
  $('#q-back').onclick = async () => { await saveQuote(); qEdit = null; view.oninput = view.onchange = null; render(); window.scrollTo(0, 0); };
  $('#q-prev').onclick = async () => { if (!q.items.some(i => +i.price)) { toast(t('needItems')); return; } await saveQuote(); showDoc(q); };
  $('#q-dup').onclick = async () => { await saveQuote(); const c = JSON.parse(JSON.stringify(q)); Object.assign(c, { id: uid(), num: nextNum(), date: today(), status: 'draft' }); qEdit = c; await putQ(c); await loadAll(); render(); window.scrollTo(0, 0); toast(t('saved')); };
  let armed = false;
  $('#q-del').onclick = async e => {
    if (!armed) { armed = true; e.target.textContent = t('wipeAsk'); return; }
    await removeQ(q.id); await loadAll(); qEdit = null; view.oninput = view.onchange = null; toast(t('deleted')); render();
  };
}

async function bill(q, kind) {
  await saveQuote();
  const c = qCalc(q);
  const net = Math.round((kind === 'dep' ? c.net * (+q.deposit || 0) / 100 : c.net - c.billed) * 100) / 100;
  if (net <= 0) return;
  const label = kind === 'dep' ? 'acconto' : 'saldo';
  await put({ id: uid(), type: 'in', date: today(), desc: `${q.title || 'Preventivo'} – ${label} (prev. ${q.num})`, site: q.site, net, vat: VATP[q.vat] ?? 0, cat: 'oth', wh: 0, photo: null, quoteId: q.id });
  await loadAll(); toast(t('billCreated')); render();
}

// Document shown to the client: always in Italian
function docHTML(q) {
  const c = qCalc(q), b = S.biz;
  const vatLine = {
    rc: 'Operazione soggetta a inversione contabile (reverse charge), art. 17, c. 6, lett. a), DPR 633/72.',
    forf: 'Operazione senza applicazione dell\'IVA effettuata ai sensi dell\'art. 1, commi 54-89, L. 190/2014 (regime forfettario).',
    '10': 'IVA agevolata al 10% per interventi di recupero edilizio su immobili a prevalente destinazione abitativa.'
  }[q.vat] || '';
  const vatLabel = q.vat === 'rc' ? 'IVA (reverse charge)' : q.vat === 'forf' ? 'IVA' : `IVA ${VATP[q.vat]}%`;
  return `<div class="doc">
    <header class="dh"><div><div class="dn">${esc(b.name || 'Nome impresa')}</div>
      <div>${esc(b.addr)}</div><div>${b.piva ? 'P.IVA ' + esc(b.piva) : ''}</div><div>${[b.tel, b.mail].filter(Boolean).map(esc).join(' · ')}</div></div>
      <div class="dt"><div class="dk">PREVENTIVO</div><div>N. ${esc(q.num)}</div><div>del ${esc(fmtD(q.date))}</div></div></header>
    <div class="dto"><div class="dl">Spett.le</div><b>${esc(q.client || '—')}</b><div>${esc(q.clientAddr)}</div></div>
    <p><b>Oggetto:</b> ${esc(q.title || 'Lavori')}${q.site ? ' – ' + esc(q.site) : ''}</p>
    <table class="dtab"><thead><tr><th>Descrizione</th><th>U.M.</th><th>Q.tà</th><th>Prezzo</th><th>Importo</th></tr></thead><tbody>
      ${q.items.filter(i => i.desc || +i.price).map(i => `<tr><td>${esc(i.desc)}</td><td>${esc(i.unit)}</td><td>${(+i.qty || 0).toLocaleString('it-IT')}</td><td>${eur2(+i.price)}</td><td>${eur2((+i.qty || 0) * (+i.price || 0))}</td></tr>`).join('')}
    </tbody></table>
    <table class="dsum"><tr><td>Imponibile</td><td>${eur2(c.net)}</td></tr><tr><td>${vatLabel}</td><td>${eur2(c.vat)}</td></tr><tr class="g"><td>Totale</td><td>${eur2(c.tot)}</td></tr></table>
    ${vatLine ? `<p class="small">${vatLine}</p>` : ''}
    ${q.vat === 'forf' && c.net > 77.47 ? '<p class="small">Imposta di bollo da 2,00 € assolta sull\'originale della fattura.</p>' : ''}
    <h4>Condizioni</h4>
    <ul><li>Validità dell'offerta: ${esc(q.validity || 30)} giorni dalla data del preventivo.</li>
      <li>Pagamento: ${+q.deposit ? `acconto del ${esc(q.deposit)}% all'accettazione (${eur2(c.tot * q.deposit / 100)}), saldo a fine lavori` : 'a fine lavori'}.</li>
      <li>Eventuali lavori non compresi saranno concordati e quotati a parte.</li></ul>
    ${q.notes ? `<h4>Note</h4><p>${esc(q.notes).replace(/\n/g, '<br>')}</p>` : ''}
    <div class="sig"><div>Data e firma per accettazione<span></span></div><div>${esc(b.name || '')}<span></span></div></div>
  </div>`;
}
function docText(q) {
  const c = qCalc(q);
  return [`PREVENTIVO N. ${q.num} del ${fmtD(q.date)}`, S.biz.name, '', `Spett.le ${q.client}`, `Oggetto: ${q.title}${q.site ? ' – ' + q.site : ''}`, '',
    ...q.items.filter(i => i.desc || +i.price).map(i => `• ${i.desc}: ${(+i.qty || 0).toLocaleString('it-IT')} ${i.unit} × ${eur2(+i.price)} = ${eur2((+i.qty || 0) * (+i.price || 0))}`),
    '', `Imponibile: ${eur2(c.net)}`, `IVA: ${eur2(c.vat)}`, `TOTALE: ${eur2(c.tot)}`, '',
    `Validità: ${q.validity || 30} giorni.${+q.deposit ? ` Acconto ${q.deposit}% all'accettazione, saldo a fine lavori.` : ''}`].join('\n');
}
function showDoc(q) {
  const box = $('#print');
  box.innerHTML = `<div class="ptools"><button class="btn" id="p-close">${t('close')}</button><button class="btn" id="p-share">${t('share')}</button><button class="btn pri" id="p-print">${t('print')}</button></div>${docHTML(q)}`;
  box.hidden = false; document.body.classList.add('pv'); window.scrollTo(0, 0);
  $('#p-close').onclick = () => { box.hidden = true; box.innerHTML = ''; document.body.classList.remove('pv'); render(); };
  $('#p-print').onclick = () => { try { window.print(); } catch (e) {} };
  $('#p-share').onclick = async () => {
    const text = docText(q);
    try { if (navigator.share) { await navigator.share({ title: `Preventivo ${q.num}`, text }); return; } } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text); toast(t('copied')); } catch (e) {}
  };
}

async function seedQuotes() {
  const y = thisYear;
  const base = { clientAddr: '', validity: 30, deposit: 30, notes: '' };
  const qs = [
    { ...base, id: uid(), num: `${y}-001`, date: `${y}-08-28`, status: 'ok', client: 'Famiglia Rossi', clientAddr: 'Via Verdi 3, Milano', ctype: 'priv', site: 'Via Verdi 3', title: 'Rifacimento cucina e impianti', vat: '10', matCost: 7500,
      items: [{ desc: 'Demolizione e smaltimento cucina esistente', qty: 1, unit: 'a corpo', price: 1800, kind: 'lab' },
        { desc: 'Impianto elettrico cucina', qty: 1, unit: 'a corpo', price: 2600, kind: 'lab' },
        { desc: 'Posa piastrelle', qty: 28, unit: 'm²', price: 45, kind: 'lab' },
        { desc: 'Mobili cucina e piano in quarzo', qty: 1, unit: 'a corpo', price: 9500, kind: 'mat' },
        { desc: 'Tinteggiatura pareti', qty: 60, unit: 'm²', price: 12, kind: 'lab' },
        { desc: 'Opere murarie e assistenza impianti', qty: 1, unit: 'a corpo', price: 5520, kind: 'lab' }] },
    { ...base, id: uid(), num: `${y}-002`, date: today(), status: 'draft', client: 'Sig.ra Bianchi', clientAddr: 'Via Garibaldi 21, Milano', ctype: 'priv', site: 'Via Garibaldi 21', title: 'Ristrutturazione bagno', vat: '10', matCost: 3200,
      items: [{ desc: 'Demolizione rivestimenti e sanitari', qty: 1, unit: 'a corpo', price: 900, kind: 'lab' },
        { desc: 'Posa piastrelle', qty: 32, unit: 'm²', price: 45, kind: 'lab' },
        { desc: 'Piastrelle gres 60x60', qty: 34, unit: 'm²', price: 38, kind: 'mat' },
        { desc: 'Sanitari sospesi e piatto doccia', qty: 1, unit: 'a corpo', price: 1650, kind: 'mat' },
        { desc: 'Rifacimento impianto idraulico bagno', qty: 1, unit: 'a corpo', price: 2100, kind: 'lab' }] }
  ];
  for (const q of qs) await putQ(q);
  await loadAll();
  for (const m of movs) if (m.type === 'in' && m.site === 'Via Verdi 3' && !m.quoteId) { m.quoteId = qs[0].id; await put(m); }
  try { localStorage.setItem('cc-q-seeded', '1'); } catch (e) {}
}

// ---------- Sample data (marked as such in the app) ----------
async function seed() {
  const y = thisYear, d = (mo, da) => `${y}-${String(mo).padStart(2, '0')}-${String(da).padStart(2, '0')}`;
  const rows = [
    ['in', d(2, 14), 'Ristrutturazione bagno – acconto', 'Via Roma 12', 6500, 10, '', 11],
    ['in', d(3, 28), 'Ristrutturazione bagno – saldo', 'Via Roma 12', 9800, 10, '', 11],
    ['in', d(5, 6), 'Pavimenti appartamento', 'Viale Monza 40', 14200, 10, '', 0],
    ['in', d(7, 18), 'Subappalto opere murarie', 'Cantiere Edil Nord', 18500, 0, '', 0],
    ['in', d(9, 30), 'Cucina e impianti – SAL 1', 'Via Verdi 3', 12000, 10, '', 11],
    ['in', d(11, 20), 'Cucina e impianti – saldo', 'Via Verdi 3', 9400, 10, '', 11],
    ['out', d(2, 10), 'Piastrelle e collanti', 'Via Roma 12', 3150, 22, 'mat'],
    ['out', d(3, 3), 'Sanitari e rubinetteria', 'Via Roma 12', 2480, 22, 'mat'],
    ['out', d(4, 22), 'Parquet e massetto', 'Viale Monza 40', 5600, 22, 'mat'],
    ['out', d(6, 2), 'Trapano tassellatore', '', 389, 22, 'tool'],
    ['out', d(7, 1), 'Cemento, mattoni, ferro', 'Cantiere Edil Nord', 4100, 22, 'mat'],
    ['out', d(8, 5), 'Gasolio furgone (semestre)', '', 1650, 22, 'van'],
    ['out', d(9, 15), 'Mobili cucina e piano', 'Via Verdi 3', 6900, 22, 'mat'],
    ['out', d(10, 8), 'Elettricista (subappalto)', 'Via Verdi 3', 2200, 0, 'sub'],
    ['out', d(11, 2), 'Abbonamento telefono', '', 360, 22, 'tel']
  ].filter(r => r[1] <= today());
  for (const [type, date, desc, site, net, vat, cat, wh] of rows)
    await put({ id: uid(), type, date, desc, site, net, vat, cat: cat || 'oth', wh: wh || 0, photo: null });
  await seedQuotes();
  S.sample = true; saveS(); await loadAll();
}

// ---------- Boot ----------
document.querySelectorAll('.tabs button').forEach(b => b.onclick = async () => { if (qEdit) await saveQuote(); qEdit = null; cur = b.dataset.v; render(); window.scrollTo(0, 0); });
$('#fab').onclick = () => cur === 'quo' ? openQuote() : openSheet();
$('#year').onchange = e => { year = +e.target.value; simOverride = null; render(); };
view.addEventListener('click', e => {
  const f = e.target.closest('button[data-f]'); if (f) { filter = f.dataset.f; render(); return; }
  const it = e.target.closest('.item[data-id]'); if (it) openSheet(movs.find(m => m.id === it.dataset.id));
  const qi = e.target.closest('.item[data-q]'); if (qi) openQuote(quotes.find(q => q.id === qi.dataset.q));
});
(async () => {
  try { db = await openDB(); } catch (e) { db = null; }
  await loadAll();
  let first = false; try { first = !localStorage.getItem('cc-started'); localStorage.setItem('cc-started', '1'); } catch (e) {}
  if (first && !movs.length) await seed();
  else { let qs = true; try { qs = !!localStorage.getItem('cc-q-seeded'); } catch (e) {} if (S.sample && !qs && !quotes.length) { await seedQuotes(); await loadAll(); } }
  render();
})();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
