// ============================================
// PAGES — Fleet Management (Translated)
// ============================================

function renderFleet() {
  const vehicles = APP.data.vehicles;
  const rows = vehicles.map(v => `<tr>
    <td><strong>${v.id}</strong></td>
    <td>${v.brand} ${v.model}</td>
    <td>${v.plate}</td>
    <td>${v.year}</td>
    <td>${v.fuelType}</td>
    <td>${fmtNum(v.mileage)} km</td>
    <td>${statusBadge(v.status)}</td>
    <td>${v.driverId ? getDriverName(v.driverId) : '—'}</td>
    <td>
      <div class="btn-group">
        <button class="btn btn-ghost btn-icon btn-sm" onclick="viewVehicle('${v.id}')" title="View">${ICONS.eye}</button>
        <button class="btn btn-ghost btn-icon btn-sm" onclick="editVehicle('${v.id}')" title="Edit">${ICONS.edit}</button>
        <button class="btn btn-ghost btn-icon btn-sm" onclick="deleteVehicle('${v.id}')" title="Delete">${ICONS.trash}</button>
      </div>
    </td>
  </tr>`).join('');

  return `<div class="page-header">
    <div><h1 class="page-title">${t('fleetTitle')}</h1><p class="page-subtitle">${t('fleetSubtitle')}</p></div>
    <button class="btn btn-primary" onclick="openModal('vehicle-modal')"><span class="nav-icon" style="width:16px;height:16px">${ICONS.plus}</span> ${t('addVehicle')}</button>
  </div>
  <div class="table-container">
    <div class="table-toolbar">
      <div class="table-toolbar-left">
        <div class="table-search"><svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:var(--text-tertiary);fill:none;stroke-width:2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input placeholder="${t('searchVehicles')}" id="fleet-search" oninput="filterFleet()"></div>
        <select class="table-filter" id="fleet-status-filter" onchange="filterFleet()"><option value="">${t('allStatus')}</option><option>Active</option><option>Inactive</option><option>Maintenance</option></select>
        <select class="table-filter" id="fleet-fuel-filter" onchange="filterFleet()"><option value="">${t('allFuel')}</option><option>Diesel</option><option>Gasoline</option></select>
      </div>
    </div>
    <div style="overflow-x:auto">
    <table class="data-table" id="fleet-table">
      <thead><tr><th>${t('thId')}</th><th>${t('thVehicle')}</th><th>${t('thPlate')}</th><th>${t('thYear')}</th><th>${t('thFuel')}</th><th>${t('thMileage')}</th><th>${t('thStatus')}</th><th>${t('thDriver')}</th><th>${t('thActions')}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </div>
  ${vehicleFormModal()}`;
}

function filterFleet() {
  const search = (document.getElementById('fleet-search')?.value || '').toLowerCase();
  const status = document.getElementById('fleet-status-filter')?.value || '';
  const fuel = document.getElementById('fleet-fuel-filter')?.value || '';
  const table = document.getElementById('fleet-table');
  if (!table) return;
  const trs = table.querySelectorAll('tbody tr');
  trs.forEach(tr => {
    const text = tr.textContent.toLowerCase();
    const matchSearch = !search || text.includes(search);
    const matchStatus = !status || text.includes(status.toLowerCase());
    const matchFuel = !fuel || text.includes(fuel.toLowerCase());
    tr.style.display = matchSearch && matchStatus && matchFuel ? '' : 'none';
  });
}

