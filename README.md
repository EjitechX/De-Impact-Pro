# De-impact Pro

Responsive black-and-gold personal brand website for Emmanuel Akachukwu with a separate Firebase-authenticated admin panel and manual bank-transfer consultation workflow.

## Main files
- `index.html` — public website
- `admin.html` — separate admin panel (loads shared CSS/JS/assets from this package)
- `app.js`, `styles.css` — public website
- `admin.js`, `admin.css` — admin panel
- `firebase-config.js`, `firebase-bridge.js`, `firestore.rules` — Firebase Spark integration
- `assets/` — supplied logo and portraits

## Firebase
The project config is already inserted. Admin email: `emmanuelakachukwu601@gmail.com`. Admin sign-in uses Firebase Authentication. Firestore stores site content, bookings, and image documents. The admin compresses images at high visual quality before upload; see `README-FIREBASE-SETUP.md`.

## Consultation payment
Fee: ₦25,000 by default (editable). OPay account: Emmanuel Akachukwu Ugwu, 7039903403 (editable). Bookings remain pending until the actual incoming transfer is checked manually. A receipt or reference is not proof of payment.
