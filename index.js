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

const player = new Player({width: 50.5, height: 100.5, positionX: 30.5, positionY: 30.5, speed: 10, color: "red"})

const controller = new Controller(ctx, player);

controller.makeScenario();

controller.drawObject(floorObject.getDimensionsAndPosition());

controller.drawPlayer();

addEventListener('keypress', (e) => {
    controller.makeScenario();
    // controller.controllerDetectCoalition(floorObject);
    controller.drawObject(floorObject.getDimensionsAndPosition());
    controller.movePlayer(e, floorObject);
})