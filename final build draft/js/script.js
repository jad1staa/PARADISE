/**
 * PARADISE: A Living Garden
 * Jad Nami
 * 
 * An interactive garden where users can grow
 * their own tropical ecosystem.
 * 
 * CART 253 FINAL PROJECT
 */

// The concept: An interactive digital garden where users can 
// create and cultivate their own little tropical ecosystem.

// The experience should feel peaceful, playful and exploratory. 
// Rather than giving users a fixed garden, 
// we let them create something unique through interaction.

// Our core features:
// 1. Plant: Click anywhere to grow a flower.
// 2. Variation: Every flower has randomized characteristics.
// 3. Growth: Flowers gradually grow and develop.
// 4. Movement: Plants gently sway.
// 5. Environment: Different conditions, such as sunlight and rain, affect the garden.
// 6. Reset: Let users start a new garden.


"use strict";

let flowers = [];
let stars = [];


// Day and night cycle
const cycleDuration = 120000; // 2 minutes in milliseconds
let cycleTime = 0;

// Sky colours
const nightTop = "#020807";
const nightBottom = "#071b19";
const dayTop = "#79b9d0";
const dayBottom = "#e9c99b";


const flowerColours = [
  "#ff7eb6",
  "#ffb45e",
  "#d69cff",
  "#ff6f61",
  "#ffe680",
  "#80e0c0"
];

function setup() {
  createCanvas(900, 600);
  angleMode(RADIANS);
  textAlign(CENTER, CENTER);

  // Create stars
  for (let i = 0; i < 100; i++) {
    stars.push({
      x: random(width),
      y: random(330),
      size: random(1, 3)
    });
  }

  // Add a few flowers to start the garden
  plantFlower(180, 500);
  plantFlower(330, 470);
  plantFlower(680, 490);
  plantFlower(790, 510);
}

function draw() {
  updateCycle();
  drawSky();
  drawCelestialBody();
  drawStars();
  drawLandscape();
  updateGarden();
  drawGarden();
  drawInterface();
}


// Update the day and night cycle
function updateCycle() {
  cycleTime = millis() % cycleDuration / 1000;
}

// Draw a sky that smoothly transitions between day and night
function drawSky() {
  let skyTop;
  let skyBottom;

  let nightTopColour = color(nightTop);
  let nightBottomColour = color(nightBottom);
  let dayTopColour = color(dayTop);
  let dayBottomColour = color(dayBottom);

  // Sunrise: 0–10 seconds
  if (cycleTime < 10) {
    let progress = cycleTime / 10;
    skyTop = lerpColor(nightTopColour, dayTopColour, progress);
    skyBottom = lerpColor(nightBottomColour, dayBottomColour, progress);
  }

  // Daytime: 10–50 seconds
  else if (cycleTime < 50) {
    skyTop = dayTopColour;
    skyBottom = dayBottomColour;
  }

  // Sunset: 50–60 seconds
  else if (cycleTime < 60) {
    let progress = (cycleTime - 50) / 10;
    skyTop = lerpColor(dayTopColour, nightTopColour, progress);
    skyBottom = lerpColor(dayBottomColour, nightBottomColour, progress);
  }

  // Moonrise and nighttime: 60–110 seconds
  else if (cycleTime < 110) {
    skyTop = nightTopColour;
    skyBottom = nightBottomColour;
  }

  // Moonset: 110–120 seconds
  else {
    skyTop = nightTopColour;
    skyBottom = nightBottomColour;
  }

  // Draw the vertical sky gradient
  noStroke();

  for (let y = 0; y < height; y += 4) {
    let progress = y / height;
    let skyColour = lerpColor(skyTop, skyBottom, progress);

    fill(skyColour);
    rect(0, y, width, 4);
  }
}

// Draw the sun or moon moving through the sky
function drawCelestialBody() {
  let x;
  let y;
  let isSun = false;
  let visible = true;

  // Sunrise
  if (cycleTime < 10) {
    isSun = true;
    x = 180;
    y = map(cycleTime, 0, 10, height + 40, 105);
  }

  // Daytime
  else if (cycleTime < 50) {
    isSun = true;
    x = 180;
    y = 105;
  }

  // Sunset
  else if (cycleTime < 60) {
    isSun = true;
    x = 180;
    y = map(cycleTime, 50, 60, 105, height + 40);
  }

  // Moonrise
  else if (cycleTime < 70) {
    x = 735;
    y = map(cycleTime, 60, 70, height + 40, 105);
  }

  // Nighttime
  else if (cycleTime < 110) {
    x = 735;
    y = 105;
  }

  // Moonset
  else {
    x = 735;
    y = map(cycleTime, 110, 120, 105, height + 40);
  }

  if (isSun) {
    // Sun glow
    noStroke();
    fill(255, 220, 150, 35);
    circle(x, y, 125);

    fill("#ffe6a3");
    circle(x, y, 75);
  } else {
    // Moon glow
    noStroke();
    fill(245, 232, 184, 18);
    circle(x, y, 115);

    fill("#f5e8b8");
    circle(x, y, 75);
  }
}

// Draw stars only during nighttime
function drawStars() {
  if (cycleTime >= 10 && cycleTime < 50) {
    return;
  }

  if (cycleTime >= 0 && cycleTime < 10) {
    return;
  }

  if (cycleTime >= 50 && cycleTime < 60) {
    return;
  }

  noStroke();
  fill("#e8e5c9");

  for (let star of stars) {
    let twinkle = sin(frameCount * 0.04 + star.x) * 0.5 + 0.5;
    circle(star.x, star.y, star.size * twinkle);
  }
}


const moonlitTop = "#183a38";
const moonlitBottom = "#25483c";

