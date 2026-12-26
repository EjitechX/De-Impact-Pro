# De-impact Pro — Standalone Admin Portal (Firebase Spark)

## Deploy as a separate website
Upload the entire contents of this folder to its own static hosting project or subdomain. The admin portal includes its own HTML, CSS, JavaScript, Firebase configuration, and logo assets. It does not load files from the public website.

## Sign-in and access control
Sign in using the administrator account already created in Firebase Authentication. No email address is hardcoded or allowlisted in the admin website. The Firestore rules require an authenticated Firebase user for admin operations. For this setup, turn OFF public Email/Password sign-up in Firebase Authentication; keep only the account(s) you created for administration. If public sign-up is enabled, any registered user would satisfy the authenticated-user rule.

## Firestore rules
Publish the accompanying `firestore.rules` in Firebase Console → Firestore Database → Rules. The rules allow public reading of website content and media, public creation of pending consultation bookings, and authenticated-user management of website content, media and bookings. Keep public sign-up disabled.

## Images on Spark
Image compression runs inside the admin browser before upload. It preserves dimensions up to 2,200 px on the longest edge and starts at 92% WebP quality, reducing only as needed to fit the Firestore document budget. Each image is stored as a separate media document. Firestore documents have a 1 MiB maximum; the app targets a smaller payload to leave room for metadata.

## Important
The Firebase web config is public client configuration. Never put service-account credentials or private keys in this folder. Manual payment verification remains required: verify the actual incoming OPay transfer before approving a booking.
