export class Controller {

    objects = [];

    constructor(scenario, player) {
        this.scenario = scenario;
        this.player = player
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
        objects.map(item => this.drawObject(item.getDimensionsAndPosition()));
    }

    drawPlayer() {
        const {width, height, positionX, positionY} = this.player.getDimensionsAndPosition();
        const color = this.player.color;
        const playerStats = {width, height, positionX, positionY, color};
        this.drawObject(playerStats);
    }

    movePlayer(event) {
        this.getObjects().map(object => {
            this.player.move(event, object)
            this.drawPlayer();
        })
        //this.player.move(event, object);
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