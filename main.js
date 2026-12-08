
import Character from './classes/character.js';
import Button from './classes/button.js';
import Platform from './classes/platform.js';

function setup() {
    createCanvas(500, 500);
}

// Different states the game can be in
const gameState = {
    win: "gameWon",
    lose: "gameLose",
    intro: "gameIntro",
    active: "gameActive",
};

// Start on the intro screen
let currentGameState = gameState.intro;

// Create the character and button
const gameChar = new Character(50, 400, 50, 50);
const gameButton = new Button(200, 225, 100, 50, "Start");

// Create platforms
// The first platform is where the character starts
const platforms = [
    new Platform(35, 450, "normal"),
    new Platform(100, 350, "normal"),
    new Platform(250, 280, "normal"),
    new Platform(50, 200, "moving"),
    new Platform(300, 120, "breaking"),
];

function draw() {
    background(170, 190, 220);

    // INTRO SCREEN
    if (currentGameState === gameState.intro) {
        gameButton.text = "Start";
        gameButton.draw();

    // ACTIVE GAME
    } else if (currentGameState === gameState.active) {

        // Move character horizontally using A and D
        if (keyIsDown(68)) {
            gameChar.moveRight();
        }

        if (keyIsDown(65)) {
            gameChar.moveLeft();
        }

        // Update character physics once per frame
        gameChar.update();

        // Move, check, and draw every platform
        for (let i = 0; i < platforms.length; i++) {
            platforms[i].move();
            platforms[i].checkCollision(gameChar);
            platforms[i].display();
        }

        // Keep character inside the horizontal screen boundaries
        if (gameChar.xPos + gameChar.width < 0) {
            gameChar.xPos = width;
        } else if (gameChar.xPos > width) {
            gameChar.xPos = -gameChar.width;
        }

        // Draw the character
        gameChar.draw();

        // Check whether the character has fallen off the screen
        fall();

    // GAME OVER SCREEN
    } else if (currentGameState === gameState.lose) {
        background("red");

        fill(255);
        textSize(32);
        textAlign(CENTER, CENTER);
        text("GAME OVER", width / 2, 150);

        gameButton.text = "Retry";
        gameButton.draw();
    }
}

// Check whether the mouse has clicked the button
function mouseClicked() {

    // Start the game
    if (
        currentGameState === gameState.intro &&
        gameButton.isHovered()
    ) {
        currentGameState = gameState.active;
    }

    // Restart the game
    else if (
        currentGameState === gameState.lose &&
        gameButton.isHovered()
    ) {
        currentGameState = gameState.active;

        // Reset the character's position and movement
        gameChar.xPos = 50;
        gameChar.yPos = 400;
        gameChar.previousY = 400;
        gameChar.vy = 0;

        // Reset every platform
        platforms.forEach(platform => {
            platform.reset();
        });
    }
}

// Check if the character has fallen below the canvas
function fall() {
    if (gameChar.yPos > height) {
        currentGameState = gameState.lose;
    }
}
