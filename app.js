// ============================================
// FLEET MANAGEMENT SYSTEM — MAIN RENDER ENGINE
// ============================================

function render() {
  const app = document.getElementById('app');
  if (!app) return;

  // Destroy existing charts
  if (typeof Chart !== 'undefined') {
    Chart.helpers?.each?.(Chart.instances, (inst) => inst?.destroy?.());
    Object.keys(Chart.instances || {}).forEach(k => { try { Chart.instances[k].destroy(); } catch(e){} });
  }

  // Login page (no shell)
  if (APP.currentPage === 'login' || !APP.currentUser) {
    app.innerHTML = renderLogin();
    return;
  }

  // Page content
  let pageContent = '';
  switch (APP.currentPage) {
    case 'dashboard': pageContent = renderDashboard(); break;
    case 'fleet': pageContent = renderFleet(); break;
    case 'vehicle-detail': pageContent = renderVehicleDetail(); break;
    case 'drivers': pageContent = renderDrivers(); break;
    case 'driver-detail': pageContent = renderDriverDetail(); break;
    case 'trips': pageContent = renderTrips(); break;
    case 'monitoring': pageContent = renderMonitoring(); break;
    case 'fuel': pageContent = renderFuel(); break;
    case 'maintenance': pageContent = renderMaintenance(); break;
    case 'reports': pageContent = renderReports(); break;
    case 'users': pageContent = renderUsers(); break;
    case 'audit': pageContent = renderAudit(); break;
    default: pageContent = renderDashboard(); break;
  }

  app.innerHTML = `
    ${renderSidebar()}
    <div class="main-content">
      ${renderHeader()}
      <div class="page-content">${pageContent}</div>
    </div>
    ${renderNotificationPanel()}
  `;

  // Post-render init
  requestAnimationFrame(() => {
    if (APP.currentPage === 'dashboard') initDashboardCharts();
    if (APP.currentPage === 'monitoring') initLiveMap();
    if (APP.currentPage === 'fuel') initFuelCharts();
    if (APP.currentPage === 'maintenance') initMaintCharts();
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.setAttribute('data-theme', APP.theme);
  render();
});
