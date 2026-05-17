const API = "http://127.0.0.1:5000"; // 👈 ثبتناها

const Storage = {
  get(){ return JSON.parse(localStorage.getItem("chats")) || []; },
  save(entry){
    const d = this.get();
    d.push(entry);
    localStorage.setItem("chats", JSON.stringify(d));
  }
};

function addMsg(type, html){
  const div = document.createElement("div");
  div.className = "msg " + type;
  div.innerHTML = html;

  const box = document.getElementById("chatBox");
  box.appendChild(div);

  // 👇 يخلي الشات ينزل تحت
  box.scrollTop = box.scrollHeight;
}

function goToMap(level, doctor){
  if(level !== "high") return;

  localStorage.setItem("doctorType", doctor);

  setTimeout(()=>{
    window.location.href="map.html";
  },1500);
}

async function send(){
  const input = document.getElementById("msg");
  const msg = input.value.trim();
  if(!msg) return;

  addMsg("user","🧑 "+msg);

  try{
    const res = await fetch(API+"/chat",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({message: msg})
    });

    if(!res.ok) throw new Error("server error");

    const data = await res.json();

    addMsg("bot","🤖 "+data.reply);

    Storage.save({
      user: msg,
      bot: data.reply,
      doctor: data.doctor
    });

    goToMap(data.level, data.doctor);

  }catch(e){
    addMsg("bot","❌ السيرفر مش شغال أو فيه مشكلة");
  }

  input.value="";
}

// 🎤 صوت (آمن)
function startVoice(){
  if(!('webkitSpeechRecognition' in window)){
    alert("المتصفح لا يدعم الصوت");
    return;
  }

  const rec = new webkitSpeechRecognition();
  rec.lang="ar-EG";

  rec.onresult = e=>{
    document.getElementById("msg").value = e.results[0][0].transcript;
    send();
  };

  rec.start();
}

// تحميل الشات القديم
window.onload=()=>{
  Storage.get().forEach(c=>{
    addMsg("user","🧑 "+c.user);
    addMsg("bot","🤖 "+c.bot);
  });
};