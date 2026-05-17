import { addWater, undoWater } from './water.js';
import { renderWater } from './render-water.js';

document.getElementById("addWaterBtn").onclick = () => {
    addWater();
    renderWater();
};

document.getElementById("undoWaterBtn").onclick = () => {
    undoWater();
    renderWater();
};

window.onload = () => {
    renderWater();
};