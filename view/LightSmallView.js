export default class LightSmallView{
    #szulo = "";
    #gomb = "";
    #index = 0;
    #allapot = "";

    constructor(szulo, index, allapot){
        this.#index = index;
        this.#szulo = szulo;
        this.#allapot = allapot;

        this.megjelenit();

        
        this.#gomb = document.querySelector(".lampa:last-child");

        this.esemenykezelo();


    }

    megjelenit(){
        let html = ""
        if (this.#allapot == 1) {
            html = `<div class="lampa zold">
                    </div>`;
                        
        }else{
             html = `<div class="lampa sarga">
                    </div>`;
        }
        this.#szulo.insertAdjacentHTML("beforeend",html);
    }

    esemenykezelo(){
        this.elem = document.querySelector(".lampa:last-child");
        this.elem.addEventListener("click",(event)=>{
            console.log(this.#index)

            const e = new CustomEvent("kattint", {detail:this.#index})
            window.dispatchEvent(e);
        })
    }

}