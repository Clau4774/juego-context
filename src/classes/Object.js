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

        const leftCoalition = startWidth <= otherEndWidth && startWidth >= otherStartWidth ? true : false;
        const rightCoalition = endWidth >= otherStartWidth && endWidth <= otherEndWidth? true : false;
        
        const topCoalition = startHeight <= otherEndHeight && startHeight >= otherStartHeight;
        const bottomCoalition = endHeight >= otherStartHeight && endHeight <= otherEndHeight;

        console.log(startWidth, 'startWidth', otherStartWidth, 'otherStartWidth')
        console.log(endWidth, 'endWidth', otherEndWidth, 'otherEndWidth')
        console.log(startHeight, 'startHeight', otherStartHeight, 'otherStartHeight')
        console.log(endHeight, 'endHeight', otherEndHeight, 'otherEndHeight')

        return {
            leftCoalition,
            rightCoalition,
            topCoalition,
            bottomCoalition
        }

    }
}