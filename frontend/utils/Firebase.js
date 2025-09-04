 import {getAuth, GoogleAuthProvider} from "firebase/auth"
 import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "goodleloginquickshop.firebaseapp.com",
  projectId: "goodleloginquickshop",
  storageBucket: "goodleloginquickshop.firebasestorage.app",
  messagingSenderId: "801781732122",
  appId: "1:801781732122:web:a460b751c967ed9b6812a3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth,provider}