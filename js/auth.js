// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

// 🔥 Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyA10Aa9CpSmanpRRtRqxko_0vL2FgutvTM",
  authDomain: "collegeeventfest.firebaseapp.com",
  projectId: "collegeeventfest",
  storageBucket: "collegeeventfest.firebasestorage.app",
  messagingSenderId: "375465935963",
  appId: "1:375465935963:web:229ee6fa92fd9a850dab7e",
  measurementId: "G-1C9T6WLJCP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ✅ REGISTER
window.register = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;

      // 🔐 Save logged-in user email
      localStorage.setItem("userEmail", user.email);

      alert("Registration Successful ✅");
      window.location.href = "products.html"; // go to marketplace
    })
    .catch(error => {
      alert(error.message);
    });
};

// ✅ LOGIN
window.login = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;

      // 🔐 Save logged-in user email
      localStorage.setItem("userEmail", user.email);

      alert("Login Successful ✅");
      window.location.href = "products.html"; // go to marketplace
    })
    .catch(error => {
      alert(error.message);
    });
};

// ✅ LOGOUT (optional but good)
window.logout = function () {
  localStorage.removeItem("userEmail");
  alert("Logged out");
  window.location.href = "login.html";
};
