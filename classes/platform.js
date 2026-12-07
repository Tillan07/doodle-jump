
export default class Platform {

    constructor(x, y, type = "normal") {

        this.xPos = x;
        this.yPos = y;

        // Save original position for resetting
        this.startX = x;
        this.startY = y;

        this.width = 80;
        this.height = 15;

        this.type = type;

        // Moving platform properties
        this.speed = 2;
        this.direction = 1;

        // Breaking platform property
        this.broken = false;
    }

    // Display platform
    display() {

        if (this.broken) {
            return;
        }

        if (this.type === "normal") {
            fill(34, 139, 34);
        }
        else if (this.type === "moving") {
            fill(30, 144, 255);
        }
        else if (this.type === "breaking") {
            fill(139, 69, 19);
        }

        rect(
            this.xPos,
            this.yPos,
            this.width,
            this.height
        );
    }

    // Move moving platforms
    move() {

        if (this.type === "moving" && !this.broken) {

            this.xPos += this.speed * this.direction;

            // Reverse direction at screen edges
            if (this.xPos <= 0) {

                this.xPos = 0;
                this.direction = 1;

            }
            else if (this.xPos + this.width >= 500) {

                this.xPos = 500 - this.width;
                this.direction = -1;
            }
        }
    }

    // Check collision with character
    checkCollision(character) {

        if (this.broken) {
            return false;
        }

        // Only collide when character is falling
        if (character.vy <= 0) {
            return false;
        }

        // Previous and current character positions
        let previousBottom =
            character.previousY + character.height;

        let currentBottom =
            character.yPos + character.height;

        // Check horizontal overlap
        let overlapsHorizontally =
            character.xPos + character.width > this.xPos &&
            character.xPos < this.xPos + this.width;

        // Check if character crosses the top of platform
        let crossesPlatform =
            previousBottom <= this.yPos &&
            currentBottom >= this.yPos;

        // If both conditions are true, character has landed
        if (overlapsHorizontally && crossesPlatform) {

            // Place character on top of platform
            character.yPos = this.yPos - character.height;

            // Make character bounce
            character.jump();

            // Break platform if it is a breaking platform
            if (this.type === "breaking") {
                this.broken = true;
            }

            return true;
        }

        return false;
    }

    // Reset platform when game restarts
    reset() {

        this.xPos = this.startX;
        this.yPos = this.startY;

        this.broken = false;
        this.direction = 1;
    }
}
