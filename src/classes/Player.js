import { Object } from "./Object.js";

export class Player extends Object {
    constructor({width, height, positionX, positionY, speed}) {
        super({width, height, positionX, positionY});
        this.speed = speed;
    }

    move(keyPress){
        console.log(this.positionX, 'positionX');
        console.log(this.positionY, 'positionY');

        if(keyPress.key === 'd') return this.positionX = this.positionX + this.speed;

        if(keyPress.key === 'a') return this.positionX = this.positionX - this.speed;

        if(keyPress.key === 'w') return this.positionY = this.positionY - this.speed;

        if(keyPress.key === 's') return this.positionY = this.positionY + this.speed;
    }
}