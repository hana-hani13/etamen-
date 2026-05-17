let currentLang = localStorage.getItem("lang") || "ar";

function applyLang(){

/* لغة واتجاه الصفحة */
document.documentElement.lang = currentLang;
document.body.style.direction = currentLang === "ar" ? "rtl" : "ltr";

/* زر اللغة */
let btn = document.querySelector(".lang-btn");
if(btn){
btn.innerText = currentLang === "ar" ? "EN" : "AR";
}

/* الإسعاف */
let em = document.querySelector(".floating-emergency");
if(em){
if(currentLang === "en"){
em.innerHTML = '911 <span>Call Ambulance</span>';
em.href = "tel:911";
}else{
em.innerHTML = '123 <span>اتصل بالإسعاف</span>';
em.href = "tel:123";
}
}

/* ترجمة النصوص */
document.querySelectorAll("[data-ar]").forEach(el=>{

if(currentLang === "ar"){
el.innerHTML = el.getAttribute("data-ar");
}else{
el.innerHTML = el.getAttribute("data-en");
}

});

/* ترجمة placeholders */
document.querySelectorAll("[data-ar]").forEach(el=>{

if(el.placeholder !== undefined){

if(currentLang === "ar"){
el.placeholder = el.getAttribute("data-ar");
}else{
el.placeholder = el.getAttribute("data-en");
}

}

});

/* تعديل title */
let title = document.querySelector("title");

if(title && title.getAttribute("data-ar")){

if(currentLang === "ar"){
title.innerText = title.getAttribute("data-ar");
}else{
title.innerText = title.getAttribute("data-en");
}

}

}

/* تغيير اللغة */
function toggleLang(){
currentLang = currentLang === "ar" ? "en" : "ar";
localStorage.setItem("lang", currentLang);
applyLang();
}

applyLang();