function vehicleFormModal() {
  return `<div class="modal-overlay" id="vehicle-modal">
    <div class="modal">
      <div class="modal-header"><h3 class="modal-title" id="vehicle-modal-title">${t('addVehicle')}</h3><button class="modal-close" onclick="closeModal('vehicle-modal')">${ICONS.x}</button></div>
      <div class="modal-body">
        <input type="hidden" id="vf-edit-id">
        <div class="form-grid">
          <div class="form-group"><label class="form-label">Brand</label><input class="form-input" id="vf-brand" placeholder="Toyota"></div>
          <div class="form-group"><label class="form-label">Model</label><input class="form-input" id="vf-model" placeholder="Hilux"></div>
          <div class="form-group"><label class="form-label">${t('thPlate')}</label><input class="form-input" id="vf-plate" placeholder="01A123BA"></div>
          <div class="form-group"><label class="form-label">VIN</label><input class="form-input" id="vf-vin" placeholder="VIN"></div>
          <div class="form-group"><label class="form-label">${t('thYear')}</label><input class="form-input" type="number" id="vf-year" placeholder="2024"></div>
          <div class="form-group"><label class="form-label">${t('thFuel')}</label><select class="form-select" id="vf-fuel"><option>Diesel</option><option>Gasoline</option><option>Electric</option><option>Hybrid</option></select></div>
          <div class="form-group"><label class="form-label">L/100km</label><input class="form-input" type="number" step="0.1" id="vf-fuelstd" placeholder="8.5"></div>
          <div class="form-group"><label class="form-label">${t('thMileage')}</label><input class="form-input" type="number" id="vf-mileage" placeholder="0"></div>
          <div class="form-group"><label class="form-label">Insurance</label><input class="form-input" type="date" id="vf-insurance"></div>
          <div class="form-group"><label class="form-label">Inspection</label><input class="form-input" type="date" id="vf-inspection"></div>
          <div class="form-group"><label class="form-label">${t('thStatus')}</label><select class="form-select" id="vf-status"><option>Active</option><option>Inactive</option><option>Maintenance</option></select></div>
          <div class="form-group"><label class="form-label">${t('thDriver')}</label><select class="form-select" id="vf-driver"><option value="">—</option>${APP.data.drivers.map(d=>`<option value="${d.id}">${d.name}</option>`).join('')}</select></div>
        </div>
      </div>
      <div class="modal-footer"><button class="btn btn-secondary" onclick="closeModal('vehicle-modal')">${t('cancel')}</button><button class="btn btn-primary" onclick="saveVehicle()">${t('save')}</button></div>
    </div>
  </div>`;
}

function editVehicle(id) {
  const v = APP.data.vehicles.find(x=>x.id===id); if(!v)return;
  document.getElementById('vehicle-modal-title').textContent = t('fleet');
  document.getElementById('vf-edit-id').value=id;document.getElementById('vf-brand').value=v.brand;document.getElementById('vf-model').value=v.model;
  document.getElementById('vf-plate').value=v.plate;document.getElementById('vf-vin').value=v.vin;document.getElementById('vf-year').value=v.year;
  document.getElementById('vf-fuel').value=v.fuelType;document.getElementById('vf-fuelstd').value=v.fuelStandard;document.getElementById('vf-mileage').value=v.mileage;
  document.getElementById('vf-insurance').value=v.insuranceExpiry;document.getElementById('vf-inspection').value=v.inspectionDate;
  document.getElementById('vf-status').value=v.status;document.getElementById('vf-driver').value=v.driverId||'';
  openModal('vehicle-modal');
}

function saveVehicle() {
  const editId = document.getElementById('vf-edit-id').value;
  const obj = { brand:document.getElementById('vf-brand').value, model:document.getElementById('vf-model').value,
    plate:document.getElementById('vf-plate').value, vin:document.getElementById('vf-vin').value,
    year:parseInt(document.getElementById('vf-year').value)||2024, fuelType:document.getElementById('vf-fuel').value,
    fuelStandard:parseFloat(document.getElementById('vf-fuelstd').value)||8, mileage:parseInt(document.getElementById('vf-mileage').value)||0,
    insuranceExpiry:document.getElementById('vf-insurance').value, inspectionDate:document.getElementById('vf-inspection').value,
    status:document.getElementById('vf-status').value, driverId:parseInt(document.getElementById('vf-driver').value)||null,
    lat:41.31+Math.random()*0.04-0.02, lng:69.25+Math.random()*0.08-0.04 };
  if(editId){const idx=APP.data.vehicles.findIndex(v=>v.id===editId);if(idx>=0){APP.data.vehicles[idx]={...APP.data.vehicles[idx],...obj};addAudit('UPDATE',`Vehicle ${editId}`);showToast('✓','success');}}
  else{obj.id=genId('V');APP.data.vehicles.push(obj);addAudit('CREATE',`Vehicle ${obj.id}`);showToast('✓','success');}
  closeModal('vehicle-modal');render();
}

function deleteVehicle(id){if(!confirm(`Delete ${id}?`))return;APP.data.vehicles=APP.data.vehicles.filter(v=>v.id!==id);addAudit('DELETE',`Vehicle ${id}`);showToast('✓','error');render();}

function viewVehicle(id) {
  const v=APP.data.vehicles.find(x=>x.id===id);if(!v)return;
  APP._vehicleDetail={v,trips:APP.data.trips.filter(t=>t.vehicleId===id),fuels:APP.data.fuelLogs.filter(f=>f.vehicleId===id),maints:APP.data.maintenance.filter(m=>m.vehicleId===id)};
  APP.currentPage='vehicle-detail';render();
}

function renderVehicleDetail() {
  const {v,trips,fuels,maints}=APP._vehicleDetail||{};if(!v){navigateTo('fleet');return '';}
  const tripRows=trips.map(t=>`<tr><td>${t.id}</td><td>${t.from} → ${t.to}</td><td>${fmtDateTime(t.startTime)}</td><td>${statusBadge(t.status)}</td></tr>`).join('');
  const fuelRows=fuels.map(f=>`<tr><td>${f.date}</td><td>${f.liters} L</td><td>${fmtCurrency(f.cost)}</td><td>${f.station}</td></tr>`).join('');
  const maintRows=maints.map(m=>`<tr><td>${m.type}</td><td>${m.date}</td><td>${fmtCurrency(m.cost)}</td><td>${statusBadge(m.status)}</td></tr>`).join('');
  return `<div class="page-header"><div><button class="btn btn-ghost" onclick="navigateTo('fleet')">${t('back')}</button><h1 class="page-title">${v.brand} ${v.model}</h1><p class="page-subtitle">${v.plate} • ${v.id}</p></div></div>
  <div class="detail-grid" style="margin-bottom:var(--sp-5)">
    <div class="detail-item"><div class="detail-label">VIN</div><div class="detail-value">${v.vin}</div></div>
    <div class="detail-item"><div class="detail-label">${t('thYear')}</div><div class="detail-value">${v.year}</div></div>
    <div class="detail-item"><div class="detail-label">${t('thFuel')}</div><div class="detail-value">${v.fuelType} (${v.fuelStandard} L/100km)</div></div>
    <div class="detail-item"><div class="detail-label">${t('thMileage')}</div><div class="detail-value">${fmtNum(v.mileage)} km</div></div>
    <div class="detail-item"><div class="detail-label">${t('thStatus')}</div><div class="detail-value">${statusBadge(v.status)}</div></div>
    <div class="detail-item"><div class="detail-label">${t('thDriver')}</div><div class="detail-value">${v.driverId?getDriverName(v.driverId):'—'}</div></div>
  </div>
  <div class="table-container" style="margin-bottom:var(--sp-5)"><table class="data-table"><thead><tr><th>Trip</th><th>${t('thRoute')}</th><th>${t('thDate')}</th><th>${t('thStatus')}</th></tr></thead><tbody>${tripRows||'<tr><td colspan="4" style="text-align:center;color:var(--text-tertiary)">—</td></tr>'}</tbody></table></div>
  <div class="table-container" style="margin-bottom:var(--sp-5)"><table class="data-table"><thead><tr><th>${t('thDate')}</th><th>${t('thLiters')}</th><th>${t('thCost')}</th><th>${t('thStation')}</th></tr></thead><tbody>${fuelRows||'<tr><td colspan="4" style="text-align:center;color:var(--text-tertiary)">—</td></tr>'}</tbody></table></div>
  <div class="table-container"><table class="data-table"><thead><tr><th>${t('thType')}</th><th>${t('thDate')}</th><th>${t('thCost')}</th><th>${t('thStatus')}</th></tr></thead><tbody>${maintRows||'<tr><td colspan="4" style="text-align:center;color:var(--text-tertiary)">—</td></tr>'}</tbody></table></div>`;
}
