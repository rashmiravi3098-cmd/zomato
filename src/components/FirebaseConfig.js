// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth,GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDqE8fDJwCxnS83IuX0-ORPvAN3uM-joQ0",
  authDomain: "rasproj-f8f80.firebaseapp.com",
  projectId: "rasproj-f8f80",
  storageBucket: "rasproj-f8f80.firebasestorage.app",
  messagingSenderId: "255690754782",
  appId: "1:255690754782:web:00e5265cda3c17a2e3104f",
  measurementId: "G-XPSNMLMG90"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth()
const provider = new GoogleAuthProvider()

export {auth,provider}