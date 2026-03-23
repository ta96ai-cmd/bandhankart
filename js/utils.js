/* ═══════════════════════════════════════════
   BandhanKart — Shared Utilities
   js/utils.js
═══════════════════════════════════════════ */

'use strict';

/* ── LIVE REGION (Screen Reader Announcements) ── */
function bkAnnounce(msg) {
  const el = document.getElementById('a11y-live');
  if (el) { el.textContent = ''; setTimeout(() => el.textContent = msg, 50); }
}

/* ── FOCUS TRAP ── */
function bkTrapFocus(el) {
  if (!el) return;
  const sel = 'button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])';
  const focusable = [...el.querySelectorAll(sel)].filter(e => e.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0], last = focusable[focusable.length - 1];
  el._trap = e => {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) { if (document.activeElement === first) { last.focus(); e.preventDefault(); } }
    else            { if (document.activeElement === last)  { first.focus(); e.preventDefault(); } }
  };
  el.addEventListener('keydown', el._trap);
  setTimeout(() => first && first.focus(), 60);
}
function bkReleaseFocus(el) {
  if (el && el._trap) { el.removeEventListener('keydown', el._trap); el._trap = null; }
}

/* ── TOAST ── */
function bkToast(msg, sub = '', ico = '🛒') {
  const t   = document.getElementById('toast');
  if (!t) return;
  const tMsg = document.getElementById('tMsg');
  const tSub = document.getElementById('tSub');
  const tIco = document.getElementById('tIco');
  if (tMsg) tMsg.textContent = msg;
  if (tSub) tSub.textContent = sub;
  if (tIco) tIco.textContent = ico;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 3200);
  bkAnnounce(msg + (sub ? ' ' + sub : ''));
}

/* ── DRAWER ── */
function bkToggleDrawer() {
  const d = document.getElementById('mdrawer');
  const o = document.getElementById('dov');
  const b = document.getElementById('hbBtn');
  if (!d) return;
  const op = d.classList.contains('open');
  d.classList.toggle('open', !op);
  if (o) o.classList.toggle('open', !op);
  if (b) { b.classList.toggle('open', !op); b.setAttribute('aria-expanded', !op); }
  document.body.style.overflow = op ? '' : 'hidden';
  if (!op) bkTrapFocus(d);
  else bkReleaseFocus(d);
}
function bkCloseDrawer() {
  const d = document.getElementById('mdrawer');
  const o = document.getElementById('dov');
  const b = document.getElementById('hbBtn');
  if (d) d.classList.remove('open');
  if (o) o.classList.remove('open');
  if (b) { b.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }
  document.body.style.overflow = '';
  bkReleaseFocus(d);
}
function bkMdAcc(h) {
  const s = h.nextElementSibling, op = h.classList.contains('open');
  document.querySelectorAll('.md-ih.open').forEach(x => { x.classList.remove('open'); x.nextElementSibling?.classList.remove('open'); });
  if (!op) { h.classList.add('open'); s?.classList.add('open'); }
}

/* ── SEARCH SUGGESTIONS ── */
function bkSearchSugg(q) {
  const el = document.getElementById('srchSugg');
  if (!el) return;
  if (!q.trim()) { el.classList.remove('show'); return; }
  const res = BK_PRODUCTS.filter(p =>
    p.nm.toLowerCase().includes(q.toLowerCase()) ||
    p.ds.toLowerCase().includes(q.toLowerCase())
  ).slice(0, 6);
  el.innerHTML = res.map(p =>
    `<div class="ss-item" role="option" tabindex="0" onclick="window.location='product-detail.html?id=${p.id}'" onkeydown="if(event.key==='Enter')window.location='product-detail.html?id=${p.id}'">
      <span style="font-size:20px">${p.emo}</span>
      <div>
        <div style="font-weight:800;font-size:13px">${p.nm}</div>
        <div style="font-size:11px;color:var(--txl)">₹${p.price}</div>
      </div>
    </div>`
  ).join('');
  el.classList.toggle('show', res.length > 0);
}
function bkDoSearch(q) {
  if (!q.trim()) return;
  window.location = `products.html?q=${encodeURIComponent(q.trim())}`;
}

