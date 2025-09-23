// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
   apiKey: "AIzaSyCyXrI7ziLNB-JAD7CHkfAcQD51oZRHXUA",
  authDomain: "maktab-bog-cha.firebaseapp.com",
  projectId: "maktab-bog-cha",
  storageBucket: "maktab-bog-cha.firebasestorage.app",
  messagingSenderId: "516800515222",
  appId: "1:516800515222:web:b8794f436385e5e67486b7",
  measurementId: "G-XNG408S58S"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const messaging = getMessaging(app);

// Foydalanuvchi tokenini olish
export const requestPermission = async () => {
  try {
    const token = await getToken(messaging, { vapidKey: "AIzaSyCkRSwRNewCa7cM2Jsy7BS2_H1vsGn9LrA" });
    console.log("Foydalanuvchi FCM tokeni:", token);
    return token;
  } catch (err) {
    console.error("Token olishda xatolik:", err);
  }
};
