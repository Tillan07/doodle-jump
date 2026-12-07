export default class Character {
    xPos;
    yPos;
    width;
    height;
    vy;
    jumpStrength;
    gravity;

    constructor(x, y, width, height) {
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;
        this.vy = 0;
        this.jumpStrength = -20;
        this.gravity = 0.8;
    }

    draw() {
        fill(50,255,20);
        rect(this.xPos, this.yPos, this.width, this.height);

        fill(0);
        circle(this.xPos+15, this.yPos+20, this.width-35); 
        circle(this.xPos+35, this.yPos+20, this.width-35);
    }

    // Check if the character is on the ground
    onGround() {
        return gameChar.yPos + gameChar.height > 450 && 
                gameChar.xPos < 400;
    }

    // If character is on ground -> jump
    jump() {
        if(this.onGround()) {
            this.vy = this.jumpStrength;
        }
    }

    
    update() {
        this.vy += this.gravity;
        this.yPos += this.vy;

        if (this.onGround()) {
            this.jump();
        }
    }

    moveRight() {
        this.xPos += 10; 
    }

    moveLeft() {
        this.xPos -= 10;
    }
}