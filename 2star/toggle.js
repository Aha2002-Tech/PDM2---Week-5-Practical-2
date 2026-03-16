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

class Toggle extends CollisionRect {
    static OFF = 0;
    static TURNING_ON = 1;
    static ON = 2;
    static TURNING_OFF = 3;

    #state = Toggle.OFF;
    #switchX;            
    #targetOffX;         
    #targetOnX;    
    #speed = 0;
    #duration = 30;      

    constructor(x, y, w, h) {
        super();
        this.setPosition(x, y);
        this.setDimensions(w, h);

        this.#targetOffX = x + h / 2;
        this.#targetOnX = x + w - h / 2;
        this.#switchX = this.#targetOffX;
    } 
   
    update() {
        if (this.#state === Toggle.TURNING_ON) {
            this.#switchX += this.#speed;
            if (this.#switchX >= this.#targetOnX) {
                this.#switchX = this.#targetOnX; 
                this.#state = Toggle.ON;        
                this.#speed = 0; 
            }               
        } 
        else if (this.#state === Toggle.TURNING_OFF) {
            this.#switchX += this.#speed;
            if (this.#switchX <= this.#targetOffX) {
                this.#switchX = this.#targetOffX;
                this.#state = Toggle.OFF;        
                this.#speed = 0;                 
            }
        }
    }

    isOn() {
        return this.#state === Toggle.ON || this.#state === Toggle.TURNING_ON;
    }

    flip(mx, my) {
        if (this.containsPoint(mx, my)) {
            
            if (this.#state === Toggle.OFF) {
                this.#state = Toggle.TURNING_ON;
                let distance = this.#targetOnX - this.#targetOffX;
                this.#speed = distance / this.#duration;
            } else if (this.#state === Toggle.ON) {
                this.#state = Toggle.TURNING_OFF;
                let distance = this.#targetOffX - this.#targetOnX;
                this.#speed = distance / this.#duration;
            }
        }
    }

    draw() {
        push();
        rectMode(CORNER);
        noStroke();

        fill(this.isOn() ? color(46, 204, 113) : 200);
        rect(this.getX(), this.getY(), this.getWidth(), this.getHeight(), this.getHeight());
        fill(255);
        ellipseMode(CENTER);
        ellipse(this.#switchX, this.getY() + this.getHeight() / 2, this.getHeight() * 0.8);
        pop();
    }
}