// ============================================
// PAGES — Fuel Management & Maintenance (Translated)
// ============================================

function renderFuel() {
  const totalLiters = APP.data.fuelLogs.reduce((s,f)=>s+f.liters,0);
  const totalCost = APP.data.fuelLogs.reduce((s,f)=>s+f.cost,0);
  const rows = APP.data.fuelLogs.map(f => `<tr>
    <td><strong>${f.id}</strong></td>
    <td>${getVehicleLabel(f.vehicleId)}</td>
    <td>${f.driverId ? getDriverName(f.driverId) : '—'}</td>
    <td>${f.date}</td>
    <td>${f.liters} L</td>
    <td>${fmtCurrency(f.cost)}</td>
    <td>${f.station}</td>
    <td>${f.type}</td>
    <td><div class="btn-group">
      <button class="btn btn-ghost btn-icon btn-sm" onclick="editFuel('${f.id}')" title="${t('edit')}">${ICONS.edit}</button>
      <button class="btn btn-ghost btn-icon btn-sm" onclick="deleteFuel('${f.id}')" title="${t('delete')}">${ICONS.trash}</button>
    </div></td>
  </tr>`).join('');

  // anomaly check
  const anomalies = APP.data.fuelLogs.filter(f => {
    const v = APP.data.vehicles.find(x=>x.id===f.vehicleId);
    return v && f.liters > v.fuelStandard * 3;
  });

  return `<div class="page-header">
    <div><h1 class="page-title">${t('fuelTitle')}</h1><p class="page-subtitle">${t('fuelSubtitle')}</p></div>
    <button class="btn btn-primary" onclick="openModal('fuel-modal')"><span class="nav-icon" style="width:16px;height:16px">${ICONS.plus}</span> ${t('logFuel')}</button>
  </div>
  <div class="stats-grid stagger-animation">
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--primary-500)">
      <div class="stat-info"><div class="stat-label">${t('totalFuel')}</div><div class="stat-value">${fmtNum(totalLiters)} L</div></div>
      <div class="stat-icon" style="background:rgba(99,102,241,0.1);color:var(--primary-500)">${ICONS.fuel}</div>
    </div>
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--accent-500)">
      <div class="stat-info"><div class="stat-label">${t('totalCost')}</div><div class="stat-value">${fmtNum(totalCost)}</div><div class="stat-change down">UZS</div></div>
      <div class="stat-icon" style="background:rgba(16,185,129,0.1);color:var(--accent-500)">${ICONS.chart}</div>
    </div>
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--warning-500)">
      <div class="stat-info"><div class="stat-label">${t('fuelEntries')}</div><div class="stat-value">${APP.data.fuelLogs.length}</div></div>
      <div class="stat-icon" style="background:rgba(245,158,11,0.1);color:var(--warning-500)">${ICONS.clipboard}</div>
    </div>
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--danger-500)">
      <div class="stat-info"><div class="stat-label">${t('anomalies')}</div><div class="stat-value">${anomalies.length}</div><div class="stat-change ${anomalies.length?'down':'up'}">${anomalies.length?'⚠ review needed':'✓ normal'}</div></div>
      <div class="stat-icon" style="background:rgba(239,68,68,0.1);color:var(--danger-500)">${ICONS.alertTriangle}</div>
    </div>
  </div>
  <div class="charts-grid" style="margin-bottom:var(--sp-5)">
    <div class="chart-container"><div class="chart-header"><span class="chart-title">${t('monthlyFuel')}</span></div><div class="chart-canvas"><canvas id="chart-fuel-page"></canvas></div></div>
    <div class="chart-container"><div class="chart-header"><span class="chart-title">${t('fuelByVehicle')}</span></div><div class="chart-canvas"><canvas id="chart-fuel-vehicle"></canvas></div></div>
  </div>
  <div class="table-container">
    <div class="table-toolbar"><div class="table-toolbar-left">
      <div class="table-search"><svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:var(--text-tertiary);fill:none;stroke-width:2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input placeholder="${t('searchFuel')}" oninput="filterTable(this,'fuel-table')"></div>
    </div></div>
    <div style="overflow-x:auto"><table class="data-table" id="fuel-table"><thead><tr><th>${t('thId')}</th><th>${t('thVehicle')}</th><th>${t('thDriver')}</th><th>${t('thDate')}</th><th>${t('thLiters')}</th><th>${t('thCost')}</th><th>${t('thStation')}</th><th>${t('thType')}</th><th>${t('thActions')}</th></tr></thead><tbody>${rows}</tbody></table></div>
  </div>
  ${fuelFormModal()}`;
}

