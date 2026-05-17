const App = {

  get(key){
    return JSON.parse(localStorage.getItem(key)) || null;
  },

  set(key, value){
    localStorage.setItem(key, JSON.stringify(value));
  },

  init(){

    if(!this.get("water")){
      this.set("water", {
        count:0,
        logs:[]
      });
    }

    if(!this.get("meds")){
      this.set("meds", []);
    }

    if(!this.get("mood")){
      this.set("mood", {
        value:"🙂",
        history:[]
      });
    }

  }

};

App.init();