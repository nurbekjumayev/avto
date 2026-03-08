// ============================================
// PAGES — Login, Layout shell, Dashboard
// ============================================

function renderLogin() {
  const langOptions = `
    <option value="uz-lat" ${APP.language==='uz-lat'?'selected':''}>O'zbekcha (Lotin)</option>
    <option value="uz-cyr" ${APP.language==='uz-cyr'?'selected':''}>Ўзбекча (Кирил)</option>
    <option value="ru" ${APP.language==='ru'?'selected':''}>Русский</option>`;
  return `<div class="login-page">
    <div class="login-card">
      <div class="brand-icon">🚛</div>
      <h1 class="login-title">${t('loginTitle')}</h1>
      <p class="login-subtitle">${t('loginSubtitle')}</p>
      <div class="login-form">
        <div class="form-group">
          <label class="form-label">${t('language')}</label>
          <select class="form-select" onchange="setLanguage(this.value)">${langOptions}</select>
        </div>
        <div class="form-group">
          <label class="form-label">${t('email')}</label>
          <input class="form-input" id="login-email" value="admin@fleet.uz" placeholder="Enter email">
        </div>
        <div class="form-group">
          <label class="form-label">${t('password')}</label>
          <input class="form-input" id="login-pass" type="password" value="admin" placeholder="Enter password">
        </div>
        <div class="form-group">
          <label class="form-label">${t('loginAs')}</label>
          <select class="form-select" id="login-role" onchange="document.getElementById('login-email').value=this.options[this.selectedIndex].dataset.email;document.getElementById('login-pass').value=this.options[this.selectedIndex].dataset.pw">
            <option value="admin" data-email="admin@fleet.uz" data-pw="admin">${t('roleAdmin')}</option>
            <option value="manager" data-email="manager@fleet.uz" data-pw="manager">${t('roleManager')}</option>
            <option value="dispatcher" data-email="dispatcher@fleet.uz" data-pw="dispatcher">${t('roleDispatcher')}</option>
            <option value="driver" data-email="driver1@fleet.uz" data-pw="driver">${t('roleDriver')}</option>
            <option value="viewer" data-email="viewer@fleet.uz" data-pw="viewer">${t('roleViewer')}</option>
          </select>
        </div>
        <button class="login-btn" onclick="handleLogin()">${t('signIn')}</button>
      </div>
    </div>
  </div>`;
}

function handleLogin() {
  const role = document.getElementById('login-role').value;
  APP.currentUser = MOCK.users.find(u => u.role === role) || MOCK.users[0];
  addAudit('LOGIN', 'System Login');
  APP.currentPage = 'dashboard';
  render();
  showToast(`Welcome, ${APP.currentUser.name}!`, 'success');
}

function handleLogout() {
  APP.currentUser = null;
  APP.currentPage = 'login';
  render();
}

// Nav items with translation keys
const NAV_ITEMS = [
  { section: 'sectionMain' },
  { id: 'dashboard', labelKey: 'dashboard', icon: 'dashboard' },
  { section: 'sectionManagement' },
  { id: 'fleet', labelKey: 'fleet', icon: 'truck' },
  { id: 'drivers', labelKey: 'drivers', icon: 'users' },
  { id: 'trips', labelKey: 'trips', icon: 'route' },
  { section: 'sectionOperations' },
  { id: 'monitoring', labelKey: 'monitoring', icon: 'map' },
  { id: 'fuel', labelKey: 'fuel', icon: 'fuel' },
  { id: 'maintenance', labelKey: 'maintenance', icon: 'wrench' },
  { section: 'sectionAnalytics' },
  { id: 'reports', labelKey: 'reports', icon: 'fileText' },
  { section: 'sectionAdmin' },
  { id: 'users', labelKey: 'users', icon: 'shield' },
  { id: 'audit', labelKey: 'audit', icon: 'clipboard' },
];

