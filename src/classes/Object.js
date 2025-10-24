export class Object {
    constructor(width, height, positionX, positionY) {
        this.width = width;
        this.height = height;
        this.positionX = positionX;
        this.positionY = positionY;
    }

    getDimensions() {
        return {
            width, height
        }
    }
}