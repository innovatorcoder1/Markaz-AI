import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBFPLHKG3Ki_SWRR7pqOUkj7pXm0S-urdI",
    authDomain: "avatar-application-43e2d.firebaseapp.com",
    projectId: "avatar-application-43e2d",
    storageBucket: "avatar-application-43e2d.firebasestorage.app",
    messagingSenderId: "576988197670",
    appId: "1:576988197670:web:5b3f26b5bc67316c6d87e7",
    measurementId: "G-QF0QZRWHMV"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { app, analytics, db };
