
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "prepforge-71715.firebaseapp.com",
  projectId: "prepforge-71715",
  storageBucket: "prepforge-71715.firebasestorage.app",
  messagingSenderId: "884094811519",
  appId: "1:884094811519:web:56e090d3055983e1a3ae4a"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth,provider}