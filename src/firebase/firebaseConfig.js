// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

const firebaseConfig = {
  apiKey: "AIzaSyCL6W0UYHRRD8E3lviLRHuraEUNG99-n-0",
  authDomain: "ulproject-4b88d.firebaseapp.com",
  projectId: "ulproject-4b88d",
  storageBucket: "ulproject-4b88d.appspot.com",
  messagingSenderId: "366983457641",
  appId: "1:366983457641:web:c0d433ae401a357afe6bf8",
  measurementId: "G-N8BE7YEPB5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
// Only initialize analytics if running in browser (optional)
// import.meta.env.MODE === 'production' && getAnalytics(app);