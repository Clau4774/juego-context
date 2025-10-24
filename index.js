import { Controller } from "./src/classes/Controller.js";
import { Object } from "./src/classes/Object.js";

const canvas = document.querySelector('canvas');

const ctx = canvas.getContext('2d');





const floorConfig = {
    width: innerWidth,
    height: (innerHeight / 3),
    positionX: 0.5,
    positionY: innerHeight - 200
}

const object = new Object(floorConfig);


const controller = new Controller(ctx, object);

controller.makeScenario();

controller.drawObject(object.getDimensions());