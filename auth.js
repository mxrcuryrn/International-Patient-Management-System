// auth.js - SIMPLIFIED VERSION
import {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "./firebase.js";

// Make functions available globally
window.registerUser = async function() {
  console.log("Register function called");
  
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  
  console.log("Email:", email, "Password:", password);
  
  if (!email || !password) {
    alert("Please fill in all fields");
    return;
  }

  try {
    console.log("Attempting to create user...");
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log("User created:", userCredential.user);
    alert("Account created successfully!");
    window.location.href = "login.html";
  } catch (error) {
    console.error("Registration error:", error.code, error.message);
    alert("Error: " + error.message);
  }
};

window.loginUser = async function() {
  console.log("Login function called");
  
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  
  console.log("Email:", email, "Password:", password);

  if (!email || !password) {
    alert("Please enter email and password");
    return;
  }

  try {
    console.log("Attempting to login...");
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log("Login successful:", userCredential.user);
    alert("Login successful!");
    window.location.href = "dashboard.html";
  } catch (error) {
    console.error("Login error:", error.code, error.message);
    alert("Login failed: " + error.message);
  }
};

// Check if user is logged in
import { onAuthStateChanged } from "./firebase.js";
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("User is signed in:", user.email);
  } else {
    console.log("No user signed in");
  }
});