function renderSidebar() {
  const langOptions = `
    <option value="uz-lat" ${APP.language==='uz-lat'?'selected':''}>UZ (Lotin)</option>
    <option value="uz-cyr" ${APP.language==='uz-cyr'?'selected':''}>UZ (Кирил)</option>
    <option value="ru" ${APP.language==='ru'?'selected':''}>Русский</option>`;
  const navHtml = NAV_ITEMS.map(item => {
    if (item.section) return `<div class="nav-section-title">${t(item.section)}</div>`;
    if (!hasPermission(item.id)) return '';
    const active = APP.currentPage === item.id ? 'active' : '';
    return `<div class="nav-item ${active}" onclick="navigateTo('${item.id}')">
      ${icon(item.icon)} <span class="nav-label">${t(item.labelKey)}</span>
    </div>`;
  }).join('');

  return `<aside class="sidebar ${APP.sidebarCollapsed ? 'collapsed' : ''}" id="sidebar">
    <div class="sidebar-brand">
      <div class="brand-icon">🚛</div>
      <span class="brand-text">${t('brand')}</span>
    </div>
    <nav class="sidebar-nav">${navHtml}</nav>
    <div class="sidebar-footer">
      <div style="padding:4px 8px;margin-bottom:4px">
        <select class="form-select nav-label" style="width:100%;font-size:11px;padding:4px 24px 4px 8px;background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.1);color:var(--text-sidebar)" onchange="setLanguage(this.value)">${langOptions}</select>
      </div>
      <button class="sidebar-toggle" onclick="toggleSidebar()">
        ${ICONS.chevronLeft}
        <span class="nav-label">${t('collapse')}</span>
      </button>
    </div>
  </aside>`;
}

function renderHeader() {
  const titles = {
    dashboard: t('dashboardTitle'), fleet: t('fleetTitle'), drivers: t('driversTitle'), trips: t('tripsTitle'),
    monitoring: t('monitoringTitle'), fuel: t('fuelTitle'), maintenance: t('maintenanceTitle'), reports: t('reportsTitle'),
    users: t('usersTitle'), audit: t('auditTitle'), 'vehicle-detail': t('fleetTitle'), 'driver-detail': t('driversTitle'),
  };
  const unread = APP.data.notifications.filter(n => !n.read).length;
  return `<header class="header">
    <div class="header-left">
      <button class="header-btn" onclick="toggleMobileSidebar()" style="display:none" id="mobile-menu-btn">${ICONS.menu}</button>
      <div class="breadcrumb">${t('brand')} / <span>${titles[APP.currentPage] || APP.currentPage}</span></div>
    </div>
    <div class="header-right">
      <div class="header-search"><svg viewBox="0 0 24 24" style="width:16px;height:16px;stroke:var(--text-tertiary);fill:none;stroke-width:2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input placeholder="${t('search')}" id="global-search">
      </div>
      <button class="header-btn" id="theme-toggle" onclick="toggleTheme()">${APP.theme==='dark'?ICONS.sun:ICONS.moon}</button>
      <button class="header-btn" onclick="toggleNotifications()" style="position:relative">${ICONS.bell}${unread>0?'<span class="badge"></span>':''}</button>
      <div class="user-avatar" onclick="handleLogout()" title="Logout">${APP.currentUser?APP.currentUser.avatar:'?'}</div>
    </div>
  </header>`;
}

function renderNotificationPanel() {
  const items = APP.data.notifications.map(n => `
    <div class="notification-item ${n.read?'':'unread'}">
      <div class="notification-dot ${n.type}"></div>
      <div class="notification-text">
        <div class="notification-title">${n.title}</div>
        <div class="notification-desc">${n.desc}</div>
        <div class="notification-time">${n.time}</div>
      </div>
    </div>`).join('');
  return `<div class="notification-panel ${APP.notificationOpen?'open':''}" id="notification-panel">
    <div class="notification-panel-header">
      <h3 style="font-size:16px;font-weight:700">${t('notifications')}</h3>
      <button class="modal-close" onclick="toggleNotifications()">${ICONS.x}</button>
    </div>
    <div class="notification-panel-body">${items}</div>
  </div>`;
}

