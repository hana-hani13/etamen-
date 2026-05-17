import { db } from "./firebase.js";
import {
  doc,
  getDoc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

document.getElementById("confirmBtn").addEventListener("click", confirmSafe);

async function confirmSafe(){

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const key = params.get("key");

    if(!id || !key){
        alert("❌ الرابط غير صالح");
        return;
    }

    try {

        const ref = doc(db, "links", id);
        const snap = await getDoc(ref);

        if(!snap.exists()){
            alert("❌ غير موجود");
            return;
        }

        const data = snap.data();

        if(data.relativeKey !== key){
            alert("⛔ غير مصرح");
            return;
        }

        if(data.status === "safe"){
            alert("تم التأكيد قبل كده ✅");
            return;
        }

        await updateDoc(ref, {
            status: "safe",
            lastUpdate: Date.now()
        });

        alert("تم التأكيد ❤️");

    } catch (err) {
        console.error(err);
        alert("❌ خطأ");
    }
}