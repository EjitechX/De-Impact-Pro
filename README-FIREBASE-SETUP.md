# De-impact Pro — Firebase Spark setup

## Included
- `index.html`: public website
- `admin.html`: separate admin panel
- `app.js`, `admin.js`, CSS and `assets/`: site code and supplied brand media
- `firebase-config.js`: the supplied Firebase web configuration
- `firebase-bridge.js`: Firestore synchronization
- `firestore.rules`: security rules

## Firebase account
The admin email is prefilled as `emmanuelakachukwu601@gmail.com`. The admin must sign in with the password for that account in Firebase Authentication. The same email is allowlisted in `firebase-bridge.js` and `firestore.rules`.

## Image handling on Spark
The admin panel compresses uploaded images in the browser before sending them to Firestore. It resizes only when needed (maximum long edge 2,200 px), uses WebP at high quality (starting at 92%), and targets a maximum of 620 KiB per image. Each image is stored in its own `media/{imageKey}` document, rather than putting all images in the public content document. This avoids the Firestore 1 MiB per-document limit being consumed by the whole image gallery. Existing supplied images remain in `assets/` until replaced.

## Deployment
Keep `index.html`, `admin.html`, JS, CSS and `assets/` in the same deployed directory. The separate `admin.html` file is not standalone by itself; it loads shared files from the main website package. Open `/admin.html` to manage the site.

## Payment verification
Bookings are created as `pending`. Check the actual incoming OPay transaction in the OPay account before approving. A receipt or transfer reference alone is not proof of payment. Rejection requires a reason.

## Security and limits
- No Cloud Functions, Firebase Storage, or Blaze upgrade is used.
- Firebase web config is public client configuration; never publish service-account keys.
- The admin email is an allowlist in Firestore rules. Keep it identical to the Firebase Authentication account email.
- Firestore public booking creation is open to unauthenticated visitors; use Firebase App Check and appropriate abuse controls before broad promotion.
- Image compression is client-side; Firestore still enforces its 1 MiB document limit.
