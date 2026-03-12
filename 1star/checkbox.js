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
class Button extends CollisionRect {
    static DISABLED = "disabled";
    static ENABLED = "enabled";
    static HOVER = "hover";
    static PRESSED = "pressed";
    
    #state = Button.ENABLED;
    #label;
    #eventHandler;
    #fillColours;
    #textColours;

    constructor(x, y, w, h, label, eventHandler) {
        super();
        this.setPosition(x, y);
        this.setDimensions(w, h);
        this.#label = label;
        this.#eventHandler = eventHandler;
        this.#setDefaultColours();
    }

    #setDefaultColours() {
        this.#fillColours = new Map([
            [Button.DISABLED, color(224)],
            [Button.ENABLED, color(33, 150, 243)],
            [Button.HOVER, color(23, 105, 170)],
            [Button.PRESSED, color(77, 171, 245)]
        ]);
        this.#textColours = new Map([
            [Button.DISABLED, color(150)],
            [Button.ENABLED, color(255)],
            [Button.HOVER, color(255)],
            [Button.PRESSED, color(50)]
        ]);
    }

    draw() {
        rectMode(CORNER);
        noStroke();
        const currentFill = this.#fillColours.get(this.#state);
        const currentText = this.#textColours.get(this.#state);
        fill(currentFill);
        rect(this.getX(), this.getY(), this.getWidth(), this.getHeight(), 5);
        fill(currentText);
        textAlign(CENTER, CENTER);
        text(this.#label, this.getX(), this.getY(), this.getWidth(), this.getHeight());
    }

    checkHover(x, y) {
        if (this.#state !== Button.DISABLED) {
            this.#state = this.containsPoint(x, y) ? Button.HOVER : Button.ENABLED;
        }
    }

    checkClick(x, y) {
        if (this.#state !== Button.DISABLED && this.containsPoint(x, y)) {
            this.#state = Button.PRESSED;
            this.#eventHandler();
        }
    }
}

class Checkbox extends CollisionRect {
    #label;
    #checked = false;
    #state;

    static DISABLED = "disabled";
    static ENABLED = "enabled";
    static HOVER = "hover";

    constructor(x, y, size, labelText) {
        super();
        this.setPosition(x, y);
        this.setDimensions(size, size);
        this.#label = labelText;
        this.#state = Checkbox.ENABLED;
    }

    draw() {
        push();
        rectMode(CORNER);
        
        if (this.#state === Checkbox.DISABLED) {
            stroke(180); fill(220);
        } else if (this.#state === Checkbox.HOVER) {
            stroke(33, 150, 243); fill(255);
        } else {
            stroke(0); fill(255);
        }

        strokeWeight(2);
        rect(this.getX(), this.getY(), this.getWidth(), this.getHeight(), 3);

        if (this.#checked) {
            noStroke(); fill(0);
            textAlign(CENTER, CENTER);
            textSize(this.getHeight() * 0.8);
            text("✓", this.getX() + this.getWidth() / 2, this.getY() + this.getHeight() / 2);
        }

        noStroke(); fill(0);
        textAlign(LEFT, CENTER);
        textSize(16);
        text(this.#label, this.getX() + this.getWidth() + 10, this.getY() + this.getHeight() / 2);
        pop();
    }

    isChecked() { return this.#checked; }

    update(mx, my) {
        if (this.#state !== Checkbox.DISABLED) {
            this.#state = this.containsPoint(mx, my) ? Checkbox.HOVER : Checkbox.ENABLED;
        }
    }

    toggle(mx, my) {
        if (this.#state !== Checkbox.DISABLED && this.containsPoint(mx, my)) {
            this.#checked = !this.#checked;
        }
    }
}