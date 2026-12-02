import Character from './character.js';
import Platform from './classes/platform.js'; 


function setup () {
    createCanvas(500,500);
}

const gameChar = new Character(50,400,50,50);
const platforms = [
    new Platform(100, 350, "normal"),
    new Platform(250, 280, "normal"),
    new Platform(50, 200, "moving"),
    new Platform(300, 120, "breaking"),
];



function draw() {
    background(170,190,220);

    rect(0, 450, 500, 50);

    // Move the character left or right
    if (keyIsDown(68)) {
        gameChar.moveRight();
    } else if (keyIsDown(65)) {
        gameChar.moveLeft();
    }

    // Update the character's position
    gameChar.update();

    // Move platforms and check for collisions
    for (let i = 0; i < platforms.length; i++) {
        platforms[i].move();
        platforms[i].checkCollision(gameChar);
        platforms[i].display();
    }

    // Draw the character
    gameChar.draw();

    // if(gameChar.yPos + gameChar.height > 450 ) {
    //     gameChar.jump();
    // }

    // if(gameChar.yPos + gameChar.height < 450) {
    //     gameChar.fall();
    // }
}


