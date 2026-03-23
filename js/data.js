/* ═══════════════════════════════════════════
   BandhanKart — Shared Data & State
   js/data.js
═══════════════════════════════════════════ */

'use strict';

/* ── PRODUCT DATA ── */
const BK_PRODUCTS = [
  {id:1,nm:'Royal Zardozi Rakhi',ds:'Gold zardozi threadwork on pure silk. Handwoven by master craftsmen from Varanasi.',price:349,old:499,emo:'🎀',badge:'b-best',badgeTxt:'Best Seller',cat:'designer',rating:4.9,reviews:218,delivery:'Same Day — order before 2 PM',sizes:['S','M','L'],styles:['Red','Gold'],material:'Silk & Zardozi',origin:'Varanasi',inStock:true,featured:true},
  {id:2,nm:'Sandalwood Bead Rakhi',ds:'Aromatic sandalwood beads with gold spacers. Natural fragrance that lasts all day.',price:199,old:299,emo:'🪡',badge:'b-new',badgeTxt:'New',cat:'traditional',rating:4.8,reviews:94,delivery:'Free delivery by Tomorrow',sizes:['Standard'],styles:['Natural','Dark'],material:'Sandalwood',origin:'Mysore',inStock:true,featured:false},
  {id:3,nm:'Chota Bheem Rakhi',ds:'Cartoon favourite for little brothers. With a matching chocolate bar!',price:129,old:199,emo:'🦸',badge:'b-hot',badgeTxt:'Hot',cat:'kids',rating:5.0,reviews:312,delivery:'Same Day — order before 2 PM',sizes:['Kids'],styles:['Multicolor'],material:'Plastic & Thread',origin:'Mumbai',inStock:true,featured:true},
  {id:4,nm:'Lumba Bhabhi Set',ds:'Beautiful silk Lumba for Bhabhi. Comes with matching box.',price:249,old:349,emo:'🌸',badge:'',badgeTxt:'',cat:'lumba',rating:4.7,reviews:87,delivery:'Free delivery by Tomorrow',sizes:['S','M'],styles:['Pink','Red','Gold'],material:'Silk',origin:'Jaipur',inStock:true,featured:false},
  {id:5,nm:'Rakhi + Kaju Katli',ds:'Premium designer Rakhi paired with 250g fresh Kaju Katli from a master halwai.',price:599,old:799,emo:'🍬',badge:'b-sale',badgeTxt:'25% Off',cat:'combo',rating:4.9,reviews:445,delivery:'Same Day — order before 2 PM',sizes:['Standard'],styles:['Classic'],material:'Mixed',origin:'Mumbai',inStock:true,featured:true},
  {id:6,nm:'Peacock Meenakari Rakhi',ds:'Intricate Meenakari enamel art on silver base. Peacock motif — rare collector piece.',price:449,old:649,emo:'🦚',badge:'',badgeTxt:'',cat:'designer',rating:4.8,reviews:162,delivery:'Free delivery by Tomorrow',sizes:['S','M','L'],styles:['Peacock Blue','Gold'],material:'Meenakari Enamel',origin:'Jaipur',inStock:true,featured:false},
  {id:7,nm:'Spiderman Kids Rakhi',ds:'Marvel hero Rakhi set with a chocolate bar. Kids go absolutely wild for this!',price:149,old:249,emo:'🕷️',badge:'b-hot',badgeTxt:'Hot',cat:'kids',rating:4.9,reviews:283,delivery:'Same Day — order before 2 PM',sizes:['Kids'],styles:['Red-Blue'],material:'Plastic',origin:'Delhi',inStock:true,featured:true},
  {id:8,nm:'Festival Grand Hamper',ds:'Rakhi + Sweets + Dry Fruits + Scented Candle + Personalised Card. The complete experience.',price:999,old:1299,emo:'🎁',badge:'b-best',badgeTxt:'Best Seller',cat:'combo',rating:5.0,reviews:189,delivery:'Free delivery by Tomorrow',sizes:['Standard','Large'],styles:['Classic','Luxury'],material:'Mixed',origin:'Mumbai',inStock:true,featured:true},
  {id:9,nm:'925 Sterling Silver Rakhi',ds:'Hallmarked 925 silver Rakhi with premium velvet gift box. A treasure she will keep forever.',price:899,old:1199,emo:'🪙',badge:'b-new',badgeTxt:'New',cat:'silver',rating:4.9,reviews:76,delivery:'Free delivery by Tomorrow',sizes:['2"','2.5"','3"'],styles:['Silver','Rose Gold'],material:'925 Sterling Silver',origin:'Rajkot',inStock:true,featured:false},
  {id:10,nm:'Eco Seed Rakhi',ds:'Plant it after Raksha Bandhan — grows into a tulsi or neem tree. Gifting that gives back.',price:249,old:349,emo:'🌿',badge:'b-new',badgeTxt:'Eco',cat:'personalised',rating:4.8,reviews:143,delivery:'Free delivery by Tomorrow',sizes:['Standard'],styles:['Green','Brown'],material:'Seed Paper',origin:'Pune',inStock:true,featured:false},
  {id:11,nm:'Bhaiya-Bhabhi Combo',ds:'Matching Rakhi + Lumba set for brother and sister-in-law. Comes in premium gift box.',price:349,old:499,emo:'👫',badge:'b-sale',badgeTxt:'30% Off',cat:'lumba',rating:4.7,reviews:201,delivery:'Free delivery by Tomorrow',sizes:['S','M','L'],styles:['Red','Gold','Pink'],material:'Silk & Thread',origin:'Varanasi',inStock:true,featured:false},
  {id:12,nm:'Personalised Photo Rakhi',ds:'Upload your favourite photo — printed on a premium resin Rakhi charm. One of a kind.',price:399,old:549,emo:'📸',badge:'b-best',badgeTxt:'Popular',cat:'personalised',rating:4.9,reviews:318,delivery:'2-3 days (custom order)',sizes:['Standard'],styles:['Classic','Modern'],material:'Resin & Thread',origin:'Bengaluru',inStock:true,featured:false},
];

