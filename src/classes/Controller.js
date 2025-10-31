

export class Controller {

    objects = [];

    constructor(scenario, player) {
        this.scenario = scenario;
        this.player = player
        this.tempPlayer = this.player.clone();
    }

    principalColor = '#eee';

    makeScenario() {
        const scenarioWidth = innerWidth; 
        const scenarioHeight = innerHeight;

        // console.log(scenarioWidth, 'scenarioWidth')
        // console.log(scenarioHeight, 'scenarioHeight')

        this.scenario.canvas.width = scenarioWidth;
        this.scenario.canvas.height = scenarioHeight;

        this.scenario.fillStyle = '#333';
        this.scenario.fillRect(0, 0, scenarioWidth, scenarioHeight)
    }

    drawObject({width, height, positionX, positionY, color = this.principalColor}) {
        this.scenario.fillStyle = color;
        this.scenario.fillRect(positionX, positionY, width, height);
    }

    drawObjects(objects) {
        objects.forEach(item => this.drawObject(item.getDimensionsAndPosition()));
    }

    drawPlayer() {
        const {width, height, positionX, positionY} = this.player.getDimensionsAndPosition();
        const color = this.player.color;
        const playerStats = {width, height, positionX, positionY, color};
        this.drawObject(playerStats);
    }

    movePlayer(event) {
        const key = event.key;
        let dx = 0, dy = 0;
        const speed = this.player.speed || 0;

        switch(key) {
            case 'd': dx = speed;
            break;
            case 'a': dx = -speed;
            break;
            case 'w': dy = -speed;
            break;
            case 's': dy = speed;
            break;
            default: this.drawPlayer();
            return;
        }

        this.tempPlayer.positionX = this.player.positionX + dx;
        this.tempPlayer.positionY = this.player.positionY + dy;

        console.log(this.tempPlayer)

        const collision = this.getObjects().some(obj => {
            const c = this.tempPlayer.detectCoalition(obj);
            const horizontalOverlap = c.leftCoalition || c.rightCoalition;

            const verticalOverlap = c.topCoalition || c.bottomCoalition;
            console.log(horizontalOverlap, 'horizontalOverlap');
            console.log(verticalOverlap, 'verticalOverlap');
            return horizontalOverlap && verticalOverlap;
        })
        console.log(collision, 'collision')
        if(!collision) {
            this.player.moveBy(dx, dy)
        }

        this.makeScenario();
        this.drawObjects(this.getObjects());
        this.drawPlayer();
    }

    addObjects(objects) {
        this.objects = [...objects]
    }

    getObjects() {
        return this.objects;
    }

    controllerDetectCoalition() {
        const coalitionResult = this.player.detectCoalition(object);
        console.log(coalitionResult)
    }
}