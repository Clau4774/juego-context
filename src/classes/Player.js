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

        const rightMoveVerificationCondition = rightCoalition && topCoalition && bottomCoalition;
        const leftMoveVerificationCondition = leftCoalition && topCoalition && bottomCoalition;
        const topMoveVerificationCondition = topCoalition && leftCoalition && rightCoalition;
        const bottomMoveVerificationCondition = bottomCoalition && leftCoalition && rightCoalition;

        if(keyPress.key === 'd') {
            return !rightMoveVerificationCondition 
            ? this.positionX = this.positionX + this.speed
            : null
        }

        if(keyPress.key === 'a') {
            return !leftMoveVerificationCondition
            ? this.positionX = this.positionX - this.speed
            : null;
        }

        if(keyPress.key === 'w') {
            return !topMoveVerificationCondition 
            ? this.positionY = this.positionY - this.speed
            : null
        }

        if(keyPress.key === 's') {
            return !bottomMoveVerificationCondition 
            ? this.positionY = this.positionY + this.speed
            : null
        }
    }
}