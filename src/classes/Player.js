import { Object } from "./Object.js";

export class Player extends Object {
    constructor({width, height, positionX, positionY, speed, color}) {
        super({width, height, positionX, positionY});
        this.speed = speed;
        this.color = color;
    }

    move(keyPress, otherObject){
        // console.log(this.positionX, 'positionX');
        // console.log(this.positionY, 'positionY');

        const {leftCoalition, rightCoalition, topCoalition, bottomCoalition} = this.detectCoalition(otherObject);

        console.log(leftCoalition, rightCoalition, topCoalition, bottomCoalition)

        if(keyPress.key === 'd' && !rightCoalition && !bottomCoalition) {
            return this.positionX = this.positionX + this.speed
            ;}

        if(keyPress.key === 'a') {
            return this.positionX = this.positionX - this.speed;
        }

        if(keyPress.key === 'w') {
            return this.positionY = this.positionY - this.speed;
        }

        if(keyPress.key === 's') {
            return this.positionY = this.positionY + this.speed;
        }
    }
}