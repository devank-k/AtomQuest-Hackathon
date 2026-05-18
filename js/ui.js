// ============================================================
// ui.js — Shared UI Utilities
// ============================================================

// ── SVG Icon Library ─────────────────────────────────────────
const ICONS = {
  home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  target: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  chart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',
  bell: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  link: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  calendar: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  file: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  analytics: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
  clipboard: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>',
  alert: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  user: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  logout: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
};

// ── Toast ────────────────────────────────────────────────────
function showToast(message, type = 'info', duration = 3000) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.2s';
    setTimeout(() => toast.remove(), 200);
  }, duration);
}

// ── Modal ────────────────────────────────────────────────────
function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
}

// ── Tabs ─────────────────────────────────────────────────────
function initTabs(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      container.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = container.querySelector(`#${target}`);
      if (panel) panel.classList.add('active');
    });
  });
  const firstBtn = container.querySelector('.tab-btn');
  if (firstBtn) firstBtn.click();
}

// ── Sidebar ──────────────────────────────────────────────────
function renderSidebar(role, activeItem) {
  const user = DB.Users.getById(Auth.getSession()?.userId);
  if (!user) return;

  const navConfig = {
    employee: [
      { id: 'dashboard', icon: ICONS.home, label: 'Dashboard' },
      { id: 'my-goals', icon: ICONS.target, label: 'My Goals' },
      { id: 'checkins', icon: ICONS.chart, label: 'Check-ins' },
      { id: 'notifications', icon: ICONS.bell, label: 'Notifications' },
    ],
    manager: [
      { id: 'dashboard', icon: ICONS.home, label: 'Dashboard' },
      { id: 'team', icon: ICONS.users, label: 'Team Goals' },
      { id: 'approvals', icon: ICONS.check, label: 'Approvals' },
      { id: 'checkins', icon: ICONS.chart, label: 'Check-ins' },
      { id: 'shared-goals', icon: ICONS.link, label: 'Shared Goals' },
      { id: 'notifications', icon: ICONS.bell, label: 'Notifications' },
    ],
    admin: [
      { id: 'dashboard', icon: ICONS.home, label: 'Dashboard' },
      { id: 'employees', icon: ICONS.user, label: 'Employees' },
      { id: 'cycles', icon: ICONS.calendar, label: 'Cycles' },
      { id: 'reports', icon: ICONS.file, label: 'Reports' },
      { id: 'analytics', icon: ICONS.analytics, label: 'Analytics' },
      { id: 'audit', icon: ICONS.clipboard, label: 'Audit Trail' },
      { id: 'escalations', icon: ICONS.alert, label: 'Escalations' },
      { id: 'notifications', icon: ICONS.bell, label: 'Notifications' },
    ],
  };

  const items = navConfig[role] || [];
  const unreadCount = DB.Notifications.getUnread(user.id).length;
  const roleLabels = { employee: 'Employee', manager: 'L1 Manager', admin: 'Admin / HR' };

  const sidebarEl = document.getElementById('sidebar');
  if (!sidebarEl) return;

  sidebarEl.innerHTML = `
    <div class="sidebar-logo">
      <div class="logo-mark">
        <div class="logo-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
        </div>
        <div>
          <div>GoalTrack</div>
          <div class="logo-sub">ATOMQUEST Portal</div>
        </div>
      </div>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section">
        <div class="nav-section-label">Navigation</div>
        ${items.map(item => `
          <div class="nav-item ${activeItem === item.id ? 'active' : ''}" onclick="navigateTo('${item.id}')" id="nav-${item.id}">
            <span class="icon">${item.icon}</span>
            <span>${item.label}</span>
            ${item.id === 'notifications' && unreadCount > 0 ? `<span class="badge badge-danger" style="margin-left:auto">${unreadCount}</span>` : ''}
          </div>
        `).join('')}
      </div>
    </nav>
    <div class="sidebar-user">
      <div class="avatar">${user.avatar}</div>
      <div class="user-info">
        <div class="user-name">${user.name}</div>
        <div class="user-role">${roleLabels[user.role] || user.role}</div>
      </div>
      <button class="btn btn-icon btn-secondary" onclick="Auth.logout()" title="Sign out">${ICONS.logout}</button>
    </div>
  `;
}

