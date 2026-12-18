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

// ---------- Header engravings (public domain, Wikimedia Commons) ----------
const PLATES = {};

// ---------- Texts ----------
const T = {
  it: {
    tabHome: 'Riepilogo', tabMovs: 'Movimenti', tabSim: 'Regime', tabSet: 'Impostazioni',
    betterIs: 'Quest\'anno ti conviene', forf: 'Forfettario', ord: 'Ordinario',
    moreInPocket: 'ti restano circa {x} in più', inPocket: 'In tasca',
    notAllowed: 'Sopra 85.000 € il forfettario non è possibile dal prossimo anno.',
    income: 'Entrate', expenses: 'Spese', vatIn: 'IVA sugli acquisti', withheld: 'Ritenute subite',
    limit: 'Limite forfettario', limitLeft: 'mancano {x}', limitOver: 'superato di {x}',
    sites: 'Per cantiere', noSite: 'Generale',
    all: 'Tutti', ins: 'Entrate', outs: 'Spese',
    empty: 'Nessun movimento. Tocca + per aggiungere uno scontrino o una fattura.',
    newMov: 'Nuovo movimento', editMov: 'Modifica movimento',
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
    tabHome: 'Resumen', tabMovs: 'Movimientos', tabSim: 'Régimen', tabSet: 'Ajustes',
    betterIs: 'Este año te conviene', forf: 'Forfettario', ord: 'Ordinario',
    moreInPocket: 'te quedan unos {x} más', inPocket: 'En el bolsillo',
    notAllowed: 'Por encima de 85.000 € no puede seguir en forfettario el próximo año.',
    income: 'Ingresos', expenses: 'Gastos', vatIn: 'IVA de las compras', withheld: 'Retenciones',
    limit: 'Límite forfettario', limitLeft: 'faltan {x}', limitOver: 'superado por {x}',
    sites: 'Por obra', noSite: 'General',
    all: 'Todos', ins: 'Ingresos', outs: 'Gastos',
    empty: 'No hay movimientos. Toca + para agregar un ticket o una factura.',
    newMov: 'Nuevo movimiento', editMov: 'Editar movimiento',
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
let S = { lang: 'it', startYear: thisYear - 6, inpsCut: false, addiz: 2.3, sample: false };
try { Object.assign(S, JSON.parse(localStorage.getItem('cc-settings') || '{}')); } catch (e) {}
const saveS = () => { try { localStorage.setItem('cc-settings', JSON.stringify(S)); } catch (e) {} };
const t = (k, x) => { const v = T[S.lang][k] ?? T.it[k]; return x === undefined ? v : v.replace('{x}', x); };
const eur = n => new Intl.NumberFormat(S.lang === 'it' ? 'it-IT' : 'es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(Math.round(n || 0));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- Storage (IndexedDB, photos included) ----------
let db = null, movs = [];
const openDB = () => new Promise((res, rej) => {
  const r = indexedDB.open('conti-cantiere', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('movs', { keyPath: 'id' });
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
});
const tx = (mode, fn) => new Promise((res, rej) => {
  const s = db.transaction('movs', mode).objectStore('movs'); const r = fn(s);
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
});
const loadAll = async () => { movs = db ? await tx('readonly', s => s.getAll()) : movs; };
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
let cur = 'home', filter = 'all', year = thisYear, simOverride = null;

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
  labels(); fillYears();
  document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === cur));
  $('#fab').style.display = cur === 'home' || cur === 'movs' ? '' : 'none';
  ({ home: renderHome, movs: renderMovs, sim: renderSim, set: renderSet })[cur]();
  const p = PLATES[cur];
  if (p) view.insertAdjacentHTML('afterbegin', `<figure class="plate"><img src="${p.src}" alt="${esc(p.cap)}"><figcaption>${esc(p.cap)}</figcaption></figure>`);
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
  $('#o-exp').onclick = exportCSV;
  $('#o-sample').onclick = async () => { await seed(); toast(t('saved')); render(); };
  let armed = false;
  $('#o-wipe').onclick = async e => {
    if (!armed) { armed = true; e.target.textContent = t('wipeAsk'); return; }
    for (const m of movs) await remove(m.id);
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
  S.sample = true; saveS(); await loadAll();
}

// ---------- Boot ----------
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { cur = b.dataset.v; render(); window.scrollTo(0, 0); });
$('#fab').onclick = () => openSheet();
$('#year').onchange = e => { year = +e.target.value; simOverride = null; render(); };
view.addEventListener('click', e => {
  const f = e.target.closest('[data-f]'); if (f) { filter = f.dataset.f; render(); return; }
  const it = e.target.closest('.item'); if (it) openSheet(movs.find(m => m.id === it.dataset.id));
});
(async () => {
  try { db = await openDB(); } catch (e) { db = null; }
  await loadAll();
  let first = false; try { first = !localStorage.getItem('cc-started'); localStorage.setItem('cc-started', '1'); } catch (e) {}
  if (first && !movs.length) await seed();
  render();
})();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
