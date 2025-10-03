export default class LightModell{
    #lista = [0,0,0,0,0,0,0,0,0];
    #nyertes = 0;


    getLista(){
        return [...this.#lista];
    }

    getNyertes(){
        return this.#nyertes;
    }

    elemValt(elemIndex){
        if(this.#lista[elemIndex] == 0){
            this.#lista[elemIndex] = 1
        }else{
            this.#lista[elemIndex] = 0
        }
    }

    ujra(){
        this.list = [0,0,0,0,0,0,0,0,0];
    }

    visszaall()
    {
       
        for (let index = 0; index < this.#lista.length; index++) 
        {
           this.#lista[index] = Math.random() < 0.5;
           console.log(index)
        }
    }

    nyertesCheck(){
        if(this.#lista.every(n => n === this.#lista[0])){
            this.#nyertes = 1;
        }else{
            this.#nyertes = 0;
        }
    }


}