// 🔔 حالة التفعيل
let notificationIntervalsStarted = false;

// 🔔 تهيئة الإشعارات
function initNotifications(){

  const toggle = document.getElementById("notifToggle");
  const enabled = JSON.parse(localStorage.getItem("notifications")) || false;

  // لو فيه زر
  if(toggle){
    toggle.checked = enabled;

    toggle.addEventListener("change", async () => {

      localStorage.setItem("notifications", toggle.checked);

      if(toggle.checked){
        await requestPermission();
        startReminders();
      }
    });
  }

  // لو مفعلة بالفعل
  if(enabled){
    requestPermission();
    startReminders();
  }
}

// 🟢 طلب الإذن
async function requestPermission(){

  if(Notification.permission === "granted") return;

  if(Notification.permission !== "denied"){
    await Notification.requestPermission();
  }
}

// 🔔 إرسال إشعار
function notify(title, body){

  const enabled = JSON.parse(localStorage.getItem("notifications")) || false;

  if(!enabled) return;

  if(Notification.permission === "granted"){
    new Notification(title, { body });
  }
}

// 🚀 تشغيل كل التذكيرات مرة واحدة فقط
function startReminders(){
  if(notificationIntervalsStarted) return;

  notificationIntervalsStarted = true;

  waterReminder();
  medsReminder();
}

// 💧 تذكير الماء (كل ساعة)
function waterReminder(){

  setInterval(()=>{
    notify("💧 تذكير", "اشرب ماء دلوقتي");
  }, 1000 * 60 * 60);
}

// 💊 تذكير الأدوية (بدقة أعلى)
function medsReminder(){

  setInterval(()=>{

    const meds = JSON.parse(localStorage.getItem("meds")) || [];

    const now = new Date();
    const currentTime =
      now.getHours().toString().padStart(2,'0') + ":" +
      now.getMinutes().toString().padStart(2,'0');

    meds.forEach(m => {

      // منع التكرار في نفس الدقيقة
      if(m.time === currentTime && !m._notified){

        notify("💊 دواء", "ميعاد: " + m.name);

        m._notified = true;
      }

      // إعادة التفعيل اليوم التالي
      if(m.time !== currentTime){
        m._notified = false;
      }

    });

    localStorage.setItem("meds", JSON.stringify(meds));

  }, 30000); // كل 30 ثانية
}