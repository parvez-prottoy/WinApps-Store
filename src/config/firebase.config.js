import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBz9MtD8yLqhruNXUtjeZgVKQGib9Jf074",
  authDomain: "winapps-store.firebaseapp.com",
  projectId: "winapps-store",
  storageBucket: "winapps-store.firebasestorage.app",
  messagingSenderId: "322563185635",
  appId: "1:322563185635:web:7f3d7587ef1cef0d09ded6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;
