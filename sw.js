<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Shivansh Motor</title>
  <link rel="manifest" href="manifest.webmanifest" />
  <meta name="theme-color" content="#1d4ed8" />
  <style>
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body { margin: 0; background: #f1f5f9; color: #0f172a; padding-bottom: 40px; }
    header {
      background: linear-gradient(135deg, #1e3a8a, #2563eb);
      color: white; padding: 16px; text-align: center;
      position: sticky; top: 0; z-index: 10; box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    }
    header h1 { margin: 0; font-size: 20px; letter-spacing: 0.5px; }
    header p { margin: 4px 0 0; font-size: 12px; opacity: 0.9; }
    .tabs { display: flex; background: #fff; border-bottom: 1px solid #cbd5e1; }
    .tab-btn {
      flex: 1; padding: 12px; border: none; background: none;
      font-weight: 600; font-size: 14px; color: #475569; cursor: pointer;
    }
    .tab-btn.active { color: #1d4ed8; border-bottom: 3px solid #1d4ed8; background: #eff6ff; }
    .container { max-width: 600px; margin: 14px auto; padding: 0 12px; }
    .card {
      background: white; border-radius: 12px; padding: 16px;
      box-shadow: 0 1px 4px rgba(0,0,0,0.08); margin-bottom: 14px;
    }
    .section-title {
      font-size: 14px; font-weight: 700; color: #1e3a8a;
      margin: 14px 0 8px; padding-bottom: 4px; border-bottom: 1px dashed #cbd5e1;
    }
    .section-title:first-child { margin-top: 0; }
    label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 4px; color: #334155; }
    input, select, textarea {
      width: 100%; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px;
      font-size: 14px; margin-bottom: 10px; background: #f8fafc;
    }
    input:focus, select:focus { outline: none; border-color: #2563eb; background: #fff; }
    .row { display: flex; gap: 10px; }
    .col { flex: 1; }
    .btn-save {
      width: 100%; padding: 13px; background: #16a34a; color: white;
      border: none; border-radius: 8px; font-size: 16px; font-weight: 700;
      cursor: pointer; margin-top: 6px;
    }
    .search-box { margin-bottom: 12px; background: #fff; }
    .record-item {
      background: #fff; border-left: 4px solid #2563eb; border-radius: 10px;
      padding: 14px; margin-bottom: 12px; box-shadow: 0 1px 4px rgba(0,0,0,0.08);
    }
    .record-header { display: flex; justify-content: space-between; align-items: center; }
    .record-name { font-size: 16px; font-weight: 700; color: #0f172a; }
    .badge {
      background: #dbeafe; color: #1e40af; padding: 3px 8px;
      border-radius: 6px; font-size: 12px; font-weight: 600;
    }
    .record-meta { font-size: 13px; color: #475569; margin: 6px 0; line-height: 1.5; }
    .winding-box {
      background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;
      padding: 8px; font-size: 12px; margin: 8px 0;
    }
    .money-row {
      display: flex; justify-content: space-between; font-size: 13px;
      font-weight: 700; padding-top: 6px; border-top: 1px solid #e2e8f0;
    }
    .due { color: #dc2626; }
    .paid { color: #16a34a; }
    .actions { display: flex; gap: 8px; margin-top: 10px; }
    .btn-wa {
      flex: 1; background: #25d366; color: white; border: none;
      padding: 8px; border-radius: 6px; font-weight: 600; font-size: 13px; cursor: pointer;
    }
    .btn-del {
      background: #fee2e2; color: #b91c1c; border: none;
      padding: 8px 12px; border-radius: 6px; font-weight: 600; font-size: 13px; cursor: pointer;
    }
    .hidden { display: none; }
  </style>
</head>
<body>

<header>
  <h1>SHIVANSH MOTOR</h1>
  <p>Motor Winding & Repairing Ledger</p>
</header>

<div class="tabs">
  <button class="tab-btn active" onclick="switchTab('formTab', this)">+ Nayi Entry</button>
  <button class="tab-btn" onclick="switchTab('listTab', this)">Saved Records (<span id="count">0</span>)</button>
</div>

<div class="container">
  <!-- ENTRY FORM -->
  <div id="formTab" class="card">
    <form id="motorForm">
      <div class="section-title">1. Customer & Motor Details</div>
      <label>Customer Name *</label>
      <input type="text" id="custName" placeholder="Customer ka naam likhein" required />

      <div class="row">
        <div class="col">
          <label>Motor HP *</label>
          <select id="motorHp" required>
            <option value="0.5 HP">0.5 HP</option>
            <option value="1 HP" selected>1 HP</option>
            <option value="1.5 HP">1.5 HP</option>
            <option value="2 HP">2 HP</option>
            <option value="3 HP">3 HP</option>
            <option value="5 HP">5 HP</option>
            <option value="7.5 HP">7.5 HP</option>
            <option value="10 HP">10 HP</option>
            <option value="12.5 HP">12.5 HP</option>
            <option value="15 HP">15 HP</option>
            <option value="20 HP+">20 HP+</option>
          </select>
        </div>
        <div class="col">
          <label>Phase *</label>
          <select id="phase" required>
            <option value="Single Phase">Single Phase</option>
            <option value="Three Phase">Three Phase</option>
          </select>
        </div>
      </div>

      <div class="row">
        <div class="col">
          <label>Motor Type</label>
          <select id="motorType">
            <option value="Openwell Submersible">Openwell Submersible</option>
            <option value="Borewell Submersible">Borewell Submersible</option>
            <option value="Monoblock Pump">Monoblock Pump</option>
            <option value="Cooler / Fan">Cooler / Ceiling Fan</option>
            <option value="Industrial / Chakki">Industrial / Chakki</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div class="col">
          <label>Mobile Number</label>
          <input type="tel" id="mobile" placeholder="10 digit number" />
        </div>
      </div>

      <div class="section-title">2. Winding Data</div>
      <div class="row">
        <div class="col">
          <label>Running SWG (Gauge)</label>
          <input type="text" id="runSwg" placeholder="e.g. 21 / 19+20" />
        </div>
        <div class="col">
          <label>Starting SWG (Gauge)</label>
          <input type="text" id="startSwg" placeholder="e.g. 23 (ya NA)" />
        </div>
      </div>

      <div class="row">
        <div class="col">
          <label>Turns (R / S)</label>
          <input type="text" id="turns" placeholder="e.g. 45-50 / 60" />
        </div>
        <div class="col">
          <label>Coil Pitch</label>
          <input type="text" id="pitch" placeholder="e.g. 1-6, 1-8, 1-10" />
        </div>
      </div>

      <label>Wire Weight (Gram / Kg)</label>
      <input type="text" id="weight" placeholder="e.g. 1.450 Kg" />

      <div class="section-title">3. Hisab-Kitab (Billing)</div>
      <div class="row">
        <div class="col">
          <label>Total Charge (₹) *</label>
          <input type="number" id="totalAmt" placeholder="0" required oninput="calcDue()" />
        </div>
        <div class="col">
          <label>Jama / Advance (₹)</label>
          <input type="number" id="paidAmt" placeholder="0" oninput="calcDue()" />
        </div>
      </div>
      <label>Baaki / Due Amount (₹)</label>
      <input type="number" id="dueAmt" readonly value="0" style="font-weight:bold; color:#dc2626;" />

      <button type="submit" class="btn-save">Record Save Karein</button>
    </form>
  </div>

  <!-- SAVED RECORDS LIST -->
  <div id="listTab" class="hidden">
    <input type="text" id="searchInput" class="search-box" placeholder="Naam, HP ya Motor Type se khojein..." onkeyup="renderRecords()" />
    <div id="recordsContainer"></div>
  </div>
</div>

<script>
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  let records = JSON.parse(localStorage.getItem('shivansh_motor_records') || '[]');

  function switchTab(tabId, btn) {
    document.getElementById('formTab').classList.add('hidden');
    document.getElementById('listTab').classList.add('hidden');
    document.getElementById(tabId).classList.remove('hidden');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (tabId === 'listTab') renderRecords();
  }

  function calcDue() {
    const total = Number(document.getElementById('totalAmt').value) || 0;
    const paid = Number(document.getElementById('paidAmt').value) || 0;
    document.getElementById('dueAmt').value = Math.max(0, total - paid);
  }

  document.getElementById('motorForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const entry = {
      id: Date.now(),
      date: new Date().toLocaleDateString('hi-IN'),
      custName: document.getElementById('custName').value.trim(),
      motorHp: document.getElementById('motorHp').value,
      phase: document.getElementById('phase').value,
      motorType: document.getElementById('motorType').value,
      mobile: document.getElementById('mobile').value.trim(),
      runSwg: document.getElementById('runSwg').value.trim() || '-',
      startSwg: document.getElementById('startSwg').value.trim() || '-',
      turns: document.getElementById('turns').value.trim() || '-',
      pitch: document.getElementById('pitch').value.trim() || '-',
      weight: document.getElementById('weight').value.trim() || '-',
      totalAmt: Number(document.getElementById('totalAmt').value) || 0,
      paidAmt: Number(document.getElementById('paidAmt').value) || 0,
      dueAmt: Number(document.getElementById('dueAmt').value) || 0
    };
    records.unshift(entry);
    localStorage.setItem('shivansh_motor_records', JSON.stringify(records));
    this.reset();
    document.getElementById('dueAmt').value = 0;
    updateCount();
    alert('Data safaltapurvak save ho gaya!');
  });

  function updateCount() {
    document.getElementById('count').innerText = records.length;
  }

  function renderRecords() {
    const q = document.getElementById('searchInput').value.toLowerCase();
    const container = document.getElementById('recordsContainer');
    const filtered = records.filter(r =>
      r.custName.toLowerCase().includes(q) ||
      r.motorHp.toLowerCase().includes(q) ||
      r.motorType.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      container.innerHTML = '<div class="card" style="text-align:center;color:#64748b;">Koi record nahi mila.</div>';
      return;
    }

    container.innerHTML = filtered.map(r => `
      <div class="record-item">
        <div class="record-header">
          <span class="record-name">${r.custName}</span>
          <span class="badge">${r.motorHp} | ${r.phase}</span>
        </div>
        <div class="record-meta">
          <strong>Type:</strong> ${r.motorType} &bull; <strong>Date:</strong> ${r.date}<br/>
          ${r.mobile ? `<strong>Mob:</strong> ${r.mobile}` : ''}
        </div>
        <div class="winding-box">
          <strong>SWG (R/S):</strong> ${r.runSwg} / ${r.startSwg} &bull; <strong>Turns:</strong> ${r.turns}<br/>
          <strong>Pitch:</strong> ${r.pitch} &bull; <strong>Weight:</strong> ${r.weight}
        </div>
        <div class="money-row">
          <span>Total: ₹${r.totalAmt}</span>
          <span class="paid">Jama: ₹${r.paidAmt}</span>
          <span class="due">Baaki: ₹${r.dueAmt}</span>
        </div>
        <div class="actions">
          <button class="btn-wa" onclick="sendWhatsApp(${r.id})">WhatsApp Bill</button>
          <button class="btn-del" onclick="deleteRecord(${r.id})">Delete</button>
        </div>
      </div>
    `).join('');
  }

  function sendWhatsApp(id) {
    const r = records.find(item => item.id === id);
    if (!r) return;
    const msg = `*SHIVANSH MOTOR - Repairing Bill*\n` +
      `Customer: ${r.custName}\n` +
      `Motor: ${r.motorHp} (${r.phase}) - ${r.motorType}\n` +
      `Date: ${r.date}\n` +
      `------------------\n` +
      `Total Charge: ₹${r.totalAmt}\n` +
      `Jama (Paid): ₹${r.paidAmt}\n` +
      `*Baaki (Due): ₹${r.dueAmt}*\n` +
      `------------------\n` +
      `Dhanyawad!`;
    const phone = r.mobile ? `91${r.mobile.replace(/\D/g, '').slice(-10)}` : '';
    const url = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  }

  function deleteRecord(id) {
    if (confirm('Kya aap is record ko delete karna chahte hain?')) {
      records = records.filter(r => r.id !== id);
      localStorage.setItem('shivansh_motor_records', JSON.stringify(records));
      updateCount();
      renderRecords();
    }
  }

  updateCount();
</script>
</body>
</html>
