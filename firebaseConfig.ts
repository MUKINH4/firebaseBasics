// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth/web-extension";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB-33Mz9enQoGPIccUx-Ju0C8Zf8td4uJA",
  authDomain: "aprendendo-97074.firebaseapp.com",
  projectId: "aprendendo-97074",
  storageBucket: "aprendendo-97074.firebasestorage.app",
  messagingSenderId: "205706353445",
  appId: "1:205706353445:web:df3863cd2810b89a5a98cc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const firestore = getFirestore(app);

export { auth, firestore };