/* ── CATEGORY DATA ── */
const BK_CATEGORIES = [
  {ico:'🎀',nm:'Traditional',slug:'traditional',count:48,desc:'Classic Rakhis with timeless charm'},
  {ico:'💎',nm:'Designer',slug:'designer',count:39,desc:'Artisan crafted luxury designs'},
  {ico:'🧸',nm:'Kids',slug:'kids',count:27,desc:'Cartoon & character Rakhis'},
  {ico:'🥈',nm:'Silver',slug:'silver',count:16,desc:'Hallmarked silver Rakhis'},
  {ico:'🌸',nm:'Bhaiya-Bhabhi',slug:'lumba',count:19,desc:'Matching sets for brother & wife'},
  {ico:'🎁',nm:'Gift Hampers',slug:'combo',count:32,desc:'Rakhi + sweets + more combos'},
  {ico:'✏️',nm:'Personalised',slug:'personalised',count:21,desc:'Custom name, message, photo'},
  {ico:'🪔',nm:'Pooja Thali',slug:'pooja',count:14,desc:'Complete pooja thali sets'},
];

/* ── COUPON DATA ── */
const BK_COUPONS = {
  BANDHAN20: {type:'percent', val:20, min:0,   desc:'20% off all orders',        maxUses:500,  expires:'2025-08-09'},
  FIRST100:  {type:'flat',    val:100,min:499,  desc:'₹100 off on ₹499+',         maxUses:1000, expires:'2025-12-31'},
  FREESHIP:  {type:'ship',    val:0,  min:199,  desc:'Free shipping on ₹199+',    maxUses:999,  expires:'2025-08-31'},
  SILVER10:  {type:'percent', val:10, min:800,  desc:'10% off on silver Rakhis',  maxUses:200,  expires:'2025-08-15'},
  INTL10:    {type:'percent', val:10, min:0,    desc:'10% off international orders',maxUses:300, expires:'2025-08-09'},
};

/* ── CUSTOMER REVIEWS DATA ── */
const BK_REVIEWS = {
  1:[{nm:'Priya S.',stars:5,txt:'Absolutely stunning! The zardozi work is exquisite.',date:'12 Aug 2024'},{nm:'Meena R.',stars:5,txt:'My brother was so moved — said it was the most thoughtful gift ever.',date:'10 Aug 2024'}],
  3:[{nm:'Ritu K.',stars:5,txt:'My son\'s face lit up! Bheem is his favourite. Will buy again.',date:'9 Aug 2024'}],
  5:[{nm:'Anjali M.',stars:5,txt:'Delivered same day! Kaju Katli was super fresh. 10/10!',date:'11 Aug 2024'},{nm:'Divya P.',stars:4,txt:'Great combo, packaging was gorgeous. Slight delay but worth it.',date:'8 Aug 2024'}],
  8:[{nm:'Sunita P.',stars:5,txt:'Grand hamper exceeded expectations. Will order every year!',date:'9 Aug 2024'}],
};

