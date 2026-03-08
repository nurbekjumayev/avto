// ============================================
// PAGES — Trip Management & GPS Monitoring (Translated)
// ============================================

function renderTrips() {
  const counts = { Requested: 0, Approved: 0, 'In Progress': 0, Completed: 0 };
  APP.data.trips.forEach(t => { if (counts[t.status] !== undefined) counts[t.status]++; });
  const rows = APP.data.trips.map(tr => `<tr>
    <td><strong>${tr.id}</strong></td>
    <td>${getVehicleLabel(tr.vehicleId)}</td>
    <td>${getDriverName(tr.driverId)}</td>
    <td>${tr.from} → ${tr.to}</td>
    <td>${tr.purpose}</td>
    <td>${fmtDateTime(tr.startTime)}</td>
    <td>${statusBadge(tr.status)}</td>
    <td><div class="btn-group">
      ${tr.status==='Requested'?`<button class="btn btn-success btn-sm" onclick="approveTrip('${tr.id}')">${t('approve')}</button><button class="btn btn-danger btn-sm" onclick="rejectTrip('${tr.id}')">${t('reject')}</button>`:''}
      ${tr.status==='Approved'?`<button class="btn btn-primary btn-sm" onclick="startTrip('${tr.id}')">${t('start')}</button>`:''}
      ${tr.status==='In Progress'?`<button class="btn btn-success btn-sm" onclick="completeTrip('${tr.id}')">${t('complete')}</button>`:''}
      <button class="btn btn-ghost btn-icon btn-sm" onclick="viewTripDetail('${tr.id}')">${ICONS.eye}</button>
    </div></td>
  </tr>`).join('');

  return `<div class="page-header">
    <div><h1 class="page-title">${t('tripsTitle')}</h1><p class="page-subtitle">${t('tripsSubtitle')}</p></div>
    <button class="btn btn-primary" onclick="openModal('trip-modal')"><span class="nav-icon" style="width:16px;height:16px">${ICONS.plus}</span> ${t('newTrip')}</button>
  </div>
  <div class="pipeline stagger-animation">
    <div class="pipeline-stage animate-fade-in"><div class="pipeline-stage-label">${t('requested')}</div><div class="pipeline-stage-count">${counts.Requested}</div></div>
    <div class="pipeline-stage animate-fade-in"><div class="pipeline-stage-label">${t('approved')}</div><div class="pipeline-stage-count">${counts.Approved}</div></div>
    <div class="pipeline-stage animate-fade-in"><div class="pipeline-stage-label">${t('inProgress')}</div><div class="pipeline-stage-count">${counts['In Progress']}</div></div>
    <div class="pipeline-stage animate-fade-in"><div class="pipeline-stage-label">${t('completed')}</div><div class="pipeline-stage-count">${counts.Completed}</div></div>
  </div>
  <div class="table-container">
    <div class="table-toolbar"><div class="table-toolbar-left">
      <div class="table-search"><svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:var(--text-tertiary);fill:none;stroke-width:2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input placeholder="${t('searchTrips')}" oninput="filterTable(this,'trip-table')"></div>
      <select class="table-filter" onchange="filterTripStatus(this.value)"><option value="">${t('allStatus')}</option><option>Requested</option><option>Approved</option><option>In Progress</option><option>Completed</option></select>
    </div></div>
    <div style="overflow-x:auto"><table class="data-table" id="trip-table"><thead><tr><th>${t('thId')}</th><th>${t('thVehicle')}</th><th>${t('thDriver')}</th><th>${t('thRoute')}</th><th>${t('thPurpose')}</th><th>${t('thStart')}</th><th>${t('thStatus')}</th><th>${t('thActions')}</th></tr></thead><tbody>${rows}</tbody></table></div>
  </div>
  ${tripFormModal()}`;
}

function filterTripStatus(v) {
  document.querySelectorAll('#trip-table tbody tr').forEach(tr => {
    tr.style.display = !v || tr.textContent.includes(v) ? '' : 'none';
  });
}

