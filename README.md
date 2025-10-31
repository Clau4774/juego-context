# Juego creado con canvas

## Este es un ejercicio de programación orientada a objeto buscando realizar un videojuego 2d

### Para poder hacer uso del mismo deberán clonar dicho repositorio de la siguiente manera:

```bash
git clone https://github.com/Clau4774/juego-context.git
```

Podrán hacer uso de este por medio de liveServer por el momento.

## Opciones de movimiento

Actualmente está configurado para mover al personaje de la siguiente manera:

- w - Mueve al personaje a arriba.
- d - Mueve al personaje a la derecha.
- s - Mueve al personaje hacia abajo.
- a - Mueve al personaje hacia la izquierda.

### Que podrás esperar por el momento:

Por ahora solo se pueden realizar colisiones con los objetos presentes en el escenario. De querer agregar nuevos objetos se puede hacer de la siguiente manera:

- Creamos una instancia de un objeto nuevo con Object.
- Luego de esto podemos agregarlo al array "objectsToDraw" en el archivo index.js y de esta manera podremos generar nuevos objetos.
- Los objetos para verse bien deben tener posiciones terminadas con números decimales de .5, por ejemplo width: 100.5, a posterior se mejorará para que suceda automáticamente.
