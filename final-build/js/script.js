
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
// 6. Decay: Flowers gradually fade away over time.
// 7. Reset: Let users start a new garden.

"use strict";

let flowers = [];
let stars = [];


// WEATHER SYSTEM
let rainDrops = [];
let strongSun = false;
let raining = false;
let weatherCycle = 0;

// Random weather schedule
let weatherBlock = -1;
let sunnyCycle = -1;
let rainyCycle = -1;


// DAY AND NIGHT CYCLE
const cycleDuration = 60000; // 1 minute in milliseconds
let cycleTime = 0;

// Sky colours
const nightTop = "#020807";
const nightBottom = "#020807";

const dayTop = "#45b9e8";
const dayBottom = "#45b9e8";


// FLOWER COLOURS

const flowerColours = [
  "#ff7eb6",
  "#ffb45e",
  "#d69cff",
  "#ff6f61",
  "#ffe680",
  "#80e0c0"
];


// SETUP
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

  // Create raindrops
  for (let i = 0; i < 120; i++) {
    rainDrops.push({
      x: random(width),
      y: random(-height, 0),
      length: random(8, 16),
      speed: random(5, 9)
    });
  }

  // Add a few flowers to start the garden
  plantFlower(180, 500);
  plantFlower(330, 470);
  plantFlower(680, 490);
  plantFlower(790, 510);
}


// MAIN DRAW LOOP
function draw() {
  updateCycle();
  updateWeather();

  drawSky();
  drawCelestialBody();
  drawStars();
  drawLandscape();

  updateGarden();
  drawGarden();

  drawWeather();
  drawInterface();
}


// DAY AND NIGHT & WEATHER FUNCTIONS

// Update the day and night cycle
function updateCycle() {
  cycleTime = millis() % cycleDuration / 1000;
}


// Update the weather throughout the cycles
function updateWeather() {

  // Determine which day/night cycle we're in
  weatherCycle = floor(millis() / cycleDuration);

  // Divide time into blocks of four cycles
  let currentBlock = floor(weatherCycle / 4);

  // Generate a new random schedule every four cycles
  if (currentBlock !== weatherBlock) {

    weatherBlock = currentBlock;

    let blockStart = weatherBlock * 4;

    // Independently choose one random sunny day
    sunnyCycle = blockStart + floor(random(4));

    // Independently choose one random rainy night
    rainyCycle = blockStart + floor(random(4));
  }

  // Strong sunlight during the chosen day (15 seconds)
  strongSun = weatherCycle === sunnyCycle &&
              cycleTime >= 5 &&
              cycleTime < 20;

  // Rain during the chosen night (15 seconds)
  raining = weatherCycle === rainyCycle &&
            cycleTime >= 35 &&
            cycleTime < 50;

  // Update raindrop positions
  if (raining) {
    for (let drop of rainDrops) {
      drop.y += drop.speed;

      // Reset drops when they reach the bottom
      if (drop.y > height) {
        drop.y = random(-100, -10);
        drop.x = random(width);
      }
    }
  }
}


// Draw the weather effects
function drawWeather() {

  if (raining) {

    stroke(160, 200, 210, 100);
    strokeWeight(1.5);

    for (let drop of rainDrops) {
      line(
        drop.x,
        drop.y,
        drop.x - 3,
        drop.y + drop.length
      );
    }
  }
}


// Draw the sky throughout the day and night cycle
function drawSky() {
  let skyColour;

  let darkColour = color(nightTop);
  let lightColour = color(dayTop);

  // Sunrise: black gradually becomes tropical blue
  if (cycleTime < 5) {
    let progress = cycleTime / 5;
    skyColour = lerpColor(darkColour, lightColour, progress);
  }

  // Daytime: consistent tropical blue
  else if (cycleTime < 25) {
    skyColour = lightColour;
  }

  // Sunset: tropical blue gradually becomes black
  else if (cycleTime < 30) {
    let progress = (cycleTime - 25) / 5;
    skyColour = lerpColor(lightColour, darkColour, progress);
  }

  // Nighttime: consistent black
  else {
    skyColour = darkColour;
  }

  // Draw the sky
  noStroke();
  fill(skyColour);
  rect(0, 0, width, height);
}


