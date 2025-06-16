import { BoosterPack } from './BoosterPack'

export class T1ggles extends BoosterPack{
    
    static cards = new Map([
        [0,  "https://i.imgur.com/Do3A58N.png"],
        [1,  "https://i.imgur.com/RbpuLbu.png"],
        [2,  "https://i.imgur.com/wiIzYw7.png"],
        [3,  "https://i.imgur.com/VTpcYOW.png"],
        [4,  "https://i.imgur.com/15DO1vi.png"],
        [5,  "https://i.imgur.com/YEsjpk8.png"],
        [6,  "https://i.imgur.com/arKSArg.png"],
        [7,  "https://i.imgur.com/Zd3VmHT.png"],
        [8,  "https://i.imgur.com/titl1T6.png"],
        [9,  "https://i.imgur.com/OLquU1d.png"],
        [10, "https://i.imgur.com/w7OjxC3.png"],
        [11, "https://i.imgur.com/zgMEgJ3.png"],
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
        let commonThreshold = 90;
        let holoThreshold = 99;
        let cardRarity = this.getRandomInt(100);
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