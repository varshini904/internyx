// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBrDIngbNUl9Vx6xQVjV_j06Lakb9NjQVY",
  authDomain: "internyx-c9417.firebaseapp.com",
  projectId: "internyx-c9417",
  storageBucket: "internyx-c9417.firebasestorage.app",
  messagingSenderId: "502277670258",
  appId: "1:502277670258:web:ca6a326cd28983e86049eb",
  measurementId: "G-2V5HFPY1FR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);