/* ── FAQ DATA ── */
const BK_FAQS = [
  {q:'What is the last date to order for Raksha Bandhan delivery?',a:'Order before 2 PM for same-day delivery. For Raksha Bandhan (Aug 9), order by Aug 7 for standard and Aug 8 for express. Same-day available till Aug 9 before 2 PM in 500+ cities.'},
  {q:'Can I send Rakhi internationally?',a:'Yes! We deliver to 150+ countries worldwide. International orders take 5–7 business days. Use code INTL10 for 10% off on international orders.'},
  {q:'How does Rakhi personalisation work?',a:'Click "Customise" on any product. Add your brother\'s name, write a message, choose thread colour, and select gift box style. Personalised Rakhis take 1 extra day to process.'},
  {q:'What payment methods are accepted?',a:'UPI (GPay, PhonePe, Paytm, BHIM), Debit/Credit Cards (Visa, Mastercard, RuPay), Net Banking, and Cash on Delivery (COD) for orders up to ₹5000.'},
  {q:'What is the return & refund policy?',a:'7-day easy return for damaged or incorrect items. For personalised Rakhis, returns accepted only if defective. Refunds processed within 5–7 business days to original payment method.'},
  {q:'Do you offer bulk / corporate orders?',a:'Absolutely! We offer special pricing for bulk orders of 50+ Rakhis. Contact us at corporate@bandhankart.in or WhatsApp +91 98765 43210.'},
];

/* ── APP STATE ── */
window.BK = window.BK || {};

BK.state = {
  cart: JSON.parse(localStorage.getItem('bk_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('bk_wish') || '[]'),
  user: JSON.parse(sessionStorage.getItem('bk_user') || 'null'),
  pin: localStorage.getItem('bk_pin') || '400001',
  couponCode: '',
  couponDisc: 0,
};

BK.saveCart  = () => localStorage.setItem('bk_cart',  JSON.stringify(BK.state.cart));
BK.saveWish  = () => localStorage.setItem('bk_wish',  JSON.stringify(BK.state.wishlist));
BK.saveUser  = () => sessionStorage.setItem('bk_user', JSON.stringify(BK.state.user));
BK.savePin   = () => localStorage.setItem('bk_pin',   BK.state.pin);

/* Cart helpers */
BK.cartCount  = () => BK.state.cart.reduce((s,i) => s + i.qty, 0);
BK.cartTotal  = () => BK.state.cart.reduce((s,i) => s + i.price * i.qty, 0);
BK.addToCart  = (id, qty=1, opts={}) => {
  const p = BK_PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const ex = BK.state.cart.find(c => c.id === id);
  if (ex) ex.qty += qty;
  else BK.state.cart.push({ ...p, qty, customName: opts.name||'', customMsg: opts.msg||'', threadColor: opts.color||'' });
  BK.saveCart();
  BK.updateBadges();
};
BK.removeFromCart = (id) => { BK.state.cart = BK.state.cart.filter(c => c.id !== id); BK.saveCart(); BK.updateBadges(); };
BK.updateQty  = (id, qty) => { const c = BK.state.cart.find(x => x.id === id); if(c){ c.qty = Math.max(0, qty); if(c.qty===0) BK.removeFromCart(id); else { BK.saveCart(); BK.updateBadges(); } } };

/* Wishlist helpers */
BK.inWish     = (id) => BK.state.wishlist.some(w => w.id === id);
BK.toggleWish = (id) => {
  const idx = BK.state.wishlist.findIndex(w => w.id === id);
  if (idx > -1) BK.state.wishlist.splice(idx, 1);
  else { const p = BK_PRODUCTS.find(x => x.id === id); if(p) BK.state.wishlist.push(p); }
  BK.saveWish();
  BK.updateBadges();
  return BK.inWish(id);
};

/* Badge updater */
BK.updateBadges = () => {
  const cn = BK.cartCount(), wn = BK.state.wishlist.length;
  document.querySelectorAll('[data-badge="cart"]').forEach(el => el.textContent = cn);
  document.querySelectorAll('[data-badge="wish"]').forEach(el => { el.textContent = wn; el.style.display = wn > 0 ? 'flex' : 'none'; });
};

/* Auth helper */
BK.isLoggedIn = () => !!BK.state.user;
BK.login      = (name, contact) => { BK.state.user = { name, contact, loginAt: Date.now() }; BK.saveUser(); };
BK.logout     = () => { BK.state.user = null; sessionStorage.removeItem('bk_user'); };

/* Coupon helper */
BK.applyCoupon = (code) => {
  const cp = BK_COUPONS[code.toUpperCase()];
  if (!cp) return { ok: false, msg: 'Invalid coupon code. Try BANDHAN20 or FIRST100.' };
  const sub = BK.cartTotal();
  if (cp.min && sub < cp.min) return { ok: false, msg: `Min order ₹${cp.min} required to use this coupon.` };
  let disc = 0;
  if (cp.type === 'percent') disc = Math.round(sub * cp.val / 100);
  else if (cp.type === 'flat') disc = cp.val;
  BK.state.couponCode = code.toUpperCase();
  BK.state.couponDisc = disc;
  return { ok: true, disc, msg: cp.desc };
};

/* Init on load */
document.addEventListener('DOMContentLoaded', () => {
  BK.updateBadges();
  // Populate nav user label if present
  const ul = document.getElementById('navULbl');
  if (ul && BK.state.user) ul.textContent = BK.state.user.name.substring(0, 8);
});
