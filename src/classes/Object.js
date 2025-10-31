export class Object {
    constructor({width, height, positionX, positionY}) {
        this.width = width;
        this.height = height;
        this.positionX = positionX;
        this.positionY = positionY;
    }

    clone() {
        const clonedObject = new Object({
            width: this.width,
            height: this.height,
            positionX: this.positionX,
            positionY: this.positionY
        })

        return clonedObject;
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
            leftSide: this.positionX,
            rightSide: this.positionX + this.width,
            topSide: this.positionY,
            bottomSide: this.positionY + this.height
        }
    }

    detectCoalition(otherObject) {
        const {leftSide, rightSide, topSide, bottomSide} = this.getVolume();
        const {leftSide: otherLeftSide, rightSide: otherRightSide, topSide: otherTopSide, bottomSide: otherBottomSide} = otherObject.getVolume();

        const leftCoalition = leftSide <= otherRightSide && leftSide >= otherLeftSide ? true : false;
        const rightCoalition = rightSide >= otherLeftSide && rightSide <= otherRightSide? true : false;
        
        const topCoalition = topSide <= otherBottomSide  && topSide > otherTopSide ? true : false;
        const bottomCoalition = bottomSide >= otherTopSide && bottomSide <= otherBottomSide ? true : false;

        console.log(leftCoalition, 'leftSide',
            rightCoalition, 'rightCoalition',
            topCoalition, 'topCoalition',
            bottomCoalition, 'bottomCoalition'
        )

        return {
            leftCoalition,
            rightCoalition,
            topCoalition,
            bottomCoalition
        }

    }
}