import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAMWFyHRrX-047PHGfKrraWf2urMAbjAv4",
  authDomain: "proyabogado.firebaseapp.com",
  projectId: "proyabogado",
  storageBucket: "proyabogado.firebasestorage.app",
  messagingSenderId: "869322358693",
  appId: "1:869322358693:web:87a8c877c61b3f8c43724c",
  measurementId: "G-HNVRRX7238"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const db = getFirestore(app);
