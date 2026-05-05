import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBSKTGsnScAhgMuh25gTte3uw7HjgERNhM",
  authDomain: "intelliride-fdc6b.firebaseapp.com",
  projectId: "intelliride-fdc6b",
  storageBucket: "intelliride-fdc6b.firebasestorage.app",
  messagingSenderId: "947025873353",
  appId: "1:947025873353:web:bf51ebeed5c7d6670e8018",
};

const app = initializeApp(firebaseConfig);

// ✅ Auth
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();