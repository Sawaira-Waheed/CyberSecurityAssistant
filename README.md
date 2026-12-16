# 🛡️ Cyber Assistant

A mobile cybersecurity assistant for everyday users, built with **React Native** (Android) and a **Node.js** backend deployed on **Render**. It helps users check links, passwords, suspicious messages and Wi-Fi networks, look up vulnerabilities, get step-by-step help after a security incident, and learn basic safety through a quiz.

**Backend:** https://cybersecurityassistant.onrender.com

---

## ✨ Features

| Feature | What it does | Needs internet? |
|---|---|---|
| 💬 **Security Assistant** | AI chat for cybersecurity questions, with memory of the recent conversation | Yes (via backend) |
| 🔗 **Link Checker** | Checks a URL against Google Safe Browsing for known malware and phishing | Yes (via backend) |
| 🔑 **Password Check** | Checks if a password appeared in known data breaches (k-anonymity) | Yes |
| 📩 **Scam Message Analyzer** | AI review of an SMS, email or WhatsApp message for scam signs | Yes (via backend) |
| 🎲 **Password Generator** | Creates strong random passwords on the phone, with a save guide | No |
| 📊 **Password Strength** | Rates a password as Weak, Medium or Strong on the phone | No |
| 🚨 **Incident Response** | Step-by-step guides for hacked accounts, infected phones, scams and data leaks | No |
| 🧠 **Tips & Quiz** | Safety tips and a 3-question quiz with scoring | No |
| 📶 **Wi-Fi Safety** | Questions that rate a Wi-Fi network as Low, Medium or High risk, with tips | No |
| 🐞 **CVE Lookup** | Looks up a vulnerability by ID from the NIST National Vulnerability Database | Yes (via backend) |
| 🕘 **My History** | Saves recent checks on the phone only, with a confirmed clear option | No |

**Privacy:**
- Passwords are never sent in full. The password check sends only the first 5 characters of a SHA-1 hash.
- The Password Generator and Password Strength features never send anything.
- History is stored only on the phone. A password is never saved in history, only "Password checked (not saved)".

---

## 🧱 Tech Stack

- **Mobile app:** React Native CLI, TypeScript, React Navigation (native stack), AsyncStorage, js-sha1
- **Backend:** Node.js, Express, dotenv, cors, hosted on Render (free plan)
- **External services:** Google Safe Browsing v4, Groq API (model `openai/gpt-oss-20b`), Have I Been Pwned Pwned Passwords, NIST NVD CVE API 2.0

---

## 📁 Project Structure

```
CyberSecurityAssistant/
├── App.tsx                    # Splash screen and navigation
├── src/
│   ├── api.ts                 # Calls to the backend and the password API
│   ├── config.ts              # Backend URL
│   ├── history.ts             # Save, read and clear history on the phone
│   ├── theme.ts               # Colors, radius and spacing
│   ├── components/
│   │   └── AppLogo.tsx
│   └── screens/               # One file per feature
├── backend/
│   ├── server.js              # API routes (keys are read from .env)
│   ├── package.json
│   └── .env                   # SECRET, never committed
└── android/                   # Android native project
```

---

## ⚙️ Setup (Windows, Android)

### Requirements
- Node.js 18 or newer
- Java JDK 17
- Android Studio (emulator or a USB-connected phone)
- VS Code and Git

### 1. Install the app dependencies
```bash
npm install
```

### 2. Add the backend keys (local development only)
Create `backend/.env`:
```
GOOGLE_SAFE_BROWSING_KEY=your_google_key
GROQ_API_KEY=your_groq_key
PORT=3000
```
The password check, Password Generator, Password Strength, Incident Response, Tips & Quiz and Wi-Fi Safety need no keys.

### 3. Choose the backend URL
In `src/config.ts`, use the deployed backend:
```typescript
export const BACKEND_URL = 'https://cybersecurityassistant.onrender.com';
```
To test against a local backend instead, use `http://localhost:3000` and run `adb reverse tcp:3000 tcp:3000` for a USB phone, or `http://10.0.2.2:3000` for the Android emulator.

### 4. Run the app
In one terminal, start Metro:
```bash
npx react-native start
```
In another terminal:
```bash
npx react-native run-android
```

### 5. Run the backend locally (optional)
```bash
cd backend
npm install
node server.js
```

---

## 📦 Build a Release APK

```bash
cd android
./gradlew assembleRelease
```

The APK is created at `android/app/build/outputs/apk/release/app-release.apk`. Install it on a phone with:
```bash
adb install -r android/app/build/outputs/apk/release/app-release.apk
```

---

## ☁️ Backend Deployment (Render)

- Service type: **Web Service**, root directory `backend`
- Build command: `npm install`
- Start command: `node server.js`
- Environment variables set in the Render dashboard: `GOOGLE_SAFE_BROWSING_KEY`, `GROQ_API_KEY`, `PORT=3000`
- Render redeploys automatically on every push to `main`.

**Note:** On the free plan the server sleeps after a period without requests. The first request after that can take 30 to 60 seconds.

---

## 🔐 Security Design

- API keys live only on the backend, never in the app or in GitHub.
- All external calls from the app go through HTTPS.
- The backend validates input: URL format, message length and CVE ID format.
- Passwords are hashed on the phone, and only a 5-character hash prefix is sent.
- A failed check returns an error. It is never reported as "safe".
- Chat history sent to the AI is limited to the last 6 messages, with 1500 characters each.

---

## 🧪 Testing

Manual black-box testing was carried out as part of a Software Quality Assurance exercise. Fixes were applied for the issues found in the Cyber Security Assistant tests:

| Area | Status |
|---|---|
| Empty input feedback in Link Checker, Password Check, CVE Lookup and Scam Analyzer | Fixed |
| Raw Markdown symbols in AI answers (headings, bold, bullets) | Fixed. Tables are converted to readable lines, and the AI is asked to avoid tables |
| Follow-up questions such as "explain point 2" | Fixed with conversation context |
| Long answers cut off without notice | Notice shown when the answer is truncated |
| Chat input hidden by the keyboard | Manifest set to `adjustResize` and keyboard handling updated. Testing on more devices is ongoing |
| Offline error messages and recovery | Passed |
| History save, persistence and clearing | Passed |
| Wi-Fi Safety, Tips & Quiz, Password Generator, CVE Lookup | Passed |

---

## ⚠️ Limitations

- AI answers can be wrong. Always verify important advice.
- Google Safe Browsing and other checks do not catch everything. "No known threats found" is not a guarantee.
- AI responses may still include formatting the app does not render fully.
- Free Groq, Render and NVD tiers have rate limits and cold starts.
- The app is currently built for Android only. iOS needs a Mac to build.
- History is local to each phone and is not synced.

---

## 🗺️ Roadmap

- Publish the app on Google Play (developer account, privacy policy, store listing)
- Add a proper launcher icon for the home screen
- Improve chat keyboard handling on more Android devices
- Add a Retry button for failed network requests
- Add conversation management (save, review and start new chats)
- Add secure storage if user login is added later

---

## 📄 License

This project is for learning purposes.

---

## 👩‍💻 Author

- Sawaira Waheed
- Tehreem Fatima
- Zakia Hameed