// Draw a sky that smoothly transitions between day and night
function drawSky() {
  let skyTop;
  let skyBottom;

  let darkTop = color(nightTop);
  let darkBottom = color(nightBottom);
  let lightTop = color(dayTop);
  let lightBottom = color(dayBottom);
  let moonTop = color(moonlitTop);
  let moonBottom = color(moonlitBottom);

  // Sunrise
  if (cycleTime < 10) {
    let progress = cycleTime / 10;
    skyTop = lerpColor(darkTop, lightTop, progress);
    skyBottom = lerpColor(darkBottom, lightBottom, progress);
  }

  // Daytime
  else if (cycleTime < 50) {
    skyTop = lightTop;
    skyBottom = lightBottom;
  }

  // Sunset
  else if (cycleTime < 60) {
    let progress = (cycleTime - 50) / 10;
    skyTop = lerpColor(lightTop, darkTop, progress);
    skyBottom = lerpColor(lightBottom, darkBottom, progress);
  }

  // Moonrise
  else if (cycleTime < 70) {
    let progress = (cycleTime - 60) / 10;
    skyTop = lerpColor(darkTop, moonTop, progress);
    skyBottom = lerpColor(darkBottom, moonBottom, progress);
  }

  // Moonlit nighttime
  else if (cycleTime < 110) {
    skyTop = moonTop;
    skyBottom = moonBottom;
  }

  // Moonset
  else {
    let progress = (cycleTime - 110) / 10;
    skyTop = lerpColor(moonTop, darkTop, progress);
    skyBottom = lerpColor(moonBottom, darkBottom, progress);
  }

  // Draw the vertical sky gradient
  noStroke();

  for (let y = 0; y < height; y += 4) {
    let progress = y / height;
    let skyColour = lerpColor(skyTop, skyBottom, progress);

    fill(skyColour);
    rect(0, y, width, 4);
  }
}


// Draw distant tropical landscape
function drawLandscape() {
  noStroke();

  fill("#102d27");
  ellipse(170, 430, 500, 230);
  ellipse(700, 420, 600, 250);

  fill("#12382d");
  rect(0, 440, width, 160);

  // Distant palm silhouettes
  drawPalm(70, 440, 0.8);
  drawPalm(840, 440, 1);
}

function drawPalm(x, y, s) {
  push();
  translate(x, y);
  scale(s);

  stroke("#091f1b");
  strokeWeight(9);
  line(0, 0, 10, -150);

  strokeWeight(5);
  for (let i = 0; i < 6; i++) {
    let angle = map(i, 0, 5, PI, TWO_PI);
    let endX = cos(angle) * 65;
    let endY = sin(angle) * 55 - 145;
    line(10, -150, 10 + endX, endY);
  }

  pop();
}

// Create a flower with randomized properties PART IM MOST PROUD OF!!!
function plantFlower(x, y) {
  let flower = {
    x: x,
    y: y,
    size: random(35, 65),
    petals: floor(random(5, 10)),
    colour: random(flowerColours),
    growth: 0,
    speed: random(0.003, 0.009),
    sway: random(0.02, 0.05),
    phase: random(TWO_PI)
  };

  flowers.push(flower);
}

// Update every flower
function updateGarden() {
  for (let flower of flowers) {
    if (flower.growth < 1) {
      flower.growth += flower.speed;
      flower.growth = min(flower.growth, 1);
    }
  }
}

// Draw every flower
function drawGarden() {
  for (let flower of flowers) {
    drawFlower(
      flower.x,
      flower.y,
      flower.size,
      flower.colour,
      flower.petals,
      flower.growth,
      flower.phase,
      flower.sway
    );
  }
}

// Draw one individual flower
function drawFlower(x, y, size, colour, petals, growth, phase, sway) {
  push();
  translate(x, y);

  let stemLength = size * 2.2 * growth;
  let movement = sin(frameCount * sway + phase) * 5 * growth;

  // Stem
  stroke("#6dbb78");
  strokeWeight(3);
  noFill();
  bezier(0, 0, movement, -stemLength * 0.3,
         -movement, -stemLength * 0.7, movement, -stemLength);

  // Leaves
  noStroke();
  fill("#39865a");
  ellipse(-10, -stemLength * 0.45, 22 * growth, 10 * growth);
  ellipse(12, -stemLength * 0.7, 22 * growth, 10 * growth);

  // Flower head
  translate(movement, -stemLength);

  // Glow
  noStroke();
  fill(255, 220, 180, 25);
  circle(0, 0, size * 1.8 * growth);

  // Petals
  fill(colour);
  for (let i = 0; i < petals; i++) {
    let angle = TWO_PI / petals * i;
    push();
    rotate(angle + sin(frameCount * 0.02 + phase) * 0.04);
    ellipse(0, -size * 0.3 * growth,
            size * 0.28 * growth, size * 0.55 * growth);
    pop();
  }

  // Centre
  fill("#ffe7a0");
  circle(0, 0, size * 0.25 * growth);

  pop();
}

// Click to plant a flower
function mousePressed() {
  if (mouseY > 300 && mouseY < height - 35) {
    plantFlower(mouseX, mouseY);
  }
}

// Keyboard controls
function keyPressed() {
  if (key === "r" || key === "R") {
    flowers = [];
  }
}

// Interface text
function drawInterface() {
  noStroke();

  fill("#f4e8c5");
  textFont("Georgia");
  textSize(38);
  text("PARADISE", width / 2, 45);

  fill("#a8c4a0");
  textFont("Arial");
  textSize(12);
  text("A LIVING TROPICAL GARDEN", width / 2, 76);

  fill("#d0dfbd");
  textSize(13);
  text("CLICK TO GROW YOUR GARDEN", width / 2, 565);

  fill("#789b83");
  textSize(11);
  text("R — RESET GARDEN", width / 2, 585);
}