/* ── PINCODE CHECK ── */
function bkCheckPin(pinVal, resultEl) {
  const v = (pinVal || '').trim();
  if (!/^\d{6}$/.test(v)) {
    resultEl.className = 'pin-res err'; resultEl.style.display = 'block';
    resultEl.textContent = '❌ Enter a valid 6-digit pincode';
    return false;
  }
  const sameDay = parseInt(v[0]) % 2 === 0;
  resultEl.className = 'pin-res ok'; resultEl.style.display = 'block';
  resultEl.textContent = sameDay
    ? `✅ Same Day Delivery to ${v}! Order before 2 PM.`
    : `✅ Delivery available to ${v} — Next day by 8 PM.`;
  BK.state.pin = v; BK.savePin();
  document.querySelectorAll('.pin-val').forEach(el => el.textContent = v);
  bkAnnounce(resultEl.textContent);
  return true;
}

/* ── COUNTDOWN TIMER ── */
function bkStartCountdown(targetDate, ids) {
  const { d: dEl, h: hEl, m: mEl, s: sEl } = ids;
  function tick() {
    const diff = new Date(targetDate) - new Date();
    if (diff <= 0) return;
    const pad = n => String(Math.floor(n)).padStart(2, '0');
    if (dEl) dEl.textContent = pad(diff / 86400000);
    if (hEl) hEl.textContent = pad((diff % 86400000) / 3600000);
    if (mEl) mEl.textContent = pad((diff % 3600000) / 60000);
    if (sEl) sEl.textContent = pad((diff % 60000) / 1000);
  }
  tick(); return setInterval(tick, 1000);
}

/* ── DELIVERY TIMER ── */
function bkDeliveryTimer(elId) {
  function tick() {
    const now = new Date(), cut = new Date();
    cut.setHours(14, 0, 0, 0);
    const diff = Math.max(0, cut - now);
    const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    const el = document.getElementById(elId);
    if (el) el.textContent = `${h}:${m}:${s}`;
  }
  tick(); return setInterval(tick, 1000);
}

/* ── HERO SLIDER ── */
function bkInitSlider(slidesId, dotsId, count) {
  let cur = 0;
  const dotsEl = document.getElementById(dotsId);
  if (dotsEl) {
    for (let i = 0; i < count; i++) {
      const d = document.createElement('button');
      d.className = 'sdot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', `Slide ${i + 1} of ${count}`);
      d.onclick = () => goTo(i);
      dotsEl.appendChild(d);
    }
  }
  function goTo(n) {
    cur = n;
    const sl = document.getElementById(slidesId);
    if (sl) sl.style.transform = `translateX(-${n * 100}%)`;
    document.querySelectorAll('.sdot').forEach((d, i) => d.classList.toggle('active', i === n));
  }
  const iv = setInterval(() => goTo((cur + 1) % count), 5500);
  return { goTo, prev: () => goTo((cur - 1 + count) % count), next: () => goTo((cur + 1) % count), stop: () => clearInterval(iv) };
}

/* ── FAQ TOGGLE ── */
function bkToggleFAQ(q) {
  const item = q.parentElement, op = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
  });
  if (!op) { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); }
}

/* ── OTP HELPERS ── */
function bkOtpMove(cur, nextId) {
  if (cur.value.length === 1 && nextId) document.getElementById(nextId)?.focus();
}
function bkOtpBack(e, cur, prevId) {
  if (e.key === 'Backspace' && cur.value === '' && prevId) document.getElementById(prevId)?.focus();
}
function bkOtpTimer(timerElId, btnId, sec = 30) {
  const btn = document.getElementById(btnId);
  if (btn) btn.disabled = true;
  let rem = sec;
  const iv = setInterval(() => {
    rem--;
    const el = document.getElementById(timerElId);
    if (el) el.textContent = rem > 0 ? `Resend in ${rem}s` : '';
    if (rem <= 0) { clearInterval(iv); if (btn) btn.disabled = false; }
  }, 1000);
}
function bkOtpValue(prefix) {
  return [1,2,3,4,5,6].map(n => document.getElementById(`${prefix}${n}`)?.value || '').join('');
}
function bkOtpClear(prefix) {
  [1,2,3,4,5,6].forEach(n => { const el = document.getElementById(`${prefix}${n}`); if(el) el.value=''; });
  document.getElementById(`${prefix}1`)?.focus();
}

