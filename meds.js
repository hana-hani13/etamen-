// 📦 البيانات
let meds = JSON.parse(localStorage.getItem("meds")) || [];

// طلب إذن الإشعارات
if ("Notification" in window) {
    Notification.requestPermission();
}

// حفظ
function saveMeds() {
    localStorage.setItem("meds", JSON.stringify(meds));
}
meds.sort((a, b) => {
    const t1 = new Date(`1970-01-01T${a.time}`);
    const t2 = new Date(`1970-01-01T${b.time}`);
    return t1 - t2;
});
// إضافة دواء
function addMedicine() {
    const name = document.getElementById("medName").value.trim();
    const dose = document.getElementById("medDose").value.trim();
    const time = document.getElementById("medTime").value;

    if (!name || !dose || !time) {
        alert("⚠️ يرجى ملء جميع الحقول");
        return;
    }

    const newMed = {
        id: Date.now(),
        name,
        dose,
        time,
        taken: false
    };

    meds.push(newMed);
    saveMeds();
    renderMeds();
    clearInputs();
    scheduleNotifications();
}

// تنظيف الحقول
function clearInputs() {
    document.getElementById("medName").value = "";
    document.getElementById("medDose").value = "";
    document.getElementById("medTime").value = "";
}

// تغيير الحالة
function toggleMed(id) {
    meds = meds.map(m => {
        if (m.id === id) m.taken = !m.taken;
        return m;
    });
    saveMeds();
    renderMeds();
}

// حذف دواء
function deleteMed(id) {
    if (confirm("هل أنت متأكد من حذف هذا الدواء؟")) {
        meds = meds.filter(m => m.id !== id);
        saveMeds();
        renderMeds();
    }
}

// إحصائيات
function updateStats() {
    const total = meds.length;
    const taken = meds.filter(m => m.taken).length;
    document.getElementById("stats").innerHTML = 
        `الإجمالي: ${total} | تم أخذه: ${taken}`;
}

// عرض الأدوية
function renderMeds() {
    const container = document.getElementById("medList");
    container.innerHTML = "";

    if (meds.length === 0) {
        container.innerHTML = `<p style="text-align:center; color:#666; padding:30px;">لا توجد أدوية بعد</p>`;
        updateStats();
        return;
    }

    // ترتيب حسب الوقت
    meds.sort((a, b) => a.time.localeCompare(b.time));

    meds.forEach(med => {
        const statusClass = med.taken ? "taken" : "pending";
        const statusText = med.taken ? "✅ تم" : "⏳ قادم";

        const card = `
        <div class="med-card">
            <div class="med-left">
                <h4>${med.name}</h4>
                <p>${med.dose}</p>
            </div>
            <div class="med-right">
                <span>${med.time}</span>
                <div class="${statusClass}" onclick="toggleMed(${med.id})">
                    ${statusText}
                </div>
                <button onclick="deleteMed(${med.id})" 
                        style="background:none; border:none; color:red; font-size:1.2em; cursor:pointer; margin-top:5px;">
                    🗑️
                </button>
            </div>
        </div>`;

        container.innerHTML += card;
    });

    updateStats();
}

// إشعار
function showNotification(title, body) {
    if (Notification.permission === "granted") {
        new Notification(title, { body: body, icon: "💊" });
    }
}

// جدولة الإشعارات
function scheduleNotifications() {
    const now = new Date();

    meds.forEach(med => {
        if (med.taken) return;

        const [hours, minutes] = med.time.split(":").map(Number);
        const medTime = new Date();
        medTime.setHours(hours, minutes, 0, 0);

        let diff = medTime - now;

        // لو الوقت فات اليوم، نضيفه لليوم الجاي
        if (diff < 0) {
            medTime.setDate(medTime.getDate() + 1);
            diff = medTime - now;
        }

        if (diff > 0 && diff < 86400000) { // خلال 24 ساعة
            setTimeout(() => {
                showNotification("💊 ميعاد الدواء", `${med.name} - ${med.dose}`);
            }, diff);
        }
    });
}

// تشغيل البرنامج
window.onload = () => {
    renderMeds();
    scheduleNotifications();
};