
import Character from './classes/character.js';
import Button from './classes/button.js';
import Platform from './classes/platform.js';

function setup() {
    createCanvas(500, 500);
    initPlatforms();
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

let platforms = [];
const platformCount = 6;
const platformTypes = ["normal", "moving", "breaking"];

// Create the character and button
const gameChar = new Character(50, 400, 50, 50);
const gameButton = new Button(200, 225, 100, 50, "Start");

function randomPlatformX(platformWidth = 80) {
    return random(0, width - platformWidth);
}

function randomPlatformType() {
    return random(platformTypes);
}

function initPlatforms() {
    platforms = [];

    const firstX = gameChar.xPos + gameChar.width/2 - 40;
    const firstY = gameChar.yPos + gameChar.height;
    platforms.push(new Platform(firstX, firstY, "normal"));

    for (let i = 0; i < platformCount; i++) {
        const w = 80;
        const x = randomPlatformX(w);
        const y = random(60, height - 100);
        const type = randomPlatformType();
        platforms.push(new Platform(x, y, type));
    }
}

// Create platforms
// // The first platform is where the character starts
// const platforms = [
//     new Platform(xPosPlatform, 450, "normal"),
//     new Platform(xPosPlatform, 350, "normal"),
//     new Platform(xPosPlatform, 280, "normal"),
//     new Platform(xPosPlatform, 200, "moving"),
//     new Platform(xPosPlatform, 120, "breaking"),
// ];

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

        //Kepp the character at a certain y position
        const camera = 180;
        //When character goes up, platform goes down
        if(gameChar.vy < 0 && gameChar.yPos < camera) {
            const scrollAmount = -gameChar.vy;
            gameChar.yPos = camera;

            for (let i = 0; i < platforms.length; i++) {
                platforms[i].update(scrollAmount);

                //if platform went through the bottom, spawn new at top
                if(platforms[i].yPos > height) {
                    const w = platforms[i].width;
                    platforms[i].xPos = randomPlatformX(w);
                    platforms[i].yPos = random(-30, 0);
                    platforms[i].type = randomPlatformType();
                    platforms[i].broken = false;
                    platforms[i].direction = 1;
                }
            }
        }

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

        initPlatforms();
    }
}

// Check if the character has fallen below the canvas
function fall() {
    if (gameChar.yPos > height) {
        currentGameState = gameState.lose;
    }
}
