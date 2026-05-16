import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBK7Y45eOTL6EC9QwDvR29BvR6MqW7zSGw",
  authDomain: "studysync-ai-c56fd.firebaseapp.com",
  projectId: "studysync-ai-c56fd",
  storageBucket: "studysync-ai-c56fd.firebasestorage.app",
  messagingSenderId: "496304495837",
  appId: "1:496304495837:web:ea59131854f49381d30f34"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);