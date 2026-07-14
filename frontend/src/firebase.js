import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAvxWoZH6M1OR1EeRBIB16H3BJHGaoQAfo",
    authDomain: "smart-water-analytics-a090c.firebaseapp.com",
    projectId: "smart-water-analytics-a090c",
    storageBucket: "smart-water-analytics-a090c.firebasestorage.app",
    messagingSenderId: "98130723021",
    appId: "1:98130723021:web:048acd42b8ad0a5d192984",
    measurementId: "G-JHKVQCZ6WS"
};

// Initialize Firebase for the frontend
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
