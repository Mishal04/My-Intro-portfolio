import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
const firebaseConfig = {
  apiKey: "AIzaSyChstGxIBqJ6yarsEoasjvLgqx-bnhsSzo",
  authDomain: "portfolio-867ce.firebaseapp.com",
  projectId: "portfolio-867ce",
  storageBucket: "portfolio-867ce.firebasestorage.app",
  messagingSenderId: "91714185039",
  appId: "1:91714185039:web:5900a00205f2457ee3c73a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);