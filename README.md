# 🛡️ Cyber Assistant

A mobile cybersecurity assistant built with **React Native** (Android) and a **Node.js** backend. It helps everyday users check links, passwords, messages and Wi-Fi networks, look up vulnerabilities, and get step-by-step help after a security incident.

---

## ✨ Features

| Feature | What it does | Needs internet? |
|---|---|---|
| 🔗 **Link Checker** | Checks a URL against Google Safe Browsing for known malware and phishing | Yes (via backend) |
| 🔑 **Password Check** | Checks if a password appeared in known data breaches (Have I Been Pwned, k-anonymity) | Yes |
| 📩 **Scam Message Analyzer** | AI review of an SMS, email or WhatsApp message for scam signs | Yes (via backend) |
| 💬 **Security Assistant** | AI chat that answers cybersecurity questions | Yes (via backend) |
| 🎲 **Password Generator** | Creates strong random passwords on the phone | No |
| 📊 **Password Strength** | Rates a password as Weak, Medium or Strong on the phone | No |
| 🚨 **Incident Response** | Step-by-step guides for hacked accounts, infected phones, scams and leaks | No |
| 🧠 **Tips & Quiz** | Safety tips and a short quiz | No |
| 📶 **Wi-Fi Safety** | Questions to judge how risky a Wi-Fi network is, with tips | No |
| 🐞 **CVE Lookup** | Looks up a vulnerability by ID from the NIST NVD | Yes (via backend) |
| 🕘 **My History** | Saves recent checks on the phone only, with a clear button | No |

**Privacy:** Passwords are never sent in full. The password check sends only the first 5 characters of a SHA-1 hash. The Password Generator and Strength checker never send anything. History is stored only on your phone and is never a password.

---

## 🧱 Tech Stack

- **Mobile app:** React Native CLI, TypeScript, React Navigation (native stack), AsyncStorage, js-sha1
- **Backend:** Node.js, Express, dotenv, cors
- **External APIs:** Google Safe Browsing v4, Groq (OpenAI-compatible chat API), Have I Been Pwned Pwned Passwords, NIST NVD CVE API 2.0

---

## 📁 Project Structure

```
CyberSecurityAssistant/
├── App.tsx                  # Navigation and splash screen
├── src/
│   ├── api.ts               # Calls to the backend and password API
│   ├── config.ts            # Backend URL
│   ├── history.ts           # Save and read history on the phone
│   ├── theme.ts             # Colors, radius and spacing
│   ├── components/
│   │   └── AppLogo.tsx
│   └── screens/             # One file per feature
├── backend/
│   ├── server.js            # API routes (keys are read from .env)
│   ├── package.json
│   └── .env                 # SECRET, never committed
└── android/                 # Android native project
```

---

## ⚙️ Setup (Windows, Android)

### Requirements
- Node.js 18 or newer
- Java JDK 17
- Android Studio (with an emulator or a USB-connected phone)
- VS Code and Git

### 1. Install the app dependencies
```bash
npm install
```

### 2. Add the backend keys
Create `backend/.env`:
The password check and the offline features need no keys.

### 3. Start the backend
```bash
cd backend
npm install
node server.js
```

### 4. Start Metro and run the app
In a second terminal:
```bash
npx react-native start
```
In a third terminal:
```bash
npx react-native run-android
```

### 5. Connect a real phone
```bash
adb reverse tcp:3000 tcp:3000
```
Set `BACKEND_URL` in `src/config.ts` to `http://localhost:3000` for this setup.

---

## 🔐 Security Design

- API keys live only on the backend, never in the app.
- The app uses HTTPS for external services. The backend URL is the only plain-HTTP address, and it is for local development.
- Input is validated on the backend (URL format, message length, CVE format).
- Passwords are hashed on the phone, and only a 5-character prefix is sent.
- The backend returns clear errors instead of treating a failed check as "safe".

---

## ⚠️ Limitations

- AI answers can be wrong. Always verify important advice.
- Google Safe Browsing and other checks do not catch everything. A "no known threats" result is not a guarantee.
- The free Groq and NVD tiers have rate limits.
- The app currently works on Android. iOS needs a Mac for the build.
- History is local only and is not synced between phones.

---

## 🗺️ Roadmap

- Deploy the backend to a cloud host (Koyeb or Render) so the app works without a laptop
- Add a proper app icon for the home screen
- Add secure storage for any future login
- Add more scam and phishing examples
- Release on Google Play

---

## 📄 License

This project is for learning purposes.

---

## 👩‍💻 Team Members

**Sawaira Waheed**
**Tehreem Fatima**
**Zakia Hameed**