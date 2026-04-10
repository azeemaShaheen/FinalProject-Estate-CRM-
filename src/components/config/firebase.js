import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCpy5luj6ozt_RYebsXi9dAz7eYT1NeQUY",
  authDomain: "my-capstone-final-project.firebaseapp.com",
  projectId: "my-capstone-final-project",
  storageBucket: "my-capstone-final-project.firebasestorage.app",
  messagingSenderId: "822176012869",
  appId: "1:822176012869:web:788485b83a8c9bae91e12c",
  measurementId: "G-E0CMFWVCRQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);