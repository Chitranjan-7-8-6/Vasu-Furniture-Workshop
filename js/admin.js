let cred = null, data = [];
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const STATUS = ['नई', 'संपर्क किया', 'काम मिला', 'रद्द'];

async function call(body) {
  const r = await fetch(SITE.scriptUrl, { method: 'POST', body: JSON.stringify({ ...cred, ...body }) });
  return r.json();
}
$('#login').onsubmit = async e => {
  e.preventDefault();
  const msg = $('#lmsg');
  if (!SITE.scriptUrl) { msg.textContent = 'पहले js/script.js में Apps Script का लिंक डालें।'; return; }
  cred = { id: $('#aid').value.trim(), pass: $('#apw').value };
  msg.textContent = 'जाँच हो रही है...';
  try {
    const r = await call({ action: 'list' });
    if (!r.ok) { cred = null; msg.textContent = 'ID या पासवर्ड गलत है।'; return; }
    data = r.rows; $('#apw').value = ''; msg.textContent = '';
    $('#login').hidden = true; $('#panel').hidden = false; render();
  } catch (x) { cred = null; msg.textContent = 'कनेक्ट नहीं हो पाया। इंटरनेट या Apps Script लिंक जाँचें।'; }
};
function render() {
  $('#count').textContent = data.length;
  $('#rows').innerHTML = data.map((r, i) => `<tr>
<td>${esc(r.time)}</td><td>${esc(r.name)}</td><td><a href="tel:${esc(r.phone)}">${esc(r.phone)}</a></td>
<td>${esc(r.place)}</td><td>${esc(r.work)}</td><td>${esc(r.msg)}</td>
<td><select data-i="${i}" data-f="status">${STATUS.map(s => `<option${s === r.status ? ' selected' : ''}>${s}</option>`).join('')}</select></td>
<td><input data-i="${i}" data-f="note" value="${esc(r.note)}"></td>
<td><button class="btn sm" data-save="${i}">सेव</button></td></tr>`).join('') || '<tr><td colspan="9">अभी कोई कोटेशन नहीं आया।</td></tr>';
}
$('#rows').onchange = e => { const t = e.target; if (t.dataset.i) data[t.dataset.i][t.dataset.f] = t.value; };
$('#rows').onclick = async e => {
  const i = e.target.dataset.save; if (i === undefined) return;
  const r = data[i]; e.target.textContent = '...';
  try { const x = await call({ action: 'update', row: r.row, status: r.status, note: r.note });
    e.target.textContent = x.ok ? 'सेव हुआ' : 'त्रुटि'; } catch (_) { e.target.textContent = 'त्रुटि'; }
  setTimeout(() => e.target.textContent = 'सेव', 1500);
};
$('#csv').onclick = () => {
  const h = ['समय','नाम','फ़ोन','शहर/गाँव','काम','विवरण','स्थिति','नोट'];
  const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
  const lines = [h.map(q).join(',')].concat(data.map(r => [r.time, r.name, r.phone, r.place, r.work, r.msg, r.status, r.note].map(q).join(',')));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8' }));
  a.download = 'vasu-quotes.csv'; a.click();
};
$('#sheet').onclick = () => SITE.sheetUrl ? window.open(SITE.sheetUrl, '_blank') : alert('पहले js/script.js में Google Sheet का लिंक डालें।');
$('#out').onclick = () => { cred = null; data = []; $('#panel').hidden = true; $('#login').hidden = false; };