// Draw the sun or moon moving through the sky
function drawCelestialBody() {
  let x;
  let y;
  let isSun = false;

  // Sunrise
  if (cycleTime < 5) {
    isSun = true;
    x = 180;
    y = map(cycleTime, 0, 5, height + 40, 105);
  }

  // Daytime
  else if (cycleTime < 25) {
    isSun = true;
    x = 180;
    y = 105;
  }

  // Sunset
  else if (cycleTime < 30) {
    isSun = true;
    x = 180;
    y = map(cycleTime, 25, 30, 105, height + 40);
  }

  // Moonrise
  else if (cycleTime < 35) {
    x = 735;
    y = map(cycleTime, 30, 35, height + 40, 105);
  }

  // Nighttime
  else if (cycleTime < 55) {
    x = 735;
    y = 105;
  }

  // Moonset
  else {
    x = 735;
    y = map(cycleTime, 55, 60, 105, height + 40);
  }

  if (isSun) {
    // Sun glow
    if (strongSun) {

      let rayAlpha = 100;

      // Fade in over 3 seconds
      if (cycleTime < 8) {
        rayAlpha = map(cycleTime, 5, 8, 0, 100);
      }

      // Fade out over 3 seconds
      else if (cycleTime >= 17) {
        rayAlpha = map(cycleTime, 17, 20, 100, 0);
      }

      drawSunRays(x, y, rayAlpha);
    }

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


// Draw pulsing rays around the sun
function drawSunRays(x, y, rayAlpha) {
  push();

  translate(x, y);

  let pulse = sin(frameCount * 0.08) * 8;

  rotate(frameCount * 0.003);

  stroke(255, 220, 150, rayAlpha);
  strokeWeight(3);

  for (let i = 0; i < 12; i++) {
    rotate(TWO_PI / 12);

    line(
      48, 0,
      75 + pulse, 0
    );
  }

  pop();
}


// Draw stars with gradual fading and twinkling
function drawStars() {
  let starAlpha;

  // Fade out during sunrise
  if (cycleTime < 5) {
    starAlpha = map(cycleTime, 0, 5, 255, 0);
  }

  // Invisible during daytime
  else if (cycleTime < 25) {
    starAlpha = 0;
  }

  // Fade in during sunset
  else if (cycleTime < 30) {
    starAlpha = map(cycleTime, 25, 30, 0, 255);
  }

  // Visible throughout the night
  else {
    starAlpha = 255;
  }

  noStroke();

  for (let star of stars) {
    let twinkle = sin(frameCount * 0.04 + star.x) * 0.5 + 0.5;

    fill(232, 229, 201, starAlpha * twinkle);

    circle(
      star.x,
      star.y,
      star.size * (0.7 + twinkle * 0.5)
    );
  }
}


// ORIGINAL LANDSCAPE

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


// Draw a simple palm tree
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


// FLOWER SYSTEM

// Create a flower with randomized properties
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
    phase: random(TWO_PI),

    // Record when the flower was planted
    plantedAt: millis(),
    opacity: 255
  };

  flowers.push(flower);
}


// Update every flower
function updateGarden() {

  // Weather increases flower growth speed
  let growthMultiplier = 1;

  if (strongSun || raining) {
    growthMultiplier = 3;
  }

  // Update each flower
  for (let i = flowers.length - 1; i >= 0; i--) {
    let flower = flowers[i];

    // Flower growth
    if (flower.growth < 1) {
      flower.growth += flower.speed * growthMultiplier;
      flower.growth = min(flower.growth, 1);
    }

    // Calculate how long the flower has existed
    let age = millis() - flower.plantedAt;

    // Begin fading after 120 seconds
    if (age >= 120000) {
      flower.opacity = map(age, 120000, 135000, 255, 0, true);
    }

    // Remove the flower after it has completely faded
    if (age >= 135000) {
      flowers.splice(i, 1);
    }
  }
}


// Draw every flower
function drawGarden() {
  flowers.sort((a, b) => a.y - b.y);
  
  for (let flower of flowers) {
    drawFlower(
      flower.x,
      flower.y,
      flower.size,
      flower.colour,
      flower.petals,
      flower.growth,
      flower.phase,
      flower.sway,
      flower.opacity
    );
  }
}


// Draw one individual flower
function drawFlower(x, y, size, colour, petals, growth, phase, sway, opacity) {
  push();

  // Apply fading to all flower shapes
  drawingContext.save();
  drawingContext.globalAlpha = opacity / 255;

  translate(x, y);

  let stemLength = size * 2.2 * growth;
  let movement = sin(frameCount * sway + phase) * 5 * growth;

  // Stem
  stroke("#6dbb78");
  strokeWeight(3);
  noFill();

  bezier(
    0, 0,
    movement, -stemLength * 0.3,
    -movement, -stemLength * 0.7,
    movement, -stemLength
  );

  // Leaves
  noStroke();
  fill("#39865a");

  ellipse(
    -10, -stemLength * 0.45,
    22 * growth, 10 * growth
  );

  ellipse(
    12, -stemLength * 0.7,
    22 * growth, 10 * growth
  );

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

    rotate(
      angle + sin(frameCount * 0.02 + phase) * 0.04
    );

    ellipse(
      0,
      -size * 0.3 * growth,
      size * 0.28 * growth,
      size * 0.55 * growth
    );

    pop();
  }

  // Centre
  fill("#ffe7a0");
  circle(0, 0, size * 0.25 * growth);

  // Restore drawing transparency
  drawingContext.restore();

  pop();
}


// INTERACTION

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


// INTERFACE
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


//PARADISE FINAL BUILD COMPLETE!!