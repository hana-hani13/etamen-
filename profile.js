// 🧠 متغيرات
let user;
let selectedGender = "";

// 📦 عناصر الصفحة
let userName, joinDate, userEmail;
let editName, editAge, editWeight, editHeight, editBlood;
let maleBtn, femaleBtn;


// 🚀 بداية التشغيل
document.addEventListener("DOMContentLoaded", () => {

    userName = document.getElementById("userName");
    joinDate = document.getElementById("joinDate");
    userEmail = document.getElementById("userEmail");

    editName = document.getElementById("editName");
    editAge = document.getElementById("editAge");
    editWeight = document.getElementById("editWeight");
    editHeight = document.getElementById("editHeight");
    editBlood = document.getElementById("editBlood");

    maleBtn = document.getElementById("maleBtn");
    femaleBtn = document.getElementById("femaleBtn");

    // 🔒 حماية (صح)
    if(!sessionStorage.getItem("loggedIn")){
        window.location.replace("index.html");
        return;
    }

    user = JSON.parse(localStorage.getItem("user"));

    if(!user){
        window.location.replace("index.html");
        return;
    }

    renderProfile();
});


// 👤 عرض البيانات
function renderProfile(){

    if(!user) return;

    userName.innerText = user.name || "مستخدم";
    joinDate.innerText = "عضو منذ " + (user.joinDate || "-");

    userEmail.innerText =
        user.gender ? "النوع: " + user.gender : "";

    const items = document.querySelectorAll(".profile-item h3");

    if(items.length >= 4){
        items[0].innerText = user.age || "--";
        items[1].innerText = user.weight ? user.weight + " kg" : "--";
        items[2].innerText = user.height ? user.height + " cm" : "--";
        items[3].innerText = user.blood || "لا أعرف";
    }
}


// ✏️ فتح التعديل
function openEdit(){

    document.getElementById("editBox").style.display = "block";

    editName.value = user.name || "";
    editAge.value = user.age || "";
    editWeight.value = user.weight || "";
    editHeight.value = user.height || "";

    selectedGender = user.gender || "";
    editBlood.value = user.blood || "لا أعرف";

    updateGenderUI();
}


// 🎯 اختيار النوع
function selectGender(g){
    selectedGender = g;
    updateGenderUI();
}


// 🎨 تحديث الأزرار
function updateGenderUI(){

    if(!maleBtn || !femaleBtn) return;

    maleBtn.style.background =
        selectedGender === "ذكر" ? "#0d6efd" : "#ccc";

    femaleBtn.style.background =
        selectedGender === "أنثى" ? "#0d6efd" : "#ccc";
}


// 💾 حفظ التعديلات
function saveProfile(){

    if(!editName.value.trim() || !editAge.value){
        alert("الاسم والعمر مطلوبين");
        return;
    }

    user.name = editName.value.trim();
    user.age = editAge.value;
    user.weight = editWeight.value;
    user.height = editHeight.value;
    user.gender = selectedGender || "";
    user.blood = editBlood.value || "لا أعرف";

    localStorage.setItem("user", JSON.stringify(user));

    alert("تم حفظ التعديلات ✅");

    document.getElementById("editBox").style.display = "none";

    renderProfile();
}


// 🚪 تسجيل خروج (مهم جدًا)
function logout(){
    sessionStorage.removeItem("loggedIn"); // ✅ الصح
    window.location.replace("index.html");
}


// 🧹 مسح البيانات (آمن)
function clearData(){

    if(confirm("هل أنت متأكد من مسح كل البيانات؟")){

        // نمسح بس بيانات التطبيق مش كل حاجة
        localStorage.removeItem("user");
        localStorage.removeItem("water");
        localStorage.removeItem("meds");
        localStorage.removeItem("moods");

        sessionStorage.removeItem("loggedIn");

        alert("تم حذف البيانات");

        window.location.replace("index.html");
    }
}