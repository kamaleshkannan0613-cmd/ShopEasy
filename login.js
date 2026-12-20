import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAhkS4xwpLMXwhO9P1-bwU3vvnoRmvy8IE",
  authDomain: "shopeasy-b8c5c.firebaseapp.com",
  databaseURL: "https://shopeasy-b8c5c-default-rtdb.firebaseio.com",
  projectId: "shopeasy-b8c5c",
  storageBucket: "shopeasy-b8c5c.firebasestorage.app",
  messagingSenderId: "648805422683",
  appId: "1:648805422683:web:602ada30ac82363d7a117e",
  measurementId: "G-4G0NDKESP8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            alert("Login Successful!");
            window.location.href = "index.html";
        })
        .catch((error) => {
            alert(error.message);
        });
});