/* ── SHARED NAV HTML ── */
function bkNavHTML(activePage = '') {
  return `
  <div id="a11y-live" class="sr-only" aria-live="polite" aria-atomic="true" role="status"></div>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <div class="ticker" role="marquee" aria-label="Promotional offers">
    <div class="tk-track" aria-hidden="true">
      <span>🎀 Free Delivery ₹499+</span><span>✨ BANDHAN20 — 20% off</span>
      <span>📦 Same Day before 2 PM</span><span>🇮🇳 Pan-India delivery</span>
      <span>🌍 International 150+ countries</span><span>🎁 Free gift wrap</span>
      <span>⭐ 4.8/5 · 50,000+ families</span>
      <span>🎀 Free Delivery ₹499+</span><span>✨ BANDHAN20 — 20% off</span>
      <span>📦 Same Day before 2 PM</span><span>🇮🇳 Pan-India delivery</span>
      <span>🌍 International 150+ countries</span><span>🎁 Free gift wrap</span>
      <span>⭐ 4.8/5 · 50,000+ families</span>
    </div>
  </div>

  <nav class="navbar" role="navigation" aria-label="Main navigation">
    <div class="nav-top">
      <button class="hamburger" id="hbBtn" onclick="bkToggleDrawer()" aria-label="Open menu" aria-expanded="false" aria-controls="mdrawer">
        <span class="hb"></span><span class="hb"></span><span class="hb"></span>
      </button>
      <a class="nav-logo" href="home.html" aria-label="BandhanKart - Go to homepage"><span>Bandhan</span>Kart</a>
      <div class="nav-search" role="search">
        <input type="search" id="srchIn" placeholder="Search Rakhis, hampers, gifts…"
          aria-label="Search products" aria-controls="srchSugg" aria-autocomplete="list"
          aria-expanded="false" autocomplete="off"
          oninput="bkSearchSugg(this.value)"
          onkeydown="if(event.key==='Enter')bkDoSearch(this.value)">
        <button class="ns-btn" onclick="bkDoSearch(document.getElementById('srchIn').value)" aria-label="Search">🔍</button>
        <div class="srch-sugg" id="srchSugg" role="listbox" aria-label="Search suggestions"></div>
      </div>
      <button class="nav-pin" onclick="document.getElementById('pinModal').classList.add('open')"
        aria-label="Change delivery pincode" aria-haspopup="dialog">
        📍<div>
          <div style="font-size:10px;color:var(--txl);font-weight:600">Deliver to</div>
          <div class="pin-val" id="pinDisp">${BK.state.pin}</div>
        </div>
      </button>
      <div class="nav-right" role="toolbar" aria-label="Account tools">
        <a class="ni-btn" href="account.html" aria-label="My account${BK.isLoggedIn() ? ' - ' + BK.state.user.name : ''}">
          <span class="ico">👤</span><span id="navULbl">${BK.isLoggedIn() ? BK.state.user.name.substring(0,8) : 'Account'}</span>
        </a>
        <a class="ni-btn" href="wishlist.html" aria-label="Wishlist">
          <span class="ico">❤️</span><span>Wishlist</span>
          <span class="ni-badge" data-badge="wish" style="display:none">0</span>
        </a>
        <a class="ni-btn" href="cart.html" aria-label="Shopping cart">
          <span class="ico">🛒</span><span>Cart</span>
          <span class="ni-badge" data-badge="cart">0</span>
        </a>
        <a class="nav-cta btn-p" href="products.html">Shop Rakhi →</a>
      </div>
    </div>
    <div class="nav-cats" role="tablist" aria-label="Product categories">
      <a class="nc-link${activePage==='bestsellers'?' act':''}" href="products.html?sort=bestsellers">🔥 Best Sellers</a>
      <a class="nc-link${activePage==='all'?' act':''}" href="products.html">All Rakhis</a>
      <a class="nc-link${activePage==='traditional'?' act':''}" href="products.html?cat=traditional">Traditional</a>
      <a class="nc-link${activePage==='designer'?' act':''}" href="products.html?cat=designer">Designer</a>
      <a class="nc-link${activePage==='kids'?' act':''}" href="products.html?cat=kids">Kids</a>
      <a class="nc-link${activePage==='lumba'?' act':''}" href="products.html?cat=lumba">Bhaiya-Bhabhi</a>
      <a class="nc-link${activePage==='silver'?' act':''}" href="products.html?cat=silver">Silver</a>
      <a class="nc-link${activePage==='combo'?' act':''}" href="products.html?cat=combo">Gift Hampers</a>
      <a class="nc-link${activePage==='personalised'?' act':''}" href="customize.html">Personalised</a>
      <a class="nc-link" href="track-order.html">📦 Track Order</a>
    </div>
  </nav>

  <div class="dov" id="dov" onclick="bkCloseDrawer()" aria-hidden="true"></div>
  <div class="mdrawer" id="mdrawer" role="dialog" aria-label="Navigation menu" aria-modal="true">
    <div class="md-hd">
      <a class="md-logo" href="home.html"><span>Bandhan</span>Kart</a>
      <button class="md-x" onclick="bkCloseDrawer()" aria-label="Close menu">✕</button>
    </div>
    <div class="md-bd" role="navigation">
      <div class="md-item">
        <div class="md-ih" onclick="bkMdAcc(this)" role="button" aria-expanded="false" tabindex="0"><span>🎀 Collections</span><span class="md-ar">▼</span></div>
        <div class="md-sub">
          <a href="products.html">🎀 All Rakhis</a>
          <a href="products.html?cat=traditional">🧵 Traditional</a>
          <a href="products.html?cat=designer">💎 Designer</a>
          <a href="products.html?cat=silver">🥈 Silver</a>
          <a href="products.html?cat=personalised">✏️ Personalised</a>
        </div>
      </div>
      <div class="md-item">
        <div class="md-ih" onclick="bkMdAcc(this)" role="button" aria-expanded="false" tabindex="0"><span>🎁 Gift Sets</span><span class="md-ar">▼</span></div>
        <div class="md-sub">
          <a href="products.html?cat=combo">🎁 Gift Hampers</a>
          <a href="products.html?cat=kids">🧸 Kids Rakhis</a>
          <a href="products.html?cat=lumba">🌸 Bhaiya-Bhabhi</a>
        </div>
      </div>
      <a class="md-lnk" href="customize.html">✏️ Customise Rakhi</a>
      <a class="md-lnk" href="cart.html">🛒 My Cart <span data-badge="cart" style="background:var(--pr);color:#fff;font-size:10px;font-weight:900;padding:1px 6px;border-radius:10px;margin-left:4px">0</span></a>
      <a class="md-lnk" href="wishlist.html">❤️ Wishlist</a>
      <a class="md-lnk" href="track-order.html">📦 Track Order</a>
      <a class="md-lnk" href="account.html">👤 My Account</a>
      <a class="md-lnk" href="admin/login.html">🔐 Admin / Staff</a>
    </div>
    <div class="md-ft">
      <a href="products.html" class="md-shop" role="button">🛒 Shop Rakhi Now</a>
    </div>
  </div>
  `;
}

