
import Character from './classes/character.js';
import Button from './classes/button.js';
import Platform from './classes/platform.js';

function setup() {
    createCanvas(500, 500);
}

const gameState = {
    win: "gameWon",
    lose: "gameLose",
    intro: "gameIntro",
    active: "gameActive",
};

let currentGameState = gameState.intro;

const gameChar = new Character(50, 400, 50, 50);
const gameButton = new Button(200, 225, 100, 50, "Start");

// Create platforms only once
const platforms = [
    new Platform(100, 350, "normal"),
    new Platform(250, 280, "normal"),
    new Platform(50, 200, "moving"),
    new Platform(300, 120, "breaking"),
];

function draw() {
    background(170, 190, 220);

    if (currentGameState === gameState.intro) {

        gameButton.draw();

    } else if (currentGameState === gameState.active) {

        // Draw ground
        fill(100);
        rect(0, 450, 500, 50);

        // Move character horizontally
        if (keyIsDown(68)) {
            gameChar.moveRight();
        }

        if (keyIsDown(65)) {
            gameChar.moveLeft();
        }

        // Update character physics ONCE
        gameChar.update();

        // Move platforms and check collisions
        for (let i = 0; i < platforms.length; i++) {

            platforms[i].move();

            platforms[i].checkCollision(gameChar);

            platforms[i].display();
        }

        // Ground collision
        if (gameChar.yPos + gameChar.height >= 450) {

            gameChar.yPos = 450 - gameChar.height;

            if (gameChar.vy > 0) {
                gameChar.jump();
            }
        }

        // Screen boundaries
        if (gameChar.xPos + gameChar.width < 0) {
            gameChar.xPos = 500;
        }
        else if (gameChar.xPos > 500) {
            gameChar.xPos = -gameChar.width;
        }

        // Draw character
        gameChar.draw();

        // Check if character falls
        fall();

    } else if (currentGameState === gameState.lose) {

        background('red');

        fill(255);

        gameButton.draw();

        text(
            "Retry",
            gameButton.xPos + gameButton.width / 2,
            gameButton.yPos + gameButton.height / 2
        );
    }
}

function mouseClicked() {

    if (
        currentGameState === gameState.intro &&
        gameButton.isHovered()
    ) {

        currentGameState = gameState.active;

    } else if (
        currentGameState === gameState.lose &&
        gameButton.isHovered()
    ) {

        currentGameState = gameState.active;

        // Reset character
        gameChar.xPos = 50;
        gameChar.yPos = 400;
        gameChar.previousY = 400;
        gameChar.vy = 0;

        // Reset platforms
        platforms.forEach(platform => {
            platform.reset();
        });
    }
}

function fall() {

    if (gameChar.yPos > 500) {
        currentGameState = gameState.lose;
    }
}