// ---- DASHBOARD ----
function renderDashboard() {
  const d = APP.data;
  const activeV = d.vehicles.filter(v=>v.status==='Active').length;
  const maintV = d.vehicles.filter(v=>v.status==='Maintenance').length;
  const activeTrips = d.trips.filter(t=>t.status==='In Progress').length;
  const totalDist = d.trips.filter(t=>t.odometerEnd&&t.odometerStart).reduce((s,t)=>s+(t.odometerEnd-t.odometerStart),0);
  const totalFuel = d.fuelLogs.reduce((s,f)=>s+f.liters,0);

  return `<div class="page-header"><div><h1 class="page-title">${t('dashboardTitle')}</h1><p class="page-subtitle">${t('dashboardSubtitle')}</p></div></div>
  <div class="stats-grid stagger-animation">
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--primary-500)">
      <div class="stat-info"><div class="stat-label">${t('totalVehicles')}</div><div class="stat-value">${d.vehicles.length}</div><div class="stat-change up">↑ 2</div></div>
      <div class="stat-icon" style="background:rgba(99,102,241,0.1);color:var(--primary-500)">${ICONS.truck}</div>
    </div>
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--accent-500)">
      <div class="stat-info"><div class="stat-label">${t('activeVehicles')}</div><div class="stat-value">${activeV}</div><div class="stat-change up">↑ ${Math.round(activeV/d.vehicles.length*100)}%</div></div>
      <div class="stat-icon" style="background:rgba(16,185,129,0.1);color:var(--accent-500)">${ICONS.activity}</div>
    </div>
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--warning-500)">
      <div class="stat-info"><div class="stat-label">${t('inMaintenance')}</div><div class="stat-value">${maintV}</div><div class="stat-change down">↓</div></div>
      <div class="stat-icon" style="background:rgba(245,158,11,0.1);color:var(--warning-500)">${ICONS.wrench}</div>
    </div>
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--info-500)">
      <div class="stat-info"><div class="stat-label">${t('activeTrips')}</div><div class="stat-value">${activeTrips}</div><div class="stat-change up">↑</div></div>
      <div class="stat-icon" style="background:rgba(14,165,233,0.1);color:var(--info-500)">${ICONS.route}</div>
    </div>
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--primary-400)">
      <div class="stat-info"><div class="stat-label">${t('distanceKm')}</div><div class="stat-value">${fmtNum(totalDist)}</div><div class="stat-change up">↑</div></div>
      <div class="stat-icon" style="background:rgba(129,140,248,0.1);color:var(--primary-400)">${ICONS.map}</div>
    </div>
    <div class="stat-card animate-fade-in" style="--stat-accent:var(--danger-400)">
      <div class="stat-info"><div class="stat-label">${t('fuelUsedL')}</div><div class="stat-value">${fmtNum(totalFuel)}</div><div class="stat-change down">↓</div></div>
      <div class="stat-icon" style="background:rgba(248,113,113,0.1);color:var(--danger-400)">${ICONS.fuel}</div>
    </div>
  </div>
  <div class="charts-grid">
    <div class="chart-container"><div class="chart-header"><span class="chart-title">${t('fuelTrend')}</span></div><div class="chart-canvas"><canvas id="chart-fuel"></canvas></div></div>
    <div class="chart-container"><div class="chart-header"><span class="chart-title">${t('vehicleUtil')}</span></div><div class="chart-canvas"><canvas id="chart-util"></canvas></div></div>
    <div class="chart-container"><div class="chart-header"><span class="chart-title">${t('driverPerf')}</span></div><div class="chart-canvas"><canvas id="chart-perf"></canvas></div></div>
    <div class="chart-container"><div class="chart-header"><span class="chart-title">${t('maintCosts')}</span></div><div class="chart-canvas"><canvas id="chart-maint"></canvas></div></div>
  </div>
  <div class="chart-container" style="margin-bottom:var(--sp-6)">
    <div class="chart-header"><span class="chart-title">${t('vehicleLocations')}</span></div>
    <div id="dashboard-map" class="map-container" style="height:350px"></div>
  </div>`;
}

function initDashboardCharts() {
  if (typeof Chart === 'undefined') return;
  const gridColor = APP.theme === 'dark' ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.06)';
  const textColor = APP.theme === 'dark' ? '#94a3b8' : '#475569';
  Chart.defaults.color = textColor;
  Chart.defaults.font.family = 'Inter';

  const fc = document.getElementById('chart-fuel');
  if (fc) new Chart(fc, { type: 'line', data: { labels: MOCK.monthlyFuel.map(m=>m.month), datasets:[{ label:'Liters', data: MOCK.monthlyFuel.map(m=>m.value), borderColor:'#6366f1', backgroundColor:'rgba(99,102,241,0.1)', fill:true, tension:0.4, borderWidth:2, pointRadius:4, pointBackgroundColor:'#6366f1' }] }, options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{y:{grid:{color:gridColor},beginAtZero:true},x:{grid:{display:false}}} } });

  const uc = document.getElementById('chart-util');
  if (uc) new Chart(uc, { type: 'doughnut', data: { labels: MOCK.vehicleUtilization.map(v=>v.label), datasets:[{ data: MOCK.vehicleUtilization.map(v=>v.value), backgroundColor: MOCK.vehicleUtilization.map(v=>v.color), borderWidth:0, hoverOffset:8 }] }, options:{ responsive:true, maintainAspectRatio:false, cutout:'65%', plugins:{legend:{position:'bottom'}} } });

  const pc = document.getElementById('chart-perf');
  if (pc) new Chart(pc, { type: 'bar', data: { labels: MOCK.driverPerformance.map(d=>d.name), datasets:[{ label:'Score', data: MOCK.driverPerformance.map(d=>d.score), backgroundColor: MOCK.driverPerformance.map(d=> d.score>=90?'#10b981':d.score>=80?'#6366f1':'#f59e0b'), borderRadius:6, borderSkipped:false }] }, options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{y:{grid:{color:gridColor},min:50,max:100},x:{grid:{display:false}}} } });

  const mc = document.getElementById('chart-maint');
  if (mc) new Chart(mc, { type: 'bar', data: { labels: MOCK.monthlyMaintenance.map(m=>m.month), datasets:[{ label:'Cost', data: MOCK.monthlyMaintenance.map(m=>m.value), backgroundColor:'rgba(245,158,11,0.6)', borderRadius:6, borderSkipped:false }] }, options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{y:{grid:{color:gridColor},beginAtZero:true,ticks:{callback:v=>(v/1e6).toFixed(1)+'M'}},x:{grid:{display:false}}} } });

  initMiniMap('dashboard-map');
}

function initMiniMap(containerId) {
  if (typeof L === 'undefined') return;
  const el = document.getElementById(containerId);
  if (!el || el._leaflet_id) return;
  const map = L.map(el).setView([41.311, 69.279], 12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map);
  APP.data.vehicles.forEach(v => {
    if (v.lat && v.lng) {
      const color = v.status === 'Active' ? '#10b981' : v.status === 'Maintenance' ? '#f59e0b' : '#94a3b8';
      const ic = L.divIcon({ className: '', html: `<div style="width:28px;height:28px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;color:white;font-size:12px;font-weight:700">${v.id.split('-')[1]}</div>`, iconSize: [28, 28], iconAnchor: [14, 14] });
      L.marker([v.lat, v.lng], { icon: ic }).addTo(map).bindPopup(`<b>${v.brand} ${v.model}</b><br>${v.plate}<br>${t('thStatus')}: ${v.status}`);
    }
  });
  setTimeout(() => map.invalidateSize(), 200);
}