/* ── SHARED FOOTER HTML ── */
function bkFooterHTML() {
  return `
  <div class="nl" role="complementary" aria-label="Newsletter signup">
    <div class="nl-l">
      <h2>Get <em>₹100 Off</em> Your First Order 🎁</h2>
      <p>Subscribe for exclusive deals, early access &amp; Rakhi season offers</p>
    </div>
    <div class="nl-form" role="form" aria-label="Email subscription">
      <input type="email" class="nl-inp" id="nlEmail" placeholder="Enter your email address"
        aria-label="Your email address" autocomplete="email">
      <button class="nl-btn" onclick="bkSubNL()" aria-label="Subscribe to newsletter">Subscribe →</button>
    </div>
  </div>

  <footer class="footer-top" role="contentinfo">
    <div>
      <a class="ft-logo" href="home.html" aria-label="BandhanKart homepage"><span>Bandhan</span>Kart</a>
      <p class="ft-desc">India's favourite Rakhi destination — 200+ handcrafted designs, same-day delivery in 1000+ cities, worldwide shipping to 150+ countries. Celebrating siblings since 2019.</p>
      <div class="ft-soc" aria-label="Social media links">
        <a href="#" class="ft-sc" aria-label="Instagram">📸</a>
        <a href="#" class="ft-sc" aria-label="Facebook">📘</a>
        <a href="#" class="ft-sc" aria-label="Pinterest">📌</a>
        <a href="#" class="ft-sc" aria-label="YouTube">▶️</a>
      </div>
    </div>
    <div class="ft-col">
      <h3>Collections</h3>
      <ul>
        <li><a href="products.html?cat=traditional">Traditional Rakhis</a></li>
        <li><a href="products.html?cat=designer">Designer Rakhis</a></li>
        <li><a href="products.html?cat=kids">Kids Rakhis</a></li>
        <li><a href="products.html?cat=lumba">Bhaiya-Bhabhi Sets</a></li>
        <li><a href="products.html?cat=silver">Silver Rakhis</a></li>
        <li><a href="customize.html">Personalised</a></li>
      </ul>
    </div>
    <div class="ft-col">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="track-order.html">Track My Order</a></li>
        <li><a href="#">Return Policy</a></li>
        <li><a href="#">Shipping Info</a></li>
        <li><a href="home.html#faq">FAQs</a></li>
        <li><a href="#">Contact Us</a></li>
        <li><a href="admin/login.html">Admin Panel</a></li>
      </ul>
    </div>
    <div class="ft-col">
      <h3>Contact</h3>
      <ul>
        <li><a href="tel:+919876543210">📞 +91 98765 43210</a></li>
        <li><a href="mailto:hello@bandhankart.in">✉️ hello@bandhankart.in</a></li>
        <li><a href="#">💬 WhatsApp Support</a></li>
        <li><a href="#">📍 Mumbai, India</a></li>
        <li><a href="#" style="color:var(--goldl)">🏢 Corporate Gifting</a></li>
      </ul>
    </div>
  </footer>
  <div class="footer-bot">
    <p class="fb-copy">© 2025 BandhanKart · Made with ❤️ in India 🇮🇳 · <a href="#" style="color:#666">Privacy Policy</a> · <a href="#" style="color:#666">Terms of Use</a></p>
    <div class="fb-pays" aria-label="Accepted payment methods">
      <span class="pay-t" aria-label="UPI">UPI</span>
      <span class="pay-t" aria-label="Visa">Visa</span>
      <span class="pay-t" aria-label="Mastercard">MC</span>
      <span class="pay-t" aria-label="PhonePe">PhonePe</span>
      <span class="pay-t" aria-label="Google Pay">GPay</span>
      <span class="pay-t" aria-label="Paytm">Paytm</span>
      <span class="pay-t" aria-label="Cash on Delivery">COD</span>
    </div>
  </div>

  <nav class="mob-nav" aria-label="Mobile bottom navigation">
    <div class="mn-inner">
      <a class="mn-btn" href="home.html" aria-label="Home"><span class="mn-ico">🏠</span><span class="mn-lbl">Home</span></a>
      <a class="mn-btn" href="products.html" aria-label="Browse categories"><span class="mn-ico">🗂️</span><span class="mn-lbl">Shop</span></a>
      <a class="mn-btn" href="cart.html" aria-label="Shopping cart">
        <span class="mn-ico">🛒</span><span class="mn-lbl">Cart</span>
        <span class="mn-badge" data-badge="cart">0</span>
      </a>
      <a class="mn-btn" href="wishlist.html" aria-label="Wishlist"><span class="mn-ico">❤️</span><span class="mn-lbl">Wishlist</span></a>
      <a class="mn-btn" href="account.html" aria-label="My account"><span class="mn-ico">👤</span><span class="mn-lbl">Account</span></a>
    </div>
  </nav>

  <div class="pwa-b" id="pwaB" role="alertdialog" aria-label="Install app banner" aria-live="polite">
    <span class="pwa-ico" aria-hidden="true">🎀</span>
    <div class="pwa-txt">
      <div class="pwa-ttl">Install BandhanKart App</div>
      <div class="pwa-sub">Add to homescreen for quick access!</div>
    </div>
    <div>
      <button class="pwa-install" onclick="bkInstallPWA()">Install</button>
      <button class="pwa-dismiss" onclick="bkDismissPWA()" aria-label="Dismiss install prompt">✕</button>
    </div>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite">
    <span id="tIco" aria-hidden="true">🛒</span>
    <div><div class="ts-msg" id="tMsg"></div><div class="ts-sub" id="tSub"></div></div>
  </div>

  <div class="modal-ov" id="pinModal" role="dialog" aria-label="Check delivery availability" aria-modal="true">
    <div class="modal-box">
      <div class="modal-hd">
        <h2 class="modal-title">📍 Check Delivery</h2>
        <button class="modal-x" onclick="document.getElementById('pinModal').classList.remove('open')" aria-label="Close pincode checker">✕</button>
      </div>
      <div class="modal-body">
        <p style="font-size:13px;color:var(--txm);margin-bottom:14px">Enter your pincode to check same-day delivery availability.</p>
        <div style="display:flex;gap:8px">
          <input class="form-input" type="text" id="pinIn" placeholder="6-digit Pincode" maxlength="6"
            inputmode="numeric" autocomplete="postal-code" aria-label="Enter 6-digit pincode"
            onkeydown="if(event.key==='Enter')bkSubmitPin()">
          <button class="btn-p" onclick="bkSubmitPin()" style="border-radius:8px;padding:11px 18px;white-space:nowrap">Check</button>
        </div>
        <div id="pinRes" class="pin-res" style="display:none" aria-live="polite"></div>
      </div>
    </div>
  </div>
  `;
}

