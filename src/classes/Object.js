export class Object {
    constructor({width, height, positionX, positionY}) {
        this.width = width;
        this.height = height;
        this.positionX = positionX;
        this.positionY = positionY;
    }

    getDimensionsAndPosition() {
        return {
            width: this.width,
            height: this.height,
            positionX: this.positionX,
            positionY: this.positionY
        }
    }

    getVolume() {
        return {
            startWidth: this.positionX,
            endWidth: this.positionX + this.width,
            startHeight: this.positionY,
            endHeight: this.positionY + this.height
        }
    }

    detectCoalition(otherObject) {
        const {startWidth, endWidth, startHeight, endHeight} = this.getVolume();
        const {startWidth: otherStartWidth, endWidth: otherEndWidth, startHeight: otherStartHeight, endHeight: otherEndHeight} = otherObject.getVolume();

        const leftCoalition = startWidth <= otherEndWidth ? true : false;
        const rightCoalition = endWidth >= otherStartWidth ? true : false;

        console.log(leftCoalition, 'leftCoalition')
        console.log(rightCoalition, 'rightCoalition')

    }
}