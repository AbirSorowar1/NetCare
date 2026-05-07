import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDUHSeTdWUwEYtCNg-W6bN82W9Blg_-hRo",
  authDomain: "apexcharts-dea12.firebaseapp.com",
  databaseURL: "https://apexcharts-dea12-default-rtdb.firebaseio.com",
  projectId: "apexcharts-dea12",
  storageBucket: "apexcharts-dea12.firebasestorage.app",
  messagingSenderId: "534970736489",
  appId: "1:534970736489:web:6682b3e0304be483dca7f8",
  measurementId: "G-GMENXZHSKY"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);
export const googleProvider = new GoogleAuthProvider();

export default app;