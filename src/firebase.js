import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDOagKp4A7Nb8G7tdRa294y7n0Mpi7lNfo",
  authDomain: "infite-dfcb8.firebaseapp.com",
  projectId: "infite-dfcb8",
  storageBucket: "infite-dfcb8.firebasestorage.app",
  messagingSenderId: "636151406155",
  appId: "1:636151406155:web:915ff7c7437abde97977ce",
  measurementId: "G-G9JMPVK129",
};

const app = initializeApp(firebaseConfig);

// Guard analytics for non-browser/test environments
try {
  if (typeof window !== "undefined" && firebaseConfig.measurementId) {
    getAnalytics(app);
  }
} catch {
  // ignore analytics errors
}

const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };