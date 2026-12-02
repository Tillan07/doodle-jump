
export default class Platform {

    constructor(x, y, type = "normal") {

        this.xPos = x;
        this.yPos = y;

        this.width = 80;
        this.height = 15;

        this.type = type;

        // Moving platform properties
        this.speed = 2;
        this.direction = 1;

        // Breaking platform property
        this.broken = false;
    }

    // Draw the platform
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

    // Move platforms that have the moving type
    move() {

        if (this.type === "moving") {

            this.xPos += this.speed * this.direction;

            if (this.xPos <= 0 ||
                this.xPos + this.width >= 480) {

                this.direction *= -1;
            }
        }
    }

    // Check whether the player lands on the platform
    checkCollision(player) {

        if (this.broken) {
            return false;
        }

        // Only land when falling
        if (player.vy <= 0) {
            return false;
        }

        let previousBottom =
            player.yPos - player.vy + player.height;

        let currentBottom =
            player.yPos + player.height;

        let overlapsHorizontally =
            player.xPos + player.width > this.xPos &&
            player.xPos < this.xPos + this.width;

        let crossesPlatform =
            previousBottom <= this.yPos &&
            currentBottom >= this.yPos;

        if (overlapsHorizontally && crossesPlatform) {

            player.yPos = this.yPos - player.height;
            player.vy = player.jumpStrength;

            if (this.type === "breaking") {
                this.broken = true;
            }

            return true;
        }

        return false;
    }
}
