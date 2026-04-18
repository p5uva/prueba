let img;

function preload() {
  img = loadImage("assets/Locomotora.png"); 
}

function setup() {
  createCanvas(600, 400);
}

function draw() {
  // Cielo
  background(135, 206, 235);

  // Línea de horizonte 
  strokeWeight(2);
  line(0, height/4, width, height/4);

  // Suelo
  noStroke();
  fill(34, 139, 34);
  rect(0, height/4, width, height - height/4);

  // Tren 
  image(img, 200, height/4 + 50, 120, 120);
}
