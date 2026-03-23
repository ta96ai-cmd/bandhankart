# 🎀 BandhanKart — Rakhi E-Commerce Platform

India's most loved Rakhi store — fully modular static HTML/CSS/JS site.

## 🔗 Live Demo
Deployed on Vercel: [your-url-here]

## 📁 Project Structure
```
bandhankart/
├── index.html           ← Entry (Intro + Auth)
├── home.html            ← Homepage
├── products.html        ← Shop + Filters
├── product-detail.html  ← Single Product
├── cart.html            ← Shopping Cart
├── checkout.html        ← 3-step Checkout
├── wishlist.html        ← Wishlist
├── customize.html       ← Personalise Rakhi
├── track-order.html     ← Order Tracking
├── account.html         ← User Account
├── css/style.css        ← Shared Styles
├── js/data.js           ← Data + State
├── js/utils.js          ← Shared Utilities
└── admin/               ← Admin Panel (10 pages)
    ├── login.html
    ├── dashboard.html
    ├── orders.html
    ├── products.html
    ├── categories.html
    ├── inventory.html
    ├── customers.html
    ├── coupons.html
    ├── reports.html
    ├── staff.html
    └── settings.html
```

## 🔐 Demo Credentials

**Customer Login:** Any mobile (10 digits) or email → OTP: `123456`

**Admin Panel** (`/admin`):
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@bandhankart.in | admin@123 |
| Manager | manager@bandhankart.in | staff@123 |
| Orders | orders@bandhankart.in | staff@123 |

## 🚀 Deploy

### GitHub + Vercel (Recommended)
1. Push this folder to a GitHub repo
2. Connect repo on vercel.com
3. Framework: **Other** (Static HTML)
4. Root directory: `.` (leave default)
5. Deploy!

## 🛠 Tech Stack
- Pure HTML5 / CSS3 / Vanilla JS
- No frameworks, no build step
- localStorage for cart/wishlist/auth state
- Fully responsive — Mobile + Desktop

## ✨ Features
- Cinematic intro + OTP auth flow
- 12 products with filters, sort, search
- Cart with coupon codes (BANDHAN20, FIRST100, FREESHIP)
- 3-step checkout
- Rakhi personalisation builder
- Order tracking with demo data
- Full admin panel (10 modules)
- WCAG accessibility (ARIA, focus trap, screen reader)
