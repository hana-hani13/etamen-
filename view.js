import { db } from "./firebase.js";
import {
  doc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const id = new URLSearchParams(window.location.search).get("id");

const el = document.getElementById("statusText");

// عنصر جديد للموقع
const locEl = document.createElement("p");
document.body.appendChild(locEl);

if(!id){
    el.innerText = "❌ رابط غير صالح";
} else {

    onSnapshot(doc(db, "links", id), (snap) => {

        if(!snap.exists()){
            el.innerText = "❌ غير موجود";
            return;
        }

        const data = snap.data();

        // الحالة
        el.innerText = data.status === "safe"
        ? "✅ الشخص بخير"
        : "⏳ في انتظار التأكيد";

        // 📍 عرض الموقع
        if(data.location){
            const { lat, lng } = data.location;

            locEl.innerHTML = `
            📍 الموقع:
            <br>
            <a href="https://www.google.com/maps?q=${lat},${lng}" target="_blank">
            افتح في الخريطة
            </a>
            `;
        } else {
            locEl.innerText = "📍 لا يوجد موقع حتى الآن";
        }

    });

}