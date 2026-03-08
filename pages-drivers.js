// ============================================
// PAGES — Driver Management (Translated)
// ============================================

function renderDrivers() {
  const rows = APP.data.drivers.map(d => `<tr>
    <td><strong>${d.name}</strong></td>
    <td>${d.license}</td>
    <td>${d.category}</td>
    <td>${fmtDate(d.licenseExpiry)}</td>
    <td>${d.phone}</td>
    <td>${d.vehicleId ? getVehicleLabel(d.vehicleId) : '—'}</td>
    <td><div style="display:flex;align-items:center;gap:6px"><div style="width:${d.performance}%;max-width:60px;height:6px;border-radius:3px;background:${d.performance>=90?'var(--accent-500)':d.performance>=80?'var(--primary-500)':'var(--warning-500)'}"></div> ${d.performance}%</div></td>
    <td>
      <div class="btn-group">
        <button class="btn btn-ghost btn-icon btn-sm" onclick="viewDriver(${d.id})" title="${t('view')}">${ICONS.eye}</button>
        <button class="btn btn-ghost btn-icon btn-sm" onclick="editDriver(${d.id})" title="${t('edit')}">${ICONS.edit}</button>
        <button class="btn btn-ghost btn-icon btn-sm" onclick="deleteDriver(${d.id})" title="${t('delete')}">${ICONS.trash}</button>
      </div>
    </td>
  </tr>`).join('');

  return `<div class="page-header">
    <div><h1 class="page-title">${t('driversTitle')}</h1><p class="page-subtitle">${t('driversSubtitle')}</p></div>
    <button class="btn btn-primary" onclick="openModal('driver-modal')"><span class="nav-icon" style="width:16px;height:16px">${ICONS.plus}</span> ${t('addDriver')}</button>
  </div>
  <div class="table-container">
    <div class="table-toolbar"><div class="table-toolbar-left">
      <div class="table-search"><svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:var(--text-tertiary);fill:none;stroke-width:2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input placeholder="${t('searchDrivers')}" oninput="filterTable(this,'driver-table')"></div>
    </div></div>
    <div style="overflow-x:auto"><table class="data-table" id="driver-table"><thead><tr><th>${t('thName')}</th><th>${t('thLicense')}</th><th>${t('thCategory')}</th><th>${t('thLicenseExp')}</th><th>${t('thPhone')}</th><th>${t('thVehicle')}</th><th>${t('thPerformance')}</th><th>${t('thActions')}</th></tr></thead><tbody>${rows}</tbody></table></div>
  </div>
  ${driverFormModal()}`;
}

function driverFormModal() {
  return `<div class="modal-overlay" id="driver-modal"><div class="modal">
    <div class="modal-header"><h3 class="modal-title" id="driver-modal-title">${t('addDriver')}</h3><button class="modal-close" onclick="closeModal('driver-modal')">${ICONS.x}</button></div>
    <div class="modal-body"><input type="hidden" id="df-edit-id"><div class="form-grid">
      <div class="form-group"><label class="form-label">${t('thName')}</label><input class="form-input" id="df-name" placeholder="${t('thName')}"></div>
      <div class="form-group"><label class="form-label">Passport</label><input class="form-input" id="df-passport" placeholder="AA1234567"></div>
      <div class="form-group"><label class="form-label">${t('thLicense')}</label><input class="form-input" id="df-license" placeholder="DL-001234"></div>
      <div class="form-group"><label class="form-label">${t('thCategory')}</label><input class="form-input" id="df-category" placeholder="B, C"></div>
      <div class="form-group"><label class="form-label">${t('thLicenseExp')}</label><input class="form-input" type="date" id="df-licexp"></div>
      <div class="form-group"><label class="form-label">${t('thPhone')}</label><input class="form-input" id="df-phone" placeholder="+998..."></div>
      <div class="form-group"><label class="form-label">Employment Date</label><input class="form-input" type="date" id="df-employment"></div>
      <div class="form-group"><label class="form-label">${t('thVehicle')}</label><select class="form-select" id="df-vehicle"><option value="">None</option>${APP.data.vehicles.map(v=>`<option value="${v.id}">${v.brand} ${v.model} (${v.plate})</option>`).join('')}</select></div>
    </div></div>
    <div class="modal-footer"><button class="btn btn-secondary" onclick="closeModal('driver-modal')">${t('cancel')}</button><button class="btn btn-primary" onclick="saveDriver()">${t('save')}</button></div>
  </div></div>`;
}

