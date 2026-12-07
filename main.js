import Character from './classes/character.js';
import Button from './classes/button.js';
import Platform from './classes/platform.js';

function setup () {
    createCanvas(500,500);
}


const gameState = {
    win: "gameWon",
    lose: "gameLose",
    intro: "gameIntro",
    active: "gameActive",
};


let currentGameState = gameState.intro;

const gameChar = new Character(50,400,50,50);
const gameButton = new Button(200,225,100,50,"Start");

    const platforms = [
    new Platform(100, 350, "normal"),
    new Platform(250, 280, "normal"),
    new Platform(50, 200, "moving"),
    new Platform(300, 120, "breaking"),
];

function draw() {
    background(170,190,220);

    if(currentGameState === gameState.intro) {
        gameButton.draw();
    } else if (currentGameState === gameState.active) {

    rect(0, 450, 500, 50);

    // Move character
    if (keyIsDown(68)) {
        gameChar.moveRight();
    } else if (keyIsDown(65)) {
        gameChar.moveLeft();
    }

    // Update character physics
    gameChar.update();

    // Move platforms and check collisions
    for (let i = 0; i < platforms.length; i++) {
        platforms[i].move();
        platforms[i].checkCollision(gameChar);
        platforms[i].display();
    }

    if (gameChar.yPos + gameChar.height >= 450) {
    gameChar.yPos = 450 - gameChar.height;
    gameChar.jump();
}

    // Draw character
    gameChar.draw();

    // Screen boundaries
    if (gameChar.xPos + gameChar.width / 2 < 0) {
        gameChar.xPos = 450;
    } else if (gameChar.xPos + gameChar.width / 2 > 500) {
        gameChar.xPos = 0;
    }

    fall();

        
        gameChar.update();
    }else if (currentGameState === gameState.lose) {
        background('red');
        fill(255);
        gameButton.draw();
        text("Retry",
            gameButton.xPos + gameButton.width/2,
            gameButton.yPos + gameButton.height/2
        );
    }

    // if (gameButton.isHovered === true) {
    //     fill('green');
    // } else {
    //     fill('255');
    // } 
}

function mouseClicked() {
        if (currentGameState === gameState.intro && gameButton.isHovered()) {
            currentGameState = gameState.active;
        } else if (currentGameState === gameState.lose && gameButton.isHovered()) {
            currentGameState = gameState.active;
            gameChar.yPos = 400;
            gameChar.xPos = 200;
        }
    }

function fall() {
    if (gameChar.yPos > 500) {
        currentGameState = gameState.lose;
    }
}
