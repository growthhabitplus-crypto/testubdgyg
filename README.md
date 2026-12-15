# Upgrader BD — Homepage V6 (Customer Profile + Google Login)

Static HTML/CSS/JS storefront with a customer profile drawer and Firebase Google Authentication integration.

## Important: enable Google sign-in before publishing
1. Open https://console.firebase.google.com/ and create/select a Firebase project.
2. In Project settings → General → Your apps, register a Web App and copy its Firebase config.
3. In Authentication → Sign-in method, enable **Google**.
4. In Authentication → Settings → Authorized domains, add your Vercel domain (for example `testubdgyg.vercel.app`) and your custom domain `upgrader.com.bd` when connected.
5. Open `script.js` and replace the four placeholder values in `firebaseConfig` (`apiKey`, `authDomain`, `projectId`, `appId`) with your real project values.
6. Upload/replace `index.html`, `style.css`, `script.js`, `README.md`, and the complete `assets/` folder in the root of your GitHub repository. Commit changes; Vercel redeploys automatically.

The Google button and profile interface are included, but real Google sign-in will not work until Firebase is configured. Do not share private service-account keys; Firebase web config is designed for client apps. Set Firebase Authentication security rules and add a privacy policy before collecting customer data.

Wallet, orders, payment, and product prices remain demo-only.
