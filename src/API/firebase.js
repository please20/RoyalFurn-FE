// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD2ysY-XdRa2P0hj3YUkS8AwhBWRvfPi_s",
  authDomain: "royalfurn-a9c5f.firebaseapp.com",
  projectId: "royalfurn-a9c5f",
  storageBucket: "royalfurn-a9c5f.firebasestorage.app",
  messagingSenderId: "111460941823",
  appId: "1:111460941823:web:8e4af91930c41079b3b1ca",
  measurementId: "G-5X5GVFR032"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
