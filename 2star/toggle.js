class CollisionRect {
    #x; #y; #w; #h;

    constructor() {}

    getX() { return this.#x; }
    getY() { return this.#y; }
    getWidth() { return this.#w; }
    getHeight() { return this.#h; }

    setPosition(x, y) {
        this.#x = x;
        this.#y = y;
    }

    setDimensions(width, height) {
        this.#w = width;
        this.#h = height;
    }

    containsPoint(x, y) {
        return x >= this.#x && x <= this.#x + this.#w &&
               y >= this.#y && y <= this.#y + this.#h;
    }
}