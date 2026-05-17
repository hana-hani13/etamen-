export function loadWaterData(){
    let data = JSON.parse(localStorage.getItem("waterData"));

    if(!data || data.date !== new Date().toDateString()){
        data = {
            ml: 0,
            logs: [],
            date: new Date().toDateString()
        };
    }

    return data;
}

export function saveWaterData(data){
    localStorage.setItem("waterData", JSON.stringify(data));
}