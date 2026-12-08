
export default class Character {
    xPos;
    yPos;
    previousY;

    width;
    height;

    vy;
    jumpStrength;
    gravity;

    constructor(x, y, width, height) {
        this.xPos = x;
        this.yPos = y;
        this.previousY = y;

        this.width = width;
        this.height = height;

        this.vy = 0;

        this.jumpStrength = -20;
        this.gravity = 0.8;
    }

    // Draw the character
    draw() {
        fill(50, 255, 20);

        rect(
            this.xPos,
            this.yPos,
            this.width,
            this.height
        );

        // Draw the character's eyes
        fill(0);

        circle(
            this.xPos + 15,
            this.yPos + 20,
            this.width - 35
        );

        circle(
            this.xPos + 35,
            this.yPos + 20,
            this.width - 35
        );
    }

    // Make the character jump
    jump() {
        this.vy = this.jumpStrength;
    }

    // Update the character's physics
    update() {
        // Remember the previous vertical position
        this.previousY = this.yPos;

        // Gravity increases the downward velocity
        this.vy += this.gravity;

        // Update the vertical position
        this.yPos += this.vy;
    }

    // Move right
    moveRight() {
        this.xPos += 10;
    }

    // Move left
    moveLeft() {
        this.xPos -= 10;
    }
}
