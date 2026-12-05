
export default class Character {
    xPos;
    yPos;
    width;
    height;
    vy;
    jumpStrength;
    gravity;
    previousY;

    constructor(x, y, width, height) {
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;

        this.jumpStrength = -20;
        this.gravity = 0.8;

        // Start with an automatic jump
        this.vy = this.jumpStrength;

        // Remember the previous vertical position
        this.previousY = y;
    }

    draw() {
        fill(50, 255, 20);
        rect(this.xPos, this.yPos, this.width, this.height);

        fill(0);
        circle(this.xPos + 15, this.yPos + 20, this.width - 35);
        circle(this.xPos + 35, this.yPos + 20, this.width - 35);
    }

    // Apply gravity and update position
    update() {

        // Save the previous position
        this.previousY = this.yPos;

        // Apply gravity
        this.vy += this.gravity;

        // Update vertical position
        this.yPos += this.vy;

        // Screen wrapping
        if (this.xPos + this.width < 0) {
            this.xPos = 500;
        }

        if (this.xPos > 500) {
            this.xPos = -this.width;
        }
    }

    // Jump upwards
    jump() {
        this.vy = this.jumpStrength;
    }

    moveRight() {
        this.xPos += 10;
    }

    moveLeft() {
        this.xPos -= 10;
    }
}