function editDriver(id) {
  const d = APP.data.drivers.find(x=>x.id===id); if(!d)return;
  document.getElementById('driver-modal-title').textContent = t('edit');
  document.getElementById('df-edit-id').value=id;
  document.getElementById('df-name').value=d.name;
  document.getElementById('df-passport').value=d.passport;
  document.getElementById('df-license').value=d.license;
  document.getElementById('df-category').value=d.category;
  document.getElementById('df-licexp').value=d.licenseExpiry;
  document.getElementById('df-phone').value=d.phone;
  document.getElementById('df-employment').value=d.employment;
  document.getElementById('df-vehicle').value=d.vehicleId||'';
  openModal('driver-modal');
}

function saveDriver() {
  const editId = parseInt(document.getElementById('df-edit-id').value);
  const obj = { name:document.getElementById('df-name').value, passport:document.getElementById('df-passport').value,
    license:document.getElementById('df-license').value, category:document.getElementById('df-category').value,
    licenseExpiry:document.getElementById('df-licexp').value, phone:document.getElementById('df-phone').value,
    employment:document.getElementById('df-employment').value, vehicleId:document.getElementById('df-vehicle').value||null };
  if(editId) {
    const idx=APP.data.drivers.findIndex(d=>d.id===editId);
    if(idx>=0){APP.data.drivers[idx]={...APP.data.drivers[idx],...obj};addAudit('UPDATE',`Driver ${obj.name}`);showToast('✓','success');}
  } else {
    obj.id=APP.data.drivers.length+1;obj.performance=85;obj.violations=0;obj.totalTrips=0;obj.totalDistance=0;
    APP.data.drivers.push(obj);addAudit('CREATE',`Driver ${obj.name}`);showToast('✓','success');
  }
  closeModal('driver-modal');render();
}

function deleteDriver(id){if(!confirm(`${t('delete')}?`))return;APP.data.drivers=APP.data.drivers.filter(d=>d.id!==id);addAudit('DELETE',`Driver #${id}`);showToast('✓','error');render();}

function viewDriver(id) {
  const d = APP.data.drivers.find(x=>x.id===id); if(!d)return;
  const trips = APP.data.trips.filter(t=>t.driverId===id);
  APP._driverDetail = {d,trips};
  APP.currentPage = 'driver-detail';
  render();
}

function renderDriverDetail() {
  const {d,trips} = APP._driverDetail||{}; if(!d){navigateTo('drivers');return '';}
  const tripRows = trips.map(t=>`<tr><td>${t.id}</td><td>${t.from} → ${t.to}</td><td>${fmtDateTime(t.startTime)}</td><td>${statusBadge(t.status)}</td></tr>`).join('');
  return `<div class="page-header"><div><button class="btn btn-ghost" onclick="navigateTo('drivers')">${t('back')}</button></div></div>
  <div class="profile-header">
    <div class="profile-avatar">${d.name.split(' ').map(w=>w[0]).join('')}</div>
    <div class="profile-info"><div class="profile-name">${d.name}</div><div class="profile-role">Driver • License: ${d.license} (${d.category})</div>
    <div class="profile-stats">
      <div class="profile-stat"><div class="profile-stat-value">${d.totalTrips}</div><div class="profile-stat-label">Trips</div></div>
      <div class="profile-stat"><div class="profile-stat-value">${fmtNum(d.totalDistance)}</div><div class="profile-stat-label">KM</div></div>
      <div class="profile-stat"><div class="profile-stat-value">${d.performance}%</div><div class="profile-stat-label">Score</div></div>
      <div class="profile-stat"><div class="profile-stat-value">${d.violations}</div><div class="profile-stat-label">Violations</div></div>
    </div></div>
  </div>
  <div class="detail-grid" style="margin-bottom:var(--sp-5)">
    <div class="detail-item"><div class="detail-label">Passport</div><div class="detail-value">${d.passport}</div></div>
    <div class="detail-item"><div class="detail-label">${t('thPhone')}</div><div class="detail-value">${d.phone}</div></div>
    <div class="detail-item"><div class="detail-label">${t('thLicenseExp')}</div><div class="detail-value">${fmtDate(d.licenseExpiry)}</div></div>
    <div class="detail-item"><div class="detail-label">Employment</div><div class="detail-value">${fmtDate(d.employment)}</div></div>
    <div class="detail-item"><div class="detail-label">${t('thVehicle')}</div><div class="detail-value">${d.vehicleId?getVehicleLabel(d.vehicleId):'Unassigned'}</div></div>
  </div>
  <h3 style="font-size:15px;font-weight:700;margin-bottom:var(--sp-3)">Trip History</h3>
  <div class="table-container"><table class="data-table"><thead><tr><th>Trip</th><th>${t('thRoute')}</th><th>${t('thDate')}</th><th>${t('thStatus')}</th></tr></thead><tbody>${tripRows||`<tr><td colspan="4" style="text-align:center;color:var(--text-tertiary)">—</td></tr>`}</tbody></table></div>`;
}
