import { getWaterData, getGoalML, adjustForWeather } from './water.js';

export function renderWater(){

    const data = getWaterData() || { ml: 0, logs: [] };

    let goal = adjustForWeather(getGoalML() || 2000);

    // 🎯 حماية من القسمة على صفر
    if(goal <= 0) goal = 2000;

    const percent = Math.min(100, Math.round((data.ml / goal) * 100));

    const cupSizeInput = document.getElementById("cupSize");
    const cupSize = parseInt(cupSizeInput?.value) || 250;

    const cups = Math.floor(data.ml / cupSize);
    const goalCups = Math.ceil(goal / cupSize);

    // 📊 تحديث UI
    document.getElementById("waterPercent").innerText = percent + "%";
    document.getElementById("waterCount").innerText = `${cups} / ${goalCups}`;

    const fill = document.getElementById("waterFill");
    if(fill) fill.style.height = percent + "%";

    // 📝 عرض السجل (أسرع)
    const logsContainer = document.getElementById("waterLogs");
    if(!logsContainer) return;

    logsContainer.innerHTML = "";

    if(data.logs.length === 0){
        logsContainer.innerHTML = "<p>مفيش تسجيلات لسه</p>";
        return;
    }

    const fragment = document.createDocumentFragment();

    data.logs.slice().reverse().forEach(log => {

        const div = document.createElement("div");
        div.className = "water-log";

        div.innerHTML = `
            <span>💧 ${log.amount} مل</span>
            <small>${log.time}</small>
        `;

        fragment.appendChild(div);
    });

    logsContainer.appendChild(fragment);
}