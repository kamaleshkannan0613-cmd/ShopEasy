import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-database.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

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
const database = getDatabase(app);

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if(password !== confirmPassword){
            alert("Passwords do not match!");
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential)=>{

            const user = userCredential.user;

            set(ref(database,'users/' + user.uid),{
                name:name,
                email:email,
                phone:phone
            });

            alert("Registration Successful!");

            window.location.href="login.html";

        })
        .catch((error)=>{
            alert(error.message);
        });

    });
}