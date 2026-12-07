import Character from './classes/character.js';
import Button from './classes/button.js';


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


function draw() {
    background(170,190,220);

    if(currentGameState === gameState.intro) {
        gameButton.draw();
    } else if (currentGameState === gameState.active) {
        rect(0, 450, 500, 50);
        gameChar.draw();

        if(keyIsDown(68)) {
            gameChar.moveRight();
        } else if(keyIsDown(65)) {
            gameChar.moveLeft();
        }

        if(gameChar.xPos + gameChar.width/2 < 0) {
            gameChar.xPos = 450;
        } 
        else if (gameChar.xPos + gameChar.width/2 > 500) {
            gameChar.xPos = 0;
        }
        
        gameChar.update();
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
        }
    }