function tripFormModal() {
  return `<div class="modal-overlay" id="trip-modal"><div class="modal">
    <div class="modal-header"><h3 class="modal-title">${t('newTrip')}</h3><button class="modal-close" onclick="closeModal('trip-modal')">${ICONS.x}</button></div>
    <div class="modal-body"><div class="form-grid">
      <div class="form-group"><label class="form-label">${t('thVehicle')}</label><select class="form-select" id="tf-vehicle">${APP.data.vehicles.filter(v=>v.status==='Active').map(v=>`<option value="${v.id}">${v.brand} ${v.model} (${v.plate})</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">${t('thDriver')}</label><select class="form-select" id="tf-driver">${APP.data.drivers.map(d=>`<option value="${d.id}">${d.name}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">From</label><input class="form-input" id="tf-from" placeholder="Start location"></div>
      <div class="form-group"><label class="form-label">To</label><input class="form-input" id="tf-to" placeholder="Destination"></div>
      <div class="form-group full-width"><label class="form-label">${t('thPurpose')}</label><input class="form-input" id="tf-purpose" placeholder="Trip purpose"></div>
    </div></div>
    <div class="modal-footer"><button class="btn btn-secondary" onclick="closeModal('trip-modal')">${t('cancel')}</button><button class="btn btn-primary" onclick="createTrip()">${t('save')}</button></div>
  </div></div>`;
}

function createTrip() {
  const tr = { id: genId('T'), vehicleId: document.getElementById('tf-vehicle').value, driverId: parseInt(document.getElementById('tf-driver').value),
    from: document.getElementById('tf-from').value, to: document.getElementById('tf-to').value, purpose: document.getElementById('tf-purpose').value,
    status: 'Requested', startTime: null, endTime: null, odometerStart: null, odometerEnd: null, fuelIssued: null, fuelConsumed: null };
  APP.data.trips.push(tr); addAudit('CREATE', `Trip ${tr.id} requested`); showToast('✓', 'success');
  closeModal('trip-modal'); render();
}

function approveTrip(id) { updateTripStatus(id, 'Approved', 'approved'); }
function rejectTrip(id) { updateTripStatus(id, 'Rejected', 'rejected'); }
function startTrip(id) {
  const tr = APP.data.trips.find(x=>x.id===id); if(!tr)return;
  tr.status = 'In Progress'; tr.startTime = new Date().toISOString();
  const v = APP.data.vehicles.find(x=>x.id===tr.vehicleId); tr.odometerStart = v ? v.mileage : 0;
  addAudit('UPDATE', `Trip ${id} started`); showToast('✓', 'success'); render();
}
function completeTrip(id) {
  const tr = APP.data.trips.find(x=>x.id===id); if(!tr)return;
  tr.status = 'Completed'; tr.endTime = new Date().toISOString();
  tr.odometerEnd = (tr.odometerStart||0) + Math.floor(Math.random()*300+50);
  tr.fuelConsumed = Math.round(((tr.odometerEnd-tr.odometerStart)/100)*8*10)/10;
  tr.fuelIssued = tr.fuelConsumed + Math.round(Math.random()*5);
  addAudit('UPDATE', `Trip ${id} completed`); showToast('✓', 'success'); render();
}
function updateTripStatus(id, status, label) {
  const tr = APP.data.trips.find(x=>x.id===id); if(tr){tr.status=status;addAudit('UPDATE',`Trip ${id} ${label}`);showToast('✓','success');render();}
}

function viewTripDetail(id) {
  const tr = APP.data.trips.find(x=>x.id===id); if(!tr)return;
  const dist = tr.odometerEnd && tr.odometerStart ? tr.odometerEnd - tr.odometerStart : null;
  alert(`Trip ${tr.id}\nRoute: ${tr.from} → ${tr.to}\nPurpose: ${tr.purpose}\nStatus: ${tr.status}\nDistance: ${dist ? dist+' km' : 'N/A'}\nFuel: ${tr.fuelConsumed ? tr.fuelConsumed+'L' : 'N/A'}`);
}

// ============================================
// GPS Monitoring Page
// ============================================
function renderMonitoring() {
  const vehicleCards = APP.data.vehicles.map(v => {
    const speed = v.status === 'Active' ? Math.floor(Math.random()*80+20) : 0;
    const st = v.status === 'Active' ? (speed > 5 ? 'Moving' : 'Idle') : 'Stopped';
    return `<div class="map-vehicle-card" onclick="focusVehicle(${v.lat},${v.lng},'${v.id}')">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
        <strong style="font-size:13px">${v.brand} ${v.model}</strong>
        ${statusBadge(v.status)}
      </div>
      <div style="font-size:12px;color:var(--text-secondary)">${v.plate}</div>
      <div style="display:flex;gap:12px;margin-top:8px;font-size:11px;color:var(--text-tertiary)">
        <span>🏎 ${speed} km/h</span><span>📍 ${st}</span>
      </div>
    </div>`;
  }).join('');

  return `<div class="page-header"><div><h1 class="page-title">${t('monitoringTitle')}</h1><p class="page-subtitle">${t('monitoringSubtitle')}</p></div></div>
  <div class="map-fullscreen">
    <div id="live-map" style="height:100%;min-height:500px"></div>
    <div class="map-sidebar-panel">
      <h3 style="font-size:14px;font-weight:700;margin-bottom:var(--sp-3)">${t('vehicles')}</h3>
      <div class="table-search" style="margin-bottom:var(--sp-3)"><svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:var(--text-tertiary);fill:none;stroke-width:2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input placeholder="${t('filter')}" style="width:100%" oninput="filterMapCards(this.value)"></div>
      <div id="map-vehicle-cards">${vehicleCards}</div>
    </div>
  </div>`;
}

function initLiveMap() {
  if (typeof L === 'undefined') return;
  const el = document.getElementById('live-map');
  if (!el || el._leaflet_id) return;
  APP.map = L.map(el).setView([41.311, 69.279], 12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(APP.map);
  APP.data.vehicles.forEach(v => {
    if (v.lat && v.lng) {
      const color = v.status === 'Active' ? '#10b981' : v.status === 'Maintenance' ? '#f59e0b' : '#94a3b8';
      const ic = L.divIcon({ className: '', html: `<div style="width:32px;height:32px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;color:white;font-size:11px;font-weight:700">${v.id.split('-')[1]}</div>`, iconSize: [32, 32], iconAnchor: [16, 16] });
      L.marker([v.lat, v.lng], { icon: ic }).addTo(APP.map).bindPopup(`<b>${v.brand} ${v.model}</b><br>${v.plate}<br>${t('thStatus')}: ${v.status}`);
    }
  });
  setTimeout(() => APP.map.invalidateSize(), 300);
}

function focusVehicle(lat, lng, id) {
  if (APP.map) { APP.map.setView([lat, lng], 15); }
  document.querySelectorAll('.map-vehicle-card').forEach(c => c.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
}

function filterMapCards(q) {
  document.querySelectorAll('.map-vehicle-card').forEach(c => {
    c.style.display = c.textContent.toLowerCase().includes(q.toLowerCase()) ? '' : 'none';
  });
}
