import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBNaD7lXzF-7PMHD4ffMNPpY9HGIvs9KIc",
  authDomain: "myauth-df517.firebaseapp.com",
  projectId: "myauth-df517",
  storageBucket: "myauth-df517.firebasestorage.app",
  messagingSenderId: "956570594284",
  appId: "1:956570594284:web:bda8b3a63ec0b245b72ec9",
  measurementId: "G-3T42YKJXJG"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);