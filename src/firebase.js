
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAg9C33_jUxLDmtrXn_uknVFUUBUsxHj_Y",
  authDomain: "studio-lashes-janeth-gestion.firebaseapp.com",
  projectId: "studio-lashes-janeth-gestion",
  storageBucket: "studio-lashes-janeth-gestion.firebasestorage.app",
  messagingSenderId: "57152055933",
  appId: "1:57152055933:web:be4a774f8b342f56085f14",
  measurementId: "G-7D3NL1DXLK"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
