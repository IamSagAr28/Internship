import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, getFirestore } from 'firebase/firestore';

// Paste your Firebase Config here:
const firebaseConfig = {
  apiKey: "AIzaSyAkt7fw29m_Rk965c0HW5HWP4TthqFfU_U",
  authDomain: "kriish-solar-energy.firebaseapp.com",
  projectId: "kriish-solar-energy",
  storageBucket: "kriish-solar-energy.firebasestorage.app",
  messagingSenderId: "366033289290",
  appId: "1:366033289290:web:be3d46f7c08834b757e6b3",
  measurementId: "G-4M6HCG9SR2"
};

let app;
let db: any = null;
let isFirebaseEnabled = false;

// Check if the user has replaced the placeholder credentials
if (firebaseConfig.apiKey && firebaseConfig.apiKey !== "YOUR_API_KEY") {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    try {
      db = initializeFirestore(app, {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager()
        })
      });
      console.log("Firebase Firestore connected successfully with offline persistence!");
    } catch (initErr) {
      // If already initialized (e.g., during HMR reloads), get the active Firestore instance
      db = getFirestore(app);
      console.log("Connected to existing Firebase Firestore instance.");
    }
    isFirebaseEnabled = true;
  } catch (error) {
    console.error("Firebase initialization failed:", error);
  }
} else {
  console.log("Running in Local Storage mode (Firebase config not yet set).");
}

export { db, isFirebaseEnabled };
