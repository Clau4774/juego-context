import { Object } from "./Object.js";

export class Player extends Object {
    constructor({width, height, positionX, positionY, speed, color}) {
        super({width, height, positionX, positionY});
        this.speed = speed;
        this.color = color;
    }

    moveBy(moveX, moveY){
        this.positionX += moveX;
        this.positionY += moveY
    }

    nextCloneWith(dx = 0, dy = 0) {
        const clone = this.clone();
        clone.positionX += dx,
        clone.positionY += dy;
        return clone
    }
}