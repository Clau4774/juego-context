import { Controller } from "./src/classes/Controller.js";
import { Object } from "./src/classes/Object.js";
import { Player } from "./src/classes/Player.js";

const canvas = document.querySelector('canvas');

const ctx = canvas.getContext('2d');

const floorConfig = {
    width: 200.5,
    height: 200.5,
    positionX: 400.5,
    positionY: 100.5
}
const floorObject = new Object(floorConfig);

const anotherObjectConfig = {
    width: 100.5,
    height: 100.5,
    positionX: 200.5,
    positionY: 150.5
}

const anotherObject = new Object(anotherObjectConfig);

const object3Config = {
    width: 200.5,
    height: 200.5,
    positionX: 60.5,
    positionY: 200.5
}
const object3 = new Object(object3Config);


const player = new Player({width: 50.5, height: 100.5, positionX: 30.5, positionY: 30.5, speed: 10, color: "red"})

const controller = new Controller(ctx, player);

controller.makeScenario();

const objectsToDraw = [floorObject, anotherObject, object3];

controller.addObjects(objectsToDraw);

const result = controller.getObjects();

controller.drawObjects(result);

controller.drawPlayer();

addEventListener('keypress', (event) => {
    controller.makeScenario();
    // controller.controllerDetectCoalition(floorObject);
    controller.drawObjects(result);
    
    controller.movePlayer(event); 
})