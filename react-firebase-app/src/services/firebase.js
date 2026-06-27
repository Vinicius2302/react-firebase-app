import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey:            "AIzaSyDxJCnTebyQkUIMt5u_Zjg_vVzkdnKYb7Y",
  authDomain:        "app-login-ce787.firebaseapp.com",
  projectId:         "app-login-ce787",
  storageBucket:     "app-login-ce787.firebasestorage.app",
  messagingSenderId: "1077116856062",
  appId:             "1:1077116856062:web:5a9061cbc66f10fc2167af",
  measurementId:     "G-ZD29TT0BHB"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db   = getFirestore(app);