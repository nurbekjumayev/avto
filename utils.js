// ============================================
// FLEET MANAGEMENT SYSTEM — UTILITIES
// ============================================

// Global state
const APP = {
  currentPage: 'login',
  currentUser: null,
  theme: localStorage.getItem('fleet-theme') || 'light',
  language: localStorage.getItem('fleet-lang') || 'uz-lat',
  sidebarCollapsed: false,
  notificationOpen: false,
  data: JSON.parse(JSON.stringify(MOCK)), // deep clone
  charts: {},
  map: null,
};

// Format number with commas
function fmtNum(n) { return n != null ? n.toLocaleString('en-US') : '—'; }

// Format currency (UZS)
function fmtCurrency(n) { return n != null ? fmtNum(n) + ' UZS' : '—'; }

// Format date
function fmtDate(d) { return d ? new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'; }

// Format datetime
function fmtDateTime(d) { return d ? new Date(d).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—'; }

// Get driver name by id
function getDriverName(id) {
  const d = APP.data.drivers.find(x => x.id === id);
  return d ? d.name : '—';
}

// Get vehicle label by id
function getVehicleLabel(id) {
  const v = APP.data.vehicles.find(x => x.id === id);
  return v ? `${v.brand} ${v.model} (${v.plate})` : '—';
}

// Status badge HTML
function statusBadge(status) {
  const cls = {
    'Active': 'status-active', 'Inactive': 'status-inactive', 'Maintenance': 'status-maintenance',
    'Requested': 'status-pending', 'Approved': 'status-approved', 'In Progress': 'status-inprogress',
    'Completed': 'status-completed', 'Rejected': 'status-rejected', 'Scheduled': 'status-upcoming',
    'Overdue': 'status-overdue',
  };
  return `<span class="status-badge ${cls[status] || 'status-inactive'}">${status}</span>`;
}

// Role badge HTML
function roleBadge(role) {
  const labels = { admin: 'Administrator', manager: 'Transport Manager', dispatcher: 'Dispatcher', driver: 'Driver', viewer: 'Executive Viewer' };
  return `<span class="user-role-badge role-${role}">${labels[role] || role}</span>`;
}

// Check permission
function hasPermission(page) {
  if (!APP.currentUser) return false;
  const perms = MOCK.permissions[APP.currentUser.role] || [];
  return perms.includes(page);
}

// Theme toggle
function toggleTheme() {
  APP.theme = APP.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', APP.theme);
  localStorage.setItem('fleet-theme', APP.theme);
  updateThemeIcon();
}

function updateThemeIcon() {
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.innerHTML = APP.theme === 'dark' ? ICONS.sun : ICONS.moon;
}

// Toggle sidebar
function toggleSidebar() {
  APP.sidebarCollapsed = !APP.sidebarCollapsed;
  const el = document.getElementById('sidebar');
  if (el) el.classList.toggle('collapsed', APP.sidebarCollapsed);
}

// Toggle notification panel
function toggleNotifications() {
  APP.notificationOpen = !APP.notificationOpen;
  const el = document.getElementById('notification-panel');
  if (el) el.classList.toggle('open', APP.notificationOpen);
}

// Mobile sidebar toggle
function toggleMobileSidebar() {
  const el = document.getElementById('sidebar');
  if (el) el.classList.toggle('mobile-open');
}

// Navigate to page
function navigateTo(page) {
  if (!hasPermission(page) && page !== 'login') return;
  APP.currentPage = page;
  // Close mobile sidebar
  const sb = document.getElementById('sidebar');
  if (sb) sb.classList.remove('mobile-open');
  render();
}

// Generate unique ID
function genId(prefix) {
  const items = prefix === 'V' ? APP.data.vehicles : prefix === 'T' ? APP.data.trips : prefix === 'F' ? APP.data.fuelLogs : APP.data.maintenance;
  const nums = items.map(x => parseInt(x.id.split('-')[1]));
  return `${prefix}-${String(Math.max(...nums, 0) + 1).padStart(3, '0')}`;
}

// Open modal
function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add('open'); }
}

// Close modal
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('open'); }
}

// Show toast alert
function showToast(msg, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = 'position:fixed;top:80px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px;';
    document.body.appendChild(container);
  }
  const colors = { info: 'var(--primary-500)', success: 'var(--accent-500)', error: 'var(--danger-500)', warning: 'var(--warning-500)' };
  const toast = document.createElement('div');
  toast.style.cssText = `background:var(--card-bg);border:1px solid var(--border-color);border-left:4px solid ${colors[type]};padding:12px 20px;border-radius:var(--radius-md);box-shadow:var(--shadow-lg);font-size:13px;color:var(--text-primary);animation:slideInRight 0.3s ease;max-width:360px;`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// Simple CSV export
function exportCSV(headers, rows, filename) {
  let csv = headers.join(',') + '\n';
  rows.forEach(r => { csv += r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',') + '\n'; });
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

// Simple PDF export using jsPDF
function exportPDF(title, headers, rows, filename) {
  if (typeof jspdf === 'undefined') { showToast('PDF library not loaded', 'error'); return; }
  const { jsPDF } = jspdf;
  const doc = new jsPDF('l', 'mm', 'a4');
  doc.setFontSize(16);
  doc.text(title, 14, 20);
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 28);
  if (typeof doc.autoTable === 'function') {
    doc.autoTable({ head: [headers], body: rows, startY: 35, styles: { fontSize: 8 }, headStyles: { fillColor: [99, 102, 241] } });
  }
  doc.save(filename);
}

// Excel export using SheetJS
function exportExcel(headers, rows, filename) {
  if (typeof XLSX === 'undefined') { showToast('Excel library not loaded', 'error'); return; }
  const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Report');
  XLSX.writeFile(wb, filename);
}

// Add audit log entry
function addAudit(action, target) {
  APP.data.auditLog.unshift({
    id: APP.data.auditLog.length + 1,
    user: APP.currentUser ? APP.currentUser.name : 'System',
    action,
    target,
    time: new Date().toISOString(),
  });
}