function fuelFormModal() {
  return `<div class="modal-overlay" id="fuel-modal"><div class="modal">
    <div class="modal-header"><h3 class="modal-title">${t('logFuel')}</h3><button class="modal-close" onclick="closeModal('fuel-modal')">${ICONS.x}</button></div>
    <div class="modal-body"><input type="hidden" id="ff-edit-id"><div class="form-grid">
      <div class="form-group"><label class="form-label">${t('thVehicle')}</label><select class="form-select" id="ff-vehicle">${APP.data.vehicles.map(v=>`<option value="${v.id}">${v.brand} ${v.model}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">${t('thDriver')}</label><select class="form-select" id="ff-driver"><option value="">None</option>${APP.data.drivers.map(d=>`<option value="${d.id}">${d.name}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">${t('thDate')}</label><input class="form-input" type="date" id="ff-date"></div>
      <div class="form-group"><label class="form-label">${t('thLiters')}</label><input class="form-input" type="number" id="ff-liters" placeholder="30"></div>
      <div class="form-group"><label class="form-label">${t('thCost')} (UZS)</label><input class="form-input" type="number" id="ff-cost" placeholder="420000"></div>
      <div class="form-group"><label class="form-label">${t('thStation')}</label><input class="form-input" id="ff-station" placeholder="Station name"></div>
      <div class="form-group"><label class="form-label">${t('thType')}</label><select class="form-select" id="ff-type"><option>Diesel</option><option>Gasoline</option></select></div>
      <div class="form-group"><label class="form-label">Odometer</label><input class="form-input" type="number" id="ff-odometer" placeholder="45000"></div>
    </div></div>
    <div class="modal-footer"><button class="btn btn-secondary" onclick="closeModal('fuel-modal')">${t('cancel')}</button><button class="btn btn-primary" onclick="saveFuel()">${t('save')}</button></div>
  </div></div>`;
}

function saveFuel() {
  const obj = { vehicleId:document.getElementById('ff-vehicle').value, driverId:parseInt(document.getElementById('ff-driver').value)||null,
    date:document.getElementById('ff-date').value, liters:parseFloat(document.getElementById('ff-liters').value)||0,
    cost:parseInt(document.getElementById('ff-cost').value)||0, station:document.getElementById('ff-station').value,
    type:document.getElementById('ff-type').value, odometer:parseInt(document.getElementById('ff-odometer').value)||0 };
  const editId = document.getElementById('ff-edit-id').value;
  if(editId) { const idx=APP.data.fuelLogs.findIndex(f=>f.id===editId); if(idx>=0){APP.data.fuelLogs[idx]={...APP.data.fuelLogs[idx],...obj};} }
  else { obj.id=genId('F'); APP.data.fuelLogs.push(obj); addAudit('CREATE',`Fuel Log ${obj.id}`); }
  showToast('✓','success'); closeModal('fuel-modal'); render();
}

function editFuel(id) { const f=APP.data.fuelLogs.find(x=>x.id===id);if(!f)return; document.getElementById('ff-edit-id').value=id;document.getElementById('ff-vehicle').value=f.vehicleId;document.getElementById('ff-driver').value=f.driverId||'';document.getElementById('ff-date').value=f.date;document.getElementById('ff-liters').value=f.liters;document.getElementById('ff-cost').value=f.cost;document.getElementById('ff-station').value=f.station;document.getElementById('ff-type').value=f.type;document.getElementById('ff-odometer').value=f.odometer;openModal('fuel-modal'); }
function deleteFuel(id) { if(!confirm(`${t('delete')}?`))return;APP.data.fuelLogs=APP.data.fuelLogs.filter(f=>f.id!==id);addAudit('DELETE',`Fuel ${id}`);showToast('✓','error');render(); }

function initFuelCharts() {
  if(typeof Chart==='undefined')return;
  const gridColor = APP.theme==='dark'?'rgba(148,163,184,0.1)':'rgba(15,23,42,0.06)';
  const c1=document.getElementById('chart-fuel-page');
  if(c1) new Chart(c1,{type:'line',data:{labels:MOCK.monthlyFuel.map(m=>m.month),datasets:[{label:'Liters',data:MOCK.monthlyFuel.map(m=>m.value),borderColor:'#6366f1',backgroundColor:'rgba(99,102,241,0.1)',fill:true,tension:0.4,borderWidth:2,pointRadius:4}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{grid:{color:gridColor},beginAtZero:true},x:{grid:{display:false}}}}});

  // per vehicle
  const perV = {};
  APP.data.fuelLogs.forEach(f=>{ perV[f.vehicleId]=(perV[f.vehicleId]||0)+f.liters; });
  const labels = Object.keys(perV);
  const vals = Object.values(perV);
  const colors = labels.map((_,i)=>['#6366f1','#10b981','#f59e0b','#ef4444','#0ea5e9','#8b5cf6','#ec4899','#14b8a6','#f97316','#64748b'][i%10]);
  const c2=document.getElementById('chart-fuel-vehicle');
  if(c2) new Chart(c2,{type:'bar',data:{labels,datasets:[{label:'Liters',data:vals,backgroundColor:colors,borderRadius:6,borderSkipped:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{grid:{color:gridColor},beginAtZero:true},x:{grid:{display:false}}}}});
}

// ============================================
// Maintenance Page
// ============================================
function renderMaintenance() {
  const totalCost = APP.data.maintenance.reduce((s,m)=>s+m.cost,0);
  const scheduled = APP.data.maintenance.filter(m=>m.status==='Scheduled').length;
  const rows = APP.data.maintenance.map(m => `<tr>
    <td><strong>${m.id}</strong></td>
    <td>${getVehicleLabel(m.vehicleId)}</td>
    <td>${m.type}</td>
    <td>${m.description}</td>
    <td>${fmtDate(m.date)}</td>
    <td>${fmtDate(m.nextDate)}</td>
    <td>${fmtCurrency(m.cost)}</td>
    <td>${statusBadge(m.status)}</td>
    <td>${m.mechanic}</td>
    <td><div class="btn-group">
      <button class="btn btn-ghost btn-icon btn-sm" onclick="editMaint('${m.id}')" title="${t('edit')}">${ICONS.edit}</button>
      <button class="btn btn-ghost btn-icon btn-sm" onclick="deleteMaint('${m.id}')" title="${t('delete')}">${ICONS.trash}</button>
    </div></td>
  </tr>`).join('');

  return `<div class="page-header">
    <div><h1 class="page-title">${t('maintenanceTitle')}</h1><p class="page-subtitle">${t('maintenanceSubtitle')}</p></div>
    <button class="btn btn-primary" onclick="openModal('maint-modal')"><span class="nav-icon" style="width:16px;height:16px">${ICONS.plus}</span> ${t('addRecord')}</button>
  </div>
  <div class="stats-grid stagger-animation">
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--primary-500)">
      <div class="stat-info"><div class="stat-label">${t('totalRecords')}</div><div class="stat-value">${APP.data.maintenance.length}</div></div>
      <div class="stat-icon" style="background:rgba(99,102,241,0.1);color:var(--primary-500)">${ICONS.wrench}</div>
    </div>
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--warning-500)">
      <div class="stat-info"><div class="stat-label">${t('scheduled')}</div><div class="stat-value">${scheduled}</div><div class="stat-change down">upcoming</div></div>
      <div class="stat-icon" style="background:rgba(245,158,11,0.1);color:var(--warning-500)">${ICONS.calendar}</div>
    </div>
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--danger-500)">
      <div class="stat-info"><div class="stat-label">${t('totalCost')}</div><div class="stat-value">${(totalCost/1e6).toFixed(1)}M</div><div class="stat-change down">UZS</div></div>
      <div class="stat-icon" style="background:rgba(239,68,68,0.1);color:var(--danger-500)">${ICONS.chart}</div>
    </div>
  </div>
  <div class="charts-grid" style="margin-bottom:var(--sp-5)">
    <div class="chart-container"><div class="chart-header"><span class="chart-title">${t('maintCostTrend')}</span></div><div class="chart-canvas"><canvas id="chart-maint-page"></canvas></div></div>
    <div class="chart-container"><div class="chart-header"><span class="chart-title">${t('byType')}</span></div><div class="chart-canvas"><canvas id="chart-maint-type"></canvas></div></div>
  </div>
  <div class="table-container">
    <div class="table-toolbar"><div class="table-toolbar-left">
      <div class="table-search"><svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:var(--text-tertiary);fill:none;stroke-width:2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input placeholder="${t('searchMaint')}" oninput="filterTable(this,'maint-table')"></div>
    </div></div>
    <div style="overflow-x:auto"><table class="data-table" id="maint-table"><thead><tr><th>${t('thId')}</th><th>${t('thVehicle')}</th><th>${t('thType')}</th><th>${t('thDescription')}</th><th>${t('thDate')}</th><th>${t('thNext')}</th><th>${t('thCost')}</th><th>${t('thStatus')}</th><th>${t('thMechanic')}</th><th>${t('thActions')}</th></tr></thead><tbody>${rows}</tbody></table></div>
  </div>
  ${maintFormModal()}`;
}

function maintFormModal() {
  return `<div class="modal-overlay" id="maint-modal"><div class="modal">
    <div class="modal-header"><h3 class="modal-title">${t('addRecord')}</h3><button class="modal-close" onclick="closeModal('maint-modal')">${ICONS.x}</button></div>
    <div class="modal-body"><input type="hidden" id="mf-edit-id"><div class="form-grid">
      <div class="form-group"><label class="form-label">${t('thVehicle')}</label><select class="form-select" id="mf-vehicle">${APP.data.vehicles.map(v=>`<option value="${v.id}">${v.brand} ${v.model}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">${t('thType')}</label><select class="form-select" id="mf-type"><option>Oil Change</option><option>Tire Replacement</option><option>Brake Service</option><option>Engine Repair</option><option>Battery Replacement</option><option>AC Service</option><option>Transmission Service</option><option>General Inspection</option></select></div>
      <div class="form-group full-width"><label class="form-label">${t('thDescription')}</label><input class="form-input" id="mf-desc" placeholder="Details"></div>
      <div class="form-group"><label class="form-label">${t('thDate')}</label><input class="form-input" type="date" id="mf-date"></div>
      <div class="form-group"><label class="form-label">${t('thNext')}</label><input class="form-input" type="date" id="mf-next"></div>
      <div class="form-group"><label class="form-label">${t('thCost')} (UZS)</label><input class="form-input" type="number" id="mf-cost" placeholder="500000"></div>
      <div class="form-group"><label class="form-label">${t('thStatus')}</label><select class="form-select" id="mf-status"><option>Scheduled</option><option>In Progress</option><option>Completed</option></select></div>
      <div class="form-group"><label class="form-label">${t('thMechanic')}</label><input class="form-input" id="mf-mechanic" placeholder="Service provider"></div>
    </div></div>
    <div class="modal-footer"><button class="btn btn-secondary" onclick="closeModal('maint-modal')">${t('cancel')}</button><button class="btn btn-primary" onclick="saveMaint()">${t('save')}</button></div>
  </div></div>`;
}

function saveMaint() {
  const obj={vehicleId:document.getElementById('mf-vehicle').value,type:document.getElementById('mf-type').value,description:document.getElementById('mf-desc').value,
    date:document.getElementById('mf-date').value,nextDate:document.getElementById('mf-next').value,cost:parseInt(document.getElementById('mf-cost').value)||0,
    status:document.getElementById('mf-status').value,mechanic:document.getElementById('mf-mechanic').value};
  const editId=document.getElementById('mf-edit-id').value;
  if(editId){const idx=APP.data.maintenance.findIndex(m=>m.id===editId);if(idx>=0)APP.data.maintenance[idx]={...APP.data.maintenance[idx],...obj};}
  else{obj.id=genId('M');APP.data.maintenance.push(obj);addAudit('CREATE',`Maintenance ${obj.id}`);}
  showToast('✓','success');closeModal('maint-modal');render();
}

function editMaint(id){const m=APP.data.maintenance.find(x=>x.id===id);if(!m)return;document.getElementById('mf-edit-id').value=id;document.getElementById('mf-vehicle').value=m.vehicleId;document.getElementById('mf-type').value=m.type;document.getElementById('mf-desc').value=m.description;document.getElementById('mf-date').value=m.date;document.getElementById('mf-next').value=m.nextDate;document.getElementById('mf-cost').value=m.cost;document.getElementById('mf-status').value=m.status;document.getElementById('mf-mechanic').value=m.mechanic;openModal('maint-modal');}
function deleteMaint(id){if(!confirm(`${t('delete')}?`))return;APP.data.maintenance=APP.data.maintenance.filter(m=>m.id!==id);addAudit('DELETE',`Maintenance ${id}`);showToast('✓','error');render();}

function initMaintCharts(){
  if(typeof Chart==='undefined')return;
  const gc=APP.theme==='dark'?'rgba(148,163,184,0.1)':'rgba(15,23,42,0.06)';
  const c1=document.getElementById('chart-maint-page');
  if(c1)new Chart(c1,{type:'line',data:{labels:MOCK.monthlyMaintenance.map(m=>m.month),datasets:[{label:'Cost',data:MOCK.monthlyMaintenance.map(m=>m.value),borderColor:'#f59e0b',backgroundColor:'rgba(245,158,11,0.1)',fill:true,tension:0.4,borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{grid:{color:gc},beginAtZero:true,ticks:{callback:v=>(v/1e6).toFixed(1)+'M'}},x:{grid:{display:false}}}}});
  const typeMap={};APP.data.maintenance.forEach(m=>{typeMap[m.type]=(typeMap[m.type]||0)+m.cost;});
  const c2=document.getElementById('chart-maint-type');
  if(c2)new Chart(c2,{type:'doughnut',data:{labels:Object.keys(typeMap),datasets:[{data:Object.values(typeMap),backgroundColor:['#6366f1','#10b981','#f59e0b','#ef4444','#0ea5e9','#8b5cf6','#ec4899','#14b8a6'],borderWidth:0}]},options:{responsive:true,maintainAspectRatio:false,cutout:'60%',plugins:{legend:{position:'bottom',labels:{font:{size:11}}}}}});
}
