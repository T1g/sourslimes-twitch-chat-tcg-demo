import { BoosterPack } from './BoosterPack'

export class T1ggles extends BoosterPack{
    
    static cards = new Map([
        [0,  "https://i.imgur.com/MzHtn0I.png"],
        [1,  "https://i.imgur.com/XodAN5b.png"],
        [2,  "https://i.imgur.com/r6FoRTO.png"],
        [3,  "https://i.imgur.com/P10amsy.png"],
        [4,  "https://i.imgur.com/Vuzbpf8.png"],
        [5,  "https://i.imgur.com/758vn4e.png"],
        [6,  "https://i.imgur.com/4u2Su8D.png"],
        [7,  "https://i.imgur.com/ZW3x0fO.png"],
        [8,  "https://i.imgur.com/weA1gh2.png"],
        [9,  "https://i.imgur.com/y14UxGd.png"],
        [10, "https://i.imgur.com/P9Q4iEW.png"],
        [11, "https://i.imgur.com/u7meKja.png"],
    ]);
    
    static common = [0, 3, 6, 9];
    static holo = [1, 4, 7, 10];
    static fullArt = [2, 5, 8, 11];

    static openPack = (packsOpened) => {    
        let card1 = this.drawCard();
        let card2 = this.drawCard();
        let card3 = this.drawCard();
        let card4 = this.drawCard();
        let card5 = this.drawCard();
        return [card1, card2, card3, card4, card5];
    }

    static drawCard = () => {
        let commonThreshold = 9000;
        let holoThreshold = 9990;
        let cardRarity = this.getRandomInt(10000);
        if (cardRarity < commonThreshold){
            return this.common[Math.floor(Math.random()*this.common.length)];
        }
        else if (cardRarity < holoThreshold){
            return this.holo[Math.floor(Math.random()*this.holo.length)];
        }
        else{
            return this.fullArt[Math.floor(Math.random()*this.fullArt.length)];
        }
    }
}