/* ── NEWSLETTER ── */
function bkSubNL() {
  const el = document.getElementById('nlEmail');
  if (!el) return;
  if (el.value && el.value.includes('@')) {
    el.value = '✓ Subscribed! ₹100 coupon sent to your email 🎉';
    el.style.color = 'var(--green)'; el.style.fontWeight = '700';
    bkAnnounce('Successfully subscribed to newsletter.');
  } else {
    el.setAttribute('aria-invalid', 'true');
    el.style.outline = '2px solid red';
    setTimeout(() => { el.style.outline = ''; el.removeAttribute('aria-invalid'); }, 1200);
    bkAnnounce('Please enter a valid email address.');
  }
}

/* ── PINCODE SUBMIT ── */
function bkSubmitPin() {
  const v  = document.getElementById('pinIn')?.value || '';
  const el = document.getElementById('pinRes');
  if (!el) return;
  const ok = bkCheckPin(v, el);
  if (ok) setTimeout(() => document.getElementById('pinModal')?.classList.remove('open'), 2000);
}

/* ── PWA ── */
let _deferredPWA = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); _deferredPWA = e; });
function bkInstallPWA() {
  if (_deferredPWA) { _deferredPWA.prompt(); _deferredPWA.userChoice.then(() => { _deferredPWA = null; bkDismissPWA(); }); }
  else bkDismissPWA();
}
function bkDismissPWA() {
  document.getElementById('pwaB')?.classList.remove('show');
  localStorage.setItem('bk_pwa_dismissed', '1');
}

