import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getDatabase } from 'firebase/database';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyCqwpMEsqrWCfozIyB4LCkVDP1XErX2I2o",
  authDomain: "exam-2672b.firebaseapp.com",
  databaseURL: "https://exam-2672b-default-rtdb.firebaseio.com/",
  projectId: "exam-2672b",
  storageBucket: "exam-2672b.firebasestorage.app",
  messagingSenderId: "907021467885",
  appId: "1:907021467885:web:6011c1b4b8cf02935bcce4",
  measurementId: "G-VY3R00ENL1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Realtime Database and get a reference to the service
export const database = getDatabase(app);

// Initialize Analytics (optional)
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { analytics };
export default app;
