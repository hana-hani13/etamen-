import { loadWaterData, saveWaterData } from './water-data.js';

let waterData = loadWaterData();

export function getGoalML(){
    const user = JSON.parse(localStorage.getItem("user"));

    if(user?.weight){
        return user.weight * 35;
    }

    return 2500;
}

export function adjustForWeather(goal){
    const hour = new Date().getHours();
    return (hour >= 12 && hour <= 17) ? goal + 500 : goal;
}

export function addWater(){

    const cupSize = parseInt(document.getElementById("cupSize").value);

    if(!cupSize || cupSize <= 0){
        alert("ادخل حجم كوب صحيح");
        return;
    }

    let goal = adjustForWeather(getGoalML());

    if(waterData.ml >= goal){
        alert("وصلت للهدف 🎉");
        return;
    }

    waterData.ml += cupSize;

    const time = new Date().toLocaleTimeString([], {
        hour:'2-digit',
        minute:'2-digit'
    });

    waterData.logs.unshift({time, amount: cupSize});

    saveWaterData(waterData);

    return waterData;
}

export function undoWater(){
    if(waterData.logs.length === 0) return;

    const last = waterData.logs.shift();
    waterData.ml -= last.amount;

    saveWaterData(waterData);

    return waterData;
}

export function getWaterData(){
    return waterData;
}