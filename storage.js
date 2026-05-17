const Storage = {

    getMoods(){
        return JSON.parse(localStorage.getItem("moods")) || [];
    },

    saveMood(entry){
        const moods = this.getMoods();
        moods.unshift(entry);
        localStorage.setItem("moods", JSON.stringify(moods));
    }

};