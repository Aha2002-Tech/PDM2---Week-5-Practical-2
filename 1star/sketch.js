let strokeToggle;
let fillToggle;

function setup() {
    createCanvas(400, 400);
    
    strokeToggle = new Checkbox(20, 20, 20, "Show Stroke");
    fillToggle = new Checkbox(20, 50, 20, "Show Fill");
    
}

function draw() {
    background(255);

    
    strokeToggle.update(mouseX, mouseY);
    fillToggle.update(mouseX, mouseY);

   
    strokeToggle.draw();
    fillToggle.draw();

    
    if (fillToggle.isChecked()) {
        fill(100, 200, 255);
    } else {
        noFill();
    }

    if (strokeToggle.isChecked()) {
        stroke(0);
        strokeWeight(2);
    } else {
        noStroke();
    }

    ellipse(200, 200, 100, 100);
     ellipse(200, 200, 100, 100);
      ellipse(200, 200, 100, 100);
}

function mousePressed() {
    
    strokeToggle.toggle(mouseX, mouseY);
    fillToggle.toggle(mouseX, mouseY);
}