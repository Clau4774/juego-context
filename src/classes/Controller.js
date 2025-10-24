export class Controller {
    constructor(scenario, player) {
        this.scenario = scenario;
        this.player = player
    }

    makeScenario() {
        const scenarioWidth = innerWidth; 
        const scenarioHeight = innerHeight;

        console.log(scenarioWidth, 'scenarioWidth')
        console.log(scenarioHeight, 'scenarioHeight')

        this.scenario.canvas.width = scenarioWidth;
        this.scenario.canvas.height = scenarioHeight;

        this.scenario.fillStyle = '#333';
        this.scenario.fillRect(0, 0, scenarioWidth, scenarioHeight)
    }

    drawObject
}