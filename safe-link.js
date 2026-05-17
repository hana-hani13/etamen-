import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 🔴 حط بياناتك من EmailJS
emailjs.init("YOUR_PUBLIC_KEY");

document.getElementById("createBtn").addEventListener("click", createLink);

async function createLink(){

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if(!name || !email){
        alert("اكتب البيانات");
        return;
    }

    try {

        const docRef = await addDoc(collection(db, "links"), {
            name,
            email,
            status: "waiting",
            createdAt: serverTimestamp()
        });

        // ✅ التصليح هنا
        const controlLink = `${location.origin}/control.html?id=${docRef.id}`;
        const viewLink = `${location.origin}/safe.html?id=${docRef.id}`;

        // ⚠️ مؤقتًا شيل الإيميل لو مش مفعّل
        /*
        await emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
            to_email: email,
            name: name,
            control_link: controlLink,
            view_link: viewLink
        });
        */

        document.getElementById("generatedLink").innerHTML = `
        👨‍👩‍👧‍👦 رابط القريب:<br>${controlLink}<br><br>
        👁️ رابط المتابعة:<br>${viewLink}
        `;

        alert("تم إنشاء الرابط ✅");

    } catch (err) {
        console.error(err);
        alert("في مشكلة حصلت ❌");
    }
}