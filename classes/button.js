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

    draw() {
        textSize(20);
        textAlign(CENTER, CENTER);
        rect(this.xPos, this.yPos, this.width, this.height);
        text(
            this.text,
            this.xPos + this.width/2,
            this.yPos + this.height/2
        );
    }

    isHovered() {
        if (
            mouseX > this.xPos &&
            mouseX < this.xPos + this.width &&
            mouseY > this.yPos &&
            mouseY < this.yPos + this.height
        ) {
            fill('green');
            return true;
        } else {
            return false;
        }
    }

}