import LightModell from "../modell/LightModell.js";
import LightView from "../view/LightView.js";

export default class LightController{
    #lista = [];
    #lightmodel;
    #lightview;
    #szuloelem;


    constructor(){
        this.#lightmodel = new LightModell;

        this.#lista = this.#lightmodel.getLista();

        this.#szuloelem = document.querySelector(".lampak");

        this.#szuloelem.innerHTML = "";

        this.#lightview = new LightView(this.#lista, this.#szuloelem);

        this.esemenykezelo();

    }

    esemenykezelo(){
        window.addEventListener("kattint", (event)=>{
            this.#szuloelem.innerHTML = "";

            this.#lightmodel.elemValt(event.detail);

            

            this.#lightview = new LightView(this.#lightmodel.getLista(), this.#szuloelem);

            console.log(this.#lightmodel.getLista());

            this.checkNyertes();
        })
    }

        checkNyertes(){
            if(this.#lightmodel.getNyertes == 1){
                this.#szuloelem.innerHTML = "";
                
                            setTimeout(() => {
                                alert("Big win");
                            }, 500);
            }
        }
    }


