import LightSmallView from "./LightSmallView.js";

export default class LightView{
    #lista = [];
    #szulo = "";

    constructor(lista, szulo){
        this.#lista = lista;
        this.#szulo = szulo;

        this.megjelenit();
    }

    megjelenit(){
        this.#szulo.innerHTML = "";
                for (let index = 0; index < this.#lista.length; index++) {
                    new LightSmallView(this.#szulo,index, this.#lista[index])
                    console.log(index)
                    
                }
    }


}