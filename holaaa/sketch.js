let video;
let density = "0123456789";

function setup() {
  createCanvas(windowWidth, windowHeight);

  video = createCapture(VIDEO);
  video.size(160, 120);
  video.hide();

  textSize(16);
  textFont("monospace");
  noStroke();
}

function draw() {
  background(0);

  translate(width, 0);
  scale(-1, 1);

  video.loadPixels();
  if (video.pixels.length === 0) return;

  let w = video.width;
  let h = video.height;

  let scaleX = width / w;
  let scaleY = height / h;

  let step = 1;

  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {

      let index = (x + y * w) * 4;

      let r = video.pixels[index];
      let g = video.pixels[index + 1];
      let b = video.pixels[index + 2];

      let bright = (r + g + b) / 3;
      bright = pow(bright / 255, 1.6) * 255;

      let charIndex = floor(
        map(bright, 0, 255, density.length - 1, 0)
      );

      let c = density.charAt(charIndex);

      fill(bright);

      text(c, x * scaleX, y * scaleY);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}