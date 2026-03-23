/* BandhanKart Admin — Shared Shell */
'use strict';

const ADMIN_NAV = [
  {ico:'📊',nm:'Dashboard',  href:'dashboard.html',  roles:['admin','manager','orders']},
  {ico:'📦',nm:'Products',   href:'products.html',   roles:['admin','manager']},
  {ico:'🛒',nm:'Orders',     href:'orders.html',     roles:['admin','manager','orders']},
  {ico:'🏷️',nm:'Categories', href:'categories.html', roles:['admin','manager']},
  {ico:'📉',nm:'Inventory',  href:'inventory.html',  roles:['admin','manager']},
  {ico:'👥',nm:'Customers',  href:'customers.html',  roles:['admin','manager']},
  {ico:'🎟️',nm:'Coupons',    href:'coupons.html',    roles:['admin']},
  {ico:'📈',nm:'Reports',    href:'reports.html',    roles:['admin']},
  {ico:'👤',nm:'Staff',      href:'staff.html',      roles:['admin']},
  {ico:'⚙️',nm:'Settings',   href:'settings.html',   roles:['admin']},
];

function adminShellHTML(activePage) {
  const admin = JSON.parse(sessionStorage.getItem('bk_admin') || 'null');
  if (!admin) { window.location.href='login.html'; return ''; }
  const role = admin.role;
  const navItems = ADMIN_NAV
    .filter(n => n.roles.includes(role))
    .map(n => `<a class="as-nav-item${n.href===activePage?' act':''}" href="${n.href}"
      aria-current="${n.href===activePage?'page':'false'}" aria-label="${n.nm}">
      <span class="as-ico" aria-hidden="true">${n.ico}</span>
      <span class="as-nm">${n.nm}</span>
    </a>`).join('');

  return `
  <div id="a11y-live" class="sr-only" aria-live="polite" aria-atomic="true" role="status"></div>
  <div class="admin-shell">
    <aside class="as-sidebar" id="asSidebar" role="navigation" aria-label="Admin navigation">
      <div class="as-logo-row">
        <a href="dashboard.html" class="as-logo" aria-label="BandhanKart Admin Dashboard">BK <span>Admin</span></a>
        <button class="as-close-mob" onclick="toggleAdminSidebar()" aria-label="Close sidebar" id="asMobClose">✕</button>
      </div>
      <div class="as-admin-info" aria-label="Logged in as ${admin.name}">
        <div class="as-av" aria-hidden="true">👤</div>
        <div>
          <p class="as-an">${admin.name}</p>
          <p class="as-ar">${role.charAt(0).toUpperCase()+role.slice(1)}</p>
        </div>
      </div>
      <nav class="as-nav" aria-label="Admin pages">${navItems}</nav>
      <button class="as-logout" onclick="adminLogout()" aria-label="Logout from admin panel">🔓 Logout</button>
    </aside>
    <div class="as-overlay" id="asOverlay" onclick="toggleAdminSidebar()" aria-hidden="true"></div>
    <div class="as-main" id="asMain">
      <header class="as-topbar" role="banner">
        <button class="as-burger" onclick="toggleAdminSidebar()" aria-label="Toggle navigation sidebar" aria-expanded="false" id="asBurger">☰</button>
        <h1 class="as-page-title" id="asPageTitle" tabindex="-1">${activePage.replace('.html','').replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase())}</h1>
        <div class="as-topbar-right">
          <a href="../home.html" target="_blank" class="btn-ghost" style="font-size:12px;padding:6px 12px;min-height:36px">🌐 View Store</a>
          <span style="font-size:13px;font-weight:700;color:var(--txm)">${admin.name}</span>
        </div>
      </header>
      <div class="as-content" id="asContent" role="main" aria-label="Admin content">`;
}

function adminShellClose() {
  return `</div></div></div>`;
}

function toggleAdminSidebar() {
  const sb = document.getElementById('asSidebar');
  const ov = document.getElementById('asOverlay');
  const burger = document.getElementById('asBurger');
  const open = sb.classList.toggle('mob-open');
  ov.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function adminToast(msg, type='success') {
  const t = document.getElementById('adminToast');
  if (!t) return;
  t.textContent = msg;
  t.className = 'admin-toast show ' + type;
  const el = document.getElementById('a11y-live');
  if (el) { el.textContent=''; setTimeout(()=>el.textContent=msg,50); }
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 3000);
}

function adminLogout() {
  if (!confirm('Logout from Admin Panel?')) return;
  sessionStorage.removeItem('bk_admin');
  window.location.href = 'login.html';
}

function adminConfirm(msg, cb) {
  if (confirm(msg)) cb();
}
