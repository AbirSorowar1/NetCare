# 🌐 NetCare Finder — AI-Powered Network Service Marketplace

A next-generation, futuristic SaaS web application for finding certified network technicians near you. Built with React, Tailwind CSS, Framer Motion, and Firebase.

---

## ✨ Features

- 🧠 **AI Smart Recommendation** — Best technician matching by location, rating & availability
- 🗺️ **Interactive Map** — Visual technician locations with distance tracking
- ⚡ **Instant Booking** — Multi-step booking flow with real-time confirmation
- 💬 **Real-Time Chat** — In-app messaging with technicians
- 🔔 **Smart Notifications** — Toast alerts, bell notifications, arrival alerts
- ⭐ **Advanced Ratings** — Star + emoji reactions, review filtering
- 📊 **User Dashboard** — Booking history, analytics, charts
- 🧑‍💼 **Admin Panel** — Real-time analytics, performance tracking
- 🔐 **Secure Auth** — Email/Password + Google OAuth via Firebase
- 🌙 **Theme Switcher** — Dark / Neon / Light themes
- 📱 **Fully Responsive** — Mobile-first design
- 📅 **Firebase Booking System** — Store bookings in Realtime Database, view in profile, auto-cleanup past bookings

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI Framework |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Animations & transitions |
| **Firebase** | Auth + Firestore + Realtime DB |
| **Recharts** | Analytics charts |
| **Leaflet** | Interactive maps |
| **React Hot Toast** | Notifications |
| **React Router v6** | Navigation |

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

Edit `src/firebase/config.js` with your Firebase credentials:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

**Firebase Setup:**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project named `netcare-finder`
3. Enable Authentication (Email/Password + Google)
4. Create a Firestore database
5. Create a Realtime Database
6. Copy config values to `src/firebase/config.js`
7. **Important:** Set Realtime Database rules to allow authenticated users to read/write their own bookings:

```json
{
  "rules": {
    "bookings": {
      "$bookingId": {
        ".read": "auth != null && data.child('userId').val() == auth.uid",
        ".write": "auth != null && (!data.exists() || data.child('userId').val() == auth.uid)"
      }
    }
  }
}
```

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### 4. Build for Production

```bash
npm run build
```

---

## 📂 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── AppLayout.jsx      # Main layout wrapper
│   │   ├── Sidebar.jsx        # Collapsible sidebar nav
│   │   └── TopBar.jsx         # Top navigation bar
│   └── ui/
│       ├── TechnicianCard.jsx # Technician card component
│       ├── StarRating.jsx     # Rating with emoji
│       └── ParticleBackground.jsx # Canvas particles
├── pages/
│   ├── Home.jsx               # Landing page with hero
│   ├── FindTechnician.jsx     # Search + map + filters
│   ├── TechnicianProfile.jsx  # Full profile view
│   ├── BookingFlow.jsx        # Multi-step booking
│   ├── Dashboard.jsx          # User analytics
│   ├── AdminPanel.jsx         # Admin control center
│   ├── LoginRegister.jsx      # Auth page
│   ├── About.jsx              # About page
│   └── Contact.jsx            # Contact form
├── hooks/
│   ├── useAuth.jsx            # Auth context & hooks
│   └── useTheme.jsx           # Theme management
├── firebase/
│   ├── config.js              # Firebase initialization
│   └── auth.js                # Auth service functions
├── utils/
│   └── mockData.js            # Demo data for development
├── App.jsx                    # Routes & providers
├── main.jsx                   # Entry point
└── index.css                  # Global styles & design system
```

---

## 🎨 Design System

- **Colors**: Deep Navy → Neon Blue → Purple → Cyan
- **Typography**: Syne (display) + DM Sans (body) + JetBrains Mono (code)
- **Effects**: Glassmorphism, neon glows, particle backgrounds, floating animations
- **Themes**: Dark (default), Neon (green accent), Light

---

## 🔐 Demo Credentials

| Role | Email | Password |
|---|---|---|
| User | any email | any password |
| Admin | admin@netcare.app | any password |

---

## 📄 License

MIT © 2024 NetCare Finder
