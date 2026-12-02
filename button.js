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
        fill('green');
        rect(this.xPos, this.yPos, this.width, this.height);
    }

}