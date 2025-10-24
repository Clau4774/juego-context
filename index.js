import { Controller } from "./src/classes/Controller.js";
import { Object } from "./src/classes/Object.js";

const canvas = document.querySelector('canvas');

const ctx = canvas.getContext('2d');




const object = new Object(300.5, 400.5, 30.5, 40.5);

const controller = new Controller(ctx, object);

controller.makeScenario();