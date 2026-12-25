# Go live on globalfinanceconsultancy.com with Google Firebase
1. https://console.firebase.google.com > Add project.
2. Build > Firestore Database > Create database (production mode; a Mumbai region suits India).
3. Build > Authentication > Sign-in method > Email/Password > Enable. Under Users, add your 2 admins with strong passwords.
4. Project settings > Your apps > Web. Copy apiKey and projectId into js/firebase-config.js.
5. Put the same 2 admin emails in firestore.rules.
6. In this folder: npm install -g firebase-tools; firebase login; firebase use --add; firebase deploy
7. Hosting > Add custom domain > globalfinanceconsultancy.com (and www). Add the DNS records shown at your domain registrar. HTTPS is automatic.

Admin: https://globalfinanceconsultancy.com/admin/ronqvqm3115r/
Note: everything saved, including drafts, is publicly readable. Do not store private data in it.
