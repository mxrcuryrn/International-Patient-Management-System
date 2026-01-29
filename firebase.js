// firebase.js - COMPLETE CONFIGURATION
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  onSnapshot, 
  deleteDoc, 
  doc, 
  updateDoc,
  getDoc,
  query,
  where,
  getDocs,
  orderBy
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCgAU_bg9jfmCNSZBNVA7OP4D39-DSY9O4",
  authDomain: "patient-info-finder.firebaseapp.com",
  projectId: "patient-info-finder",
  storageBucket: "patient-info-finder.firebasestorage.app",
  messagingSenderId: "421421719964",
  appId: "1:421421719964:web:b76279607f7e8fcacea859",
  measurementId: "G-44V47FYTPQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Export everything
export { 
  app,
  auth,
  db,
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  collection, 
  addDoc, 
  onSnapshot, 
  deleteDoc, 
  doc, 
  updateDoc,
  getDoc,
  query,
  where,
  getDocs,
  orderBy
};