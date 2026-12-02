import Character from './character.js';


function setup () {
    createCanvas(500,500);
}

const gameChar = new Character(50,400,50,50);


function draw() {
    background(170,190,220);

    rect(0, 450, 500, 50);
    gameChar.draw();

    if(keyIsDown(68)) {
        gameChar.moveRight();
    } else if(keyIsDown(65)) {
        gameChar.moveLeft();
    }
    
    gameChar.update();

    // if(gameChar.yPos + gameChar.height > 450 ) {
    //     gameChar.jump();
    // }

    // if(gameChar.yPos + gameChar.height < 450) {
    //     gameChar.fall();
    // }
}


