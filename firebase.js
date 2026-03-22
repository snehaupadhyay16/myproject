// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDUn-Kvbsd0HF5NhYUQ-tuWv5xnQ4sbxew",
  authDomain: "car-dealers-ef1ed.firebaseapp.com",
  projectId: "car-dealers-ef1ed",
  storageBucket: "car-dealers-ef1ed.firebasestorage.app",
  messagingSenderId: "749270957938",
  appId: "1:749270957938:web:a2b435f4a681b1f88927eb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);