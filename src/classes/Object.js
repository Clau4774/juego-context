export class Object {
    width;
    constructor({width, height, positionX, positionY}) {
        this.width = width;
        this.height = height;
        this.positionX = positionX;
        this.positionY = positionY;
    }

    getDimensions() {
        return {
            width: this.width,
            height: this.height,
            positionX: this.positionX,
            positionY: this.positionY
        }
    }
}