/* ── ESCAPE KEY ── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-ov.open,[role="dialog"].open').forEach(m => {
      m.classList.remove('open');
      bkReleaseFocus(m);
    });
    bkCloseDrawer();
  }
});

/* ── CLOSE MODAL ON BACKDROP CLICK ── */
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-ov')) {
    e.target.classList.remove('open');
    bkReleaseFocus(e.target);
  }
  // close search suggestions
  if (!document.querySelector('.nav-search')?.contains(e.target)) {
    document.getElementById('srchSugg')?.classList.remove('show');
  }
});

/* ── PRODUCT CARD RENDERER ── */
function bkProductCard(p) {
  const off = Math.round(((p.old - p.price) / p.old) * 100);
  const inWL = BK.inWish(p.id);
  return `
    <article class="prod-card" tabindex="0" role="article"
      aria-label="${p.nm}, ₹${p.price}"
      onclick="window.location='product-detail.html?id=${p.id}'"
      onkeydown="if(event.key==='Enter'||event.key===' '){window.location='product-detail.html?id=${p.id}';event.preventDefault()}">
      <div class="pc-img">
        <span class="pc-emo" aria-hidden="true">${p.emo}</span>
        ${p.badge ? `<span class="pc-badge ${p.badge}" aria-label="${p.badgeTxt}">${p.badgeTxt}</span>` : ''}
        <button class="pc-wish" onclick="event.stopPropagation();bkToggleWishBtn(${p.id},this)"
          aria-label="${inWL ? 'Remove from wishlist' : 'Add to wishlist'}: ${p.nm}"
          aria-pressed="${inWL}">${inWL ? '❤️' : '🤍'}</button>
      </div>
      <div class="pc-body">
        <div class="pc-rat" aria-label="Rating: ${p.rating} out of 5, ${p.reviews} reviews">
          <span class="pc-stars" aria-hidden="true">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}</span>
          <span class="pc-rev">${p.rating} (${p.reviews})</span>
        </div>
        <h3 class="pc-nm">${p.nm}</h3>
        <p class="pc-ds">${p.ds}</p>
        <p class="pc-del" aria-label="Delivery: ${p.delivery}">🚚 ${p.delivery}</p>
        <div class="pc-ft">
          <div>
            <span class="pc-price">₹${p.price}</span>
            <span class="pc-old" aria-label="Original price ₹${p.old}">₹${p.old}</span>
            <span class="pc-off" aria-label="${off} percent off">${off}% off</span>
          </div>
          <button class="pc-add" onclick="event.stopPropagation();bkAddAndToast(${p.id})"
            aria-label="Add ${p.nm} to cart">+</button>
        </div>
      </div>
    </article>`;
}

function bkToggleWishBtn(id, btn) {
  const added = BK.toggleWish(id);
  if (btn) { btn.textContent = added ? '❤️' : '🤍'; btn.setAttribute('aria-pressed', added); }
  const p = BK_PRODUCTS.find(x => x.id === id);
  bkToast(added ? `❤️ ${p?.nm} added to wishlist` : `💔 Removed from wishlist`, '', added ? '❤️' : '💔');
}

function bkAddAndToast(id) {
  BK.addToCart(id);
  const p = BK_PRODUCTS.find(x => x.id === id);
  if (p) bkToast(`🛒 ${p.nm} added!`, `₹${p.price} · ${BK.cartCount()} items in cart`);
}

/* ── PWA SHOW AFTER 8s ── */
document.addEventListener('DOMContentLoaded', () => {
  if (!localStorage.getItem('bk_pwa_dismissed')) {
    setTimeout(() => document.getElementById('pwaB')?.classList.add('show'), 8000);
  }
  // Init badges
  BK.updateBadges();
});
