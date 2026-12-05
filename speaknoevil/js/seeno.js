
let canvas;
let xPos = 0;
let yPos = 0;
let easing = 0.3;
const hitbox = document.querySelector("#fuckYou")
const eraseButt = document.querySelector("#erase-butt")

function setup(){
    canvas = createCanvas(windowWidth, windowHeight);
    canvas.position(0,0);
    canvas.style("z-index", -2);
    background(171, 109, 97)

}

function windowResized(){
    resizeCanvas(windowWidth, windowHeight);
}


function mouseDragged() {
    console.log('sending: ' + mouseX + ',' + mouseY);
    xPos = xPos + ((mouseX - xPos) * easing);
    yPos = yPos + ((mouseY - yPos) * easing); 
    noStroke();
    fill(104, 21, 21);
    ellipse(mouseX, mouseY, 15, 15);

}

function draw() {
}

hitbox.addEventListener("click", () =>{
    eraseButt.removeAttribute("hidden");
})

eraseButt.addEventListener("click", () => {
    clear();
})