
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDawsMXg79bOaG9j5zmtj1OxImkbrpan8I",
  authDomain: "studio-lashes-janeth.firebaseapp.com",
  projectId: "studio-lashes-janeth",
  storageBucket: "studio-lashes-janeth.firebasestorage.app",
  messagingSenderId: "65743484439",
  appId: "1:65743484439:web:7a75055943d4c968994e52"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
