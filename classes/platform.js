
export default class Platform {
    constructor(x, y, type = "normal") {
        this.xPos = x;
        this.yPos = y;

        // Save the original position for restarting
        this.startX = x;
        this.startY = y;

        this.width = 80;
        this.height = 15;

        this.type = type;

        // Properties for moving platforms
        this.speed = 2;
        this.direction = 1;

        // Property for breaking platforms
        this.broken = false;
    }

    // Display the platform
    display() {
        // Do not draw a platform that has broken
        if (this.broken) {
            return;
        }

        // Give each platform type a different colour
        if (this.type === "normal") {
            fill(34, 139, 34);
        } else if (this.type === "moving") {
            fill(30, 144, 255);
        } else if (this.type === "breaking") {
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

            // Reverse direction when reaching the screen edges
            if (this.xPos <= 0) {
                this.xPos = 0;
                this.direction = 1;
            } else if (this.xPos + this.width >= 500) {
                this.xPos = 500 - this.width;
                this.direction = -1;
            }
        }
    }

    // Check whether the character lands on the platform
    checkCollision(character) {
        if (this.broken) {
            return false;
        }

        // Only allow landing when the character is falling
        if (character.vy <= 0) {
            return false;
        }

        // Calculate the character's previous and current bottom positions
        let previousBottom =
            character.previousY + character.height;

        let currentBottom =
            character.yPos + character.height;

        // Check whether the character overlaps the platform horizontally
        let overlapsHorizontally =
            character.xPos + character.width > this.xPos &&
            character.xPos < this.xPos + this.width;

        // Check whether the character has crossed the platform's top
        let crossesPlatform =
            previousBottom <= this.yPos &&
            currentBottom >= this.yPos;

        // The character has landed if both conditions are true
        if (overlapsHorizontally && crossesPlatform) {

            // Place the character on top of the platform
            character.yPos = this.yPos - character.height;

            // Make the character jump again
            character.jump();

            // Break the platform if it is a breaking platform
            if (this.type === "breaking") {
                this.broken = true;
            }

            return true;
        }

        return false;
    }

    update(scrollSpeed = 0) {
        this.yPos += scrollSpeed;
    }

    // Reset the platform when the game restarts
    reset() {
        this.xPos = this.startX;
        this.yPos = this.startY;

        this.broken = false;
        this.direction = 1;
    }
}
