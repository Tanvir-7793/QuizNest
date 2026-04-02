import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDPd1qHW7skgxQKXZu0Q9QtkqJ5nNmHmcQ",
    authDomain: "quiznest-532b7.firebaseapp.com",
    projectId: "quiznest-532b7",
    storageBucket: "quiznest-532b7.firebasestorage.app",
    messagingSenderId: "64864720866",
    appId: "1:64864720866:web:db6de233f16947b4e14bbb",
    measurementId: "G-602Y5Z5NL9"
};

// Initialize Firebase securely avoiding server-side hydration errors
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

// Analytics runs safely only in the browser
let analytics = null;
if (typeof window !== "undefined") {
    isSupported().then(supported => {
        if (supported) {
            analytics = getAnalytics(app);
        }
    });
}

export { app, auth, db, analytics };
