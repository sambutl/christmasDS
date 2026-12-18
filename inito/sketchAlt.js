let img, img2, backImg;
let slider;
let saveRequested = false;

async function setup() {
  const cnv = createCanvas(windowWidth, windowHeight, WEBGL);
  cnv.parent('sketch');
  angleMode(DEGREES);

  slider = document.getElementById('open');
  document.getElementById('save').addEventListener('click', () => {
    saveRequested = true;
  });

  img = await loadImage('/assets/card_front_HD.png');
  img2 = await loadImage('/assets/card_in_alt.png');
  backImg = await loadImage('/assets/card_back.png');
}

function draw() {
  background(240);
  noStroke();
  orbitControl();
  const z = Number(slider.value);
  scale(min(width, height) / 900); 

  // back
  push();
  fill(255);
  box(300, 400, 2);

  translate(0, 0, 1.5);
  texture(img2);
  plane(300, 400);

  translate(0, 0, -3);
  rotateY(180);
  texture(backImg);
  plane(300, 400);
  pop();

  // front
  push();
  ambientLight(150);
  directionalLight(255, 255, 255, -0.5, 0.5, -1);
  translate(-150, 0, 1);
  rotateY(-z);
  translate(150, 0, 1);
  fill(255);
  box(300, 400, 2);

  noLights();
  translate(0, 0, 1.2);
  texture(img);
  plane(300, 400);
  pop();

  if (saveRequested) {
    saveRequested = false;
    saveCanvas('card', 'png');
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}