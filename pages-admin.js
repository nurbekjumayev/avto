// ============================================
// PAGES — Reports, Users, Audit (Translated)
// ============================================

function renderReports() {
  return `<div class="page-header"><div><h1 class="page-title">${t('reportsTitle')}</h1><p class="page-subtitle">${t('reportsSubtitle')}</p></div></div>
  <div class="report-config">
    <div class="form-group"><label class="form-label">${t('rptType')}</label>
      <select class="form-select" id="rpt-type">
        <option value="vehicle">${t('rptVehicle')}</option>
        <option value="driver">${t('rptDriver')}</option>
        <option value="trip">${t('rptTrip')}</option>
        <option value="fuel">${t('rptFuel')}</option>
        <option value="maintenance">${t('rptMaintenance')}</option>
      </select></div>
    <div class="form-group"><label class="form-label">${t('dateFrom')}</label><input class="form-input" type="date" id="rpt-from" value="2026-01-01"></div>
    <div class="form-group"><label class="form-label">${t('dateTo')}</label><input class="form-input" type="date" id="rpt-to" value="2026-03-08"></div>
    <div class="form-group"><label class="form-label">&nbsp;</label><button class="btn btn-primary" onclick="generateReport()">${t('generateReport')}</button></div>
  </div>
  <div id="report-output"></div>
  <div class="export-btns" style="margin-top:var(--sp-4)">
    <button class="btn btn-secondary" onclick="exportReportCSV()"><span class="nav-icon" style="width:16px;height:16px">${ICONS.download}</span> CSV</button>
    <button class="btn btn-secondary" onclick="exportReportExcel()"><span class="nav-icon" style="width:16px;height:16px">${ICONS.download}</span> Excel</button>
    <button class="btn btn-secondary" onclick="exportReportPDF()"><span class="nav-icon" style="width:16px;height:16px">${ICONS.download}</span> PDF</button>
  </div>`;
}

let _rptHeaders = [], _rptRows = [], _rptTitle = '';

function generateReport() {
  const type = document.getElementById('rpt-type').value;
  const out = document.getElementById('report-output');
  if (!out) return;

  if (type === 'vehicle') {
    _rptTitle = t('rptVehicle');
    _rptHeaders = [t('thId'),'Brand','Model',t('thPlate'),t('thMileage'),t('thStatus'),t('thFuel')];
    _rptRows = APP.data.vehicles.map(v => [v.id,v.brand,v.model,v.plate,v.mileage,v.status,v.fuelType]);
  } else if (type === 'driver') {
    _rptTitle = t('rptDriver');
    _rptHeaders = [t('thName'),t('thLicense'),t('thCategory'),t('thPhone'),'Trips','Distance','Performance','Violations'];
    _rptRows = APP.data.drivers.map(d => [d.name,d.license,d.category,d.phone,d.totalTrips,d.totalDistance,d.performance+'%',d.violations]);
  } else if (type === 'trip') {
    _rptTitle = t('rptTrip');
    _rptHeaders = [t('thId'),t('thVehicle'),t('thDriver'),t('thRoute'),t('thPurpose'),t('thStatus'),t('thStart'),'End'];
    _rptRows = APP.data.trips.map(tr => [tr.id,tr.vehicleId,getDriverName(tr.driverId),tr.from,tr.to,tr.purpose,tr.status,fmtDateTime(tr.startTime),fmtDateTime(tr.endTime)]);
  } else if (type === 'fuel') {
    _rptTitle = t('rptFuel');
    _rptHeaders = [t('thId'),t('thVehicle'),t('thDriver'),t('thDate'),t('thLiters'),t('thCost'),t('thStation'),t('thType')];
    _rptRows = APP.data.fuelLogs.map(f => [f.id,f.vehicleId,f.driverId?getDriverName(f.driverId):'—',f.date,f.liters,f.cost,f.station,f.type]);
  } else {
    _rptTitle = t('rptMaintenance');
    _rptHeaders = [t('thId'),t('thVehicle'),t('thType'),t('thDate'),t('thNext'),t('thCost'),t('thStatus'),t('thMechanic')];
    _rptRows = APP.data.maintenance.map(m => [m.id,m.vehicleId,m.type,m.date,m.nextDate,m.cost,m.status,m.mechanic]);
  }

  const thHtml = _rptHeaders.map(h => `<th>${h}</th>`).join('');
  const trHtml = _rptRows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('');
  out.innerHTML = `<div class="table-container"><div class="table-toolbar"><div class="table-toolbar-left"><strong>${_rptTitle}</strong> — ${_rptRows.length} records</div></div>
    <div style="overflow-x:auto"><table class="data-table"><thead><tr>${thHtml}</tr></thead><tbody>${trHtml}</tbody></table></div></div>`;
  showToast('✓', 'success');
}

function exportReportCSV() { if(!_rptRows.length){showToast('!','warning');return;} exportCSV(_rptHeaders,_rptRows,_rptTitle.replace(/ /g,'_')+'.csv'); showToast('CSV','success'); }
function exportReportExcel() { if(!_rptRows.length){showToast('!','warning');return;} exportExcel(_rptHeaders,_rptRows,_rptTitle.replace(/ /g,'_')+'.xlsx'); showToast('Excel','success'); }
function exportReportPDF() { if(!_rptRows.length){showToast('!','warning');return;} exportPDF(_rptTitle,_rptHeaders,_rptRows,_rptTitle.replace(/ /g,'_')+'.pdf'); showToast('PDF','success'); }

// ============================================
// User Management
// ============================================
function renderUsers() {
  const rows = MOCK.users.map(u => `<tr>
    <td>${u.id}</td>
    <td><div style="display:flex;align-items:center;gap:8px"><div class="user-avatar" style="width:28px;height:28px;font-size:10px">${u.avatar}</div>${u.name}</div></td>
    <td>${u.email}</td>
    <td>${roleBadge(u.role)}</td>
    <td><div class="btn-group">
      <button class="btn btn-ghost btn-icon btn-sm" onclick="editUser(${u.id})">${ICONS.edit}</button>
    </div></td>
  </tr>`).join('');

  return `<div class="page-header">
    <div><h1 class="page-title">${t('usersTitle')}</h1><p class="page-subtitle">${t('usersSubtitle')}</p></div>
    <button class="btn btn-primary" onclick="openModal('user-modal')"><span class="nav-icon" style="width:16px;height:16px">${ICONS.plus}</span> ${t('addUser')}</button>
  </div>
  <div class="table-container">
    <div style="overflow-x:auto"><table class="data-table"><thead><tr><th>${t('thId')}</th><th>${t('thName')}</th><th>${t('thEmail')}</th><th>${t('thRole')}</th><th>${t('thActions')}</th></tr></thead><tbody>${rows}</tbody></table></div>
  </div>
  <div style="margin-top:var(--sp-6)">
    <h3 style="font-size:15px;font-weight:700;margin-bottom:var(--sp-3)">${t('rolePermissions')}</h3>
    <div class="table-container"><div style="overflow-x:auto"><table class="data-table"><thead><tr><th>${t('module')}</th><th>Admin</th><th>Manager</th><th>Dispatcher</th><th>Driver</th><th>Viewer</th></tr></thead><tbody>
    ${['dashboard','fleet','drivers','trips','monitoring','fuel','maintenance','reports','users','notifications','audit'].map(m => {
      const row = ['admin','manager','dispatcher','driver','viewer'].map(r => MOCK.permissions[r].includes(m) ? '<td style="color:var(--accent-500);font-weight:700">✓</td>' : '<td style="color:var(--text-tertiary)">✗</td>').join('');
      return `<tr><td style="text-transform:capitalize;font-weight:600">${m}</td>${row}</tr>`;
    }).join('')}
    </tbody></table></div></div>
  </div>
  <div class="modal-overlay" id="user-modal"><div class="modal">
    <div class="modal-header"><h3 class="modal-title">${t('addUser')}</h3><button class="modal-close" onclick="closeModal('user-modal')">${ICONS.x}</button></div>
    <div class="modal-body"><div class="form-grid">
      <div class="form-group"><label class="form-label">${t('thName')}</label><input class="form-input" id="uf-name" placeholder="${t('thName')}"></div>
      <div class="form-group"><label class="form-label">${t('thEmail')}</label><input class="form-input" id="uf-email" placeholder="email@fleet.uz"></div>
      <div class="form-group"><label class="form-label">${t('thRole')}</label><select class="form-select" id="uf-role"><option value="admin">${t('roleAdmin')}</option><option value="manager">${t('roleManager')}</option><option value="dispatcher">${t('roleDispatcher')}</option><option value="driver">${t('roleDriver')}</option><option value="viewer">${t('roleViewer')}</option></select></div>
      <div class="form-group"><label class="form-label">${t('password')}</label><input class="form-input" type="password" id="uf-pass" placeholder="${t('password')}"></div>
    </div></div>
    <div class="modal-footer"><button class="btn btn-secondary" onclick="closeModal('user-modal')">${t('cancel')}</button><button class="btn btn-primary" onclick="saveUser()">${t('save')}</button></div>
  </div></div>`;
}

function saveUser() {
  const name = document.getElementById('uf-name').value;
  const email = document.getElementById('uf-email').value;
  const role = document.getElementById('uf-role').value;
  if(!name||!email) { showToast('!','warning'); return; }
  MOCK.users.push({id:MOCK.users.length+1, name, email, role, avatar: name.split(' ').map(w=>w[0]).join('').substring(0,2), password:'password'});
  addAudit('CREATE', `User ${name}`); showToast('✓','success'); closeModal('user-modal'); render();
}

function editUser(id) { showToast('#'+id,'info'); }

// ============================================
// Audit Log
// ============================================
function renderAudit() {
  const entries = APP.data.auditLog.map(a => `<div class="audit-entry">
    <span class="audit-action audit-${a.action.toLowerCase()}">${a.action}</span>
    <span style="flex:1"><strong>${a.user}</strong> — ${a.target}</span>
    <span style="color:var(--text-tertiary);font-size:12px">${fmtDateTime(a.time)}</span>
  </div>`).join('');

  return `<div class="page-header"><div><h1 class="page-title">${t('auditTitle')}</h1><p class="page-subtitle">${t('auditSubtitle')}</p></div></div>
  <div class="table-container"><div class="table-toolbar"><div class="table-toolbar-left">
    <div class="table-search"><svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:var(--text-tertiary);fill:none;stroke-width:2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input placeholder="${t('searchAudit')}" oninput="filterAudit(this.value)"></div>
  </div></div><div id="audit-entries">${entries}</div></div>`;
}

function filterAudit(q) {
  document.querySelectorAll('.audit-entry').forEach(e => {
    e.style.display = e.textContent.toLowerCase().includes(q.toLowerCase()) ? '' : 'none';
  });
}
