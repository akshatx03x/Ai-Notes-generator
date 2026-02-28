import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "ainotesgenerator-31b59.firebaseapp.com",
  projectId: "ainotesgenerator-31b59",
  storageBucket: "ainotesgenerator-31b59.firebasestorage.app",
  messagingSenderId: "771554978488",
  appId: "1:771554978488:web:0cafbcd4efcc5b2229624d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
const auth = getAuth(app);

// Google Provider
const provider = new GoogleAuthProvider();

// Export
export { auth, provider };