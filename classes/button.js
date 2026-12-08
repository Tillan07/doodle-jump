
export default class Button {
    xPos;
    yPos;
    width;
    height;
    text;

    constructor(x, y, width, height, text) {
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;
        this.text = text;
    }

    // Draw the button
    draw() {
        textSize(20);
        textAlign(CENTER, CENTER);

        // Change the button colour when the mouse is over it
        if (this.isHovered()) {
            fill("green");
        } else {
            fill("white");
        }

        rect(
            this.xPos,
            this.yPos,
            this.width,
            this.height
        );

        // Draw the button text
        fill(0);

        text(
            this.text,
            this.xPos + this.width / 2,
            this.yPos + this.height / 2
        );
    }

    // Check whether the mouse is inside the button
    isHovered() {
        return (
            mouseX > this.xPos &&
            mouseX < this.xPos + this.width &&
            mouseY > this.yPos &&
            mouseY < this.yPos + this.height
        );
    }
}
