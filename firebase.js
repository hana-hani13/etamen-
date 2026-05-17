// firebase.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDtH8Ucyr4gcYSVGHoY6THIP6PRppC9MZg",
  authDomain: "etman1111-c75f3.firebaseapp.com",
  projectId: "etman1111-c75f3",
  storageBucket: "etman1111-c75f3.appspot.com",
  messagingSenderId: "953334382784",
  appId: "1:953334382784:web:5ca21a8bdae33ccf1f6d25"
};

const app = initializeApp(firebaseConfig);

// 🔥 ده المهم
export const db = getFirestore(app);