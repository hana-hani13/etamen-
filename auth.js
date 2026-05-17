function startApp(){

  const name = document.getElementById("userName").value.trim();
  const age = document.getElementById("userAge").value;

  if(!name || !age){
    alert("اكتب الاسم والعمر");
    return;
  }

  const user = {
    name,
    age,
    joinDate: new Date().toLocaleDateString(),

    weight: "",
    height: "",
    gender: "",
    blood: "لا أعرف"
  };

  localStorage.setItem("user", JSON.stringify(user));

  localStorage.setItem("water", JSON.stringify({count:0}));
  localStorage.setItem("meds", JSON.stringify([]));
  localStorage.setItem("mood", JSON.stringify({value:"🙂"}));

  location.href = "home.html";
}