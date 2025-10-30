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

        const rightBottomMoveVerificationCondition = rightCoalition && bottomCoalition;
        const rightTopMoveVerificationCondition = rightCoalition && topCoalition;

        const leftBottomMoveVerificationCondition = leftCoalition && bottomCoalition;
        const leftTopMoveVerificationCondition = leftCoalition && topCoalition;

        const topLeftMoveVerificationCondition = topCoalition && leftCoalition;
        const topRightMoveVerificationCondition = topCoalition && rightCoalition;

        const bottomLeftMoveVerificationCondition = bottomCoalition && leftCoalition;
        const bottomRightMoveVerificationCondition = bottomCoalition && rightCoalition;

        if(keyPress.key === 'd') {
            if(rightBottomMoveVerificationCondition && rightTopMoveVerificationCondition) {
                console.log('entra D')
                return
            };
            
            return this.positionX = this.positionX + this.speed;
        }

        if(keyPress.key === 'a') {
            if(leftBottomMoveVerificationCondition) return;
            if(leftTopMoveVerificationCondition) return;
            return this.positionX = this.positionX - this.speed;
        }

        if(keyPress.key === 'w') {
            if(topLeftMoveVerificationCondition) return;
            if(topRightMoveVerificationCondition) return;
            return this.positionY = this.positionY - this.speed;
        }

        if(keyPress.key === 's') {
            if(bottomLeftMoveVerificationCondition) return;
            if(bottomRightMoveVerificationCondition) return;
            return this.positionY = this.positionY + this.speed;
        }
    }
}