// ── Topbar ───────────────────────────────────────────────────
function renderTopbar(title) {
  const user = DB.Users.getById(Auth.getSession()?.userId);
  if (!user) return;
  const unread = DB.Notifications.getUnread(user.id).length;
  const topbarEl = document.getElementById('topbar');
  if (!topbarEl) return;
  topbarEl.innerHTML = `
    <div class="topbar-title">${title}</div>
    <div class="topbar-actions">
      <div style="position:relative">
        <button class="btn btn-icon btn-secondary notif-btn" onclick="toggleNotifPanel()" id="notifBtn" title="Notifications">
          ${ICONS.bell}
          ${unread > 0 ? `<span class="notif-badge">${unread > 9 ? '9+' : unread}</span>` : ''}
        </button>
        <div class="notif-panel" id="notifPanel">
          <div class="notif-header">
            <span class="font-600" style="font-size:.85rem">Notifications</span>
            <button class="btn btn-sm btn-secondary" onclick="markAllRead()">Mark all read</button>
          </div>
          <div class="notif-list" id="notifList"></div>
        </div>
      </div>
      <button class="btn btn-sm btn-secondary" onclick="Auth.logout()">${ICONS.logout} Sign Out</button>
    </div>
  `;
  renderNotifList(user.id);
}

function toggleNotifPanel() {
  document.getElementById('notifPanel')?.classList.toggle('open');
}

function markAllRead() {
  const user = DB.Users.getById(Auth.getSession()?.userId);
  if (user) { DB.Notifications.markAllRead(user.id); renderTopbar(document.querySelector('.topbar-title')?.textContent || ''); }
}

function renderNotifList(userId) {
  const list = document.getElementById('notifList');
  if (!list) return;
  const notifs = DB.Notifications.getForUser(userId).slice(0, 15);
  if (!notifs.length) { list.innerHTML = '<div class="notif-empty">You\'re all caught up</div>'; return; }
  list.innerHTML = notifs.map(n => `
    <div class="notif-item ${n.read ? '' : 'unread'}" onclick="DB.Notifications.markRead('${n.id}'); this.classList.remove('unread');">
      <div class="notif-text">${n.message}</div>
      <div class="notif-time">${timeAgo(n.createdAt)}</div>
    </div>
  `).join('');
}

// ── Helpers ──────────────────────────────────────────────────
function timeAgo(iso) {
  if (!iso) return '';
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'Just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

function formatDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatNumber(n) {
  if (n === null || n === undefined) return '—';
  return Number(n).toLocaleString('en-IN');
}

function uomLabel(uom) {
  const map = {
    min_numeric: 'Min · Numeric',
    min_percent: 'Min · %',
    max_numeric: 'Max · Numeric',
    max_percent: 'Max · %',
    timeline: 'Timeline',
    zero: 'Zero-based',
  };
  return map[uom] || uom;
}

function statusBadge(status) {
  const map = {
    draft: '<span class="badge badge-neutral">Draft</span>',
    submitted: '<span class="badge badge-warning">Pending</span>',
    approved: '<span class="badge badge-success">Approved</span>',
    rejected: '<span class="badge badge-danger">Returned</span>',
    not_started: '<span class="badge badge-neutral">Not Started</span>',
    on_track: '<span class="badge badge-info">On Track</span>',
    completed: '<span class="badge badge-success">Completed</span>',
  };
  return map[status] || `<span class="badge badge-neutral">${status}</span>`;
}

function scoreBar(score) {
  if (score === null) return '<div class="text-muted text-xs">No data</div>';
  const label = DB.Scoring.label(score);
  const pct = Math.min(score, 100);
  const cls = label.cls;
  return `
    <div>
      <div style="display:flex;justify-content:space-between;font-size:.72rem;margin-bottom:4px">
        <span class="text-${cls === 'excellent' ? 'success' : cls === 'good' ? 'accent' : cls === 'warning' ? 'warning' : 'danger'}">${label.text}</span>
        <span class="font-600">${score.toFixed(1)}%</span>
      </div>
      <div class="progress-bar-wrap"><div class="progress-bar ${cls}" style="width:${pct}%"></div></div>
    </div>`;
}

function weightageColor(total) {
  if (total === 100) return 'ok';
  if (total > 100) return 'over';
  return 'under';
}

// Close panels on outside click
document.addEventListener('click', (e) => {
  const panel = document.getElementById('notifPanel');
  const btn = document.getElementById('notifBtn');
  if (panel && !panel.contains(e.target) && btn && !btn.contains(e.target)) {
    panel.classList.remove('open');
  }
});

window.UI = { showToast, openModal, closeModal, initTabs, renderSidebar, renderTopbar, timeAgo, formatDate, formatNumber, uomLabel, statusBadge, scoreBar, weightageColor, ICONS };
