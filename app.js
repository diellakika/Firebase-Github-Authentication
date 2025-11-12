
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";


const firebaseConfig = {
  apiKey: "API_KEY_YT",
  authDomain: "projekti1.firebaseapp.com",
  projectId: "projekti1",
  storageBucket: "projekti1.appspot.com",
  messagingSenderId: "NUMRI_YT",
  appId: "APP_ID_YT"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

document.getElementById("googleBtn").addEventListener("click", async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    document.getElementById("out").textContent =
      `I kyçur si: ${result.user.displayName} (${result.user.email})`;
  } catch (error) {
    document.getElementById("out").textContent = `Gabim: ${error.message}`;
  }
});