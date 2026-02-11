let state;
let ml;
let currentLabel = "Waiting...";
let currentPercent;

function setup() {
  createCanvas(700, 700);
  

  ml = new MLBridge();
  

  ml.onPrediction((data) => {
    if (data.label) {
      currentLabel = data.label;
      currentPercent = int(data.confidence * 100);
    } else if (data.regression) {

      currentLabel = "";
      for (let key in data.regression) {
        currentLabel += key + ": " + nf(data.regression[key], 1, 2) + "\n";
      }
    }
  });
  
}

function draw() {
  background(127);
  fill(255);
  textSize(14);
  textAlign(CENTER, CENTER);
console.log(currentLabel);
let state = (currentLabel.split('_')[1]);
console.log(state);
fill(0, 40, 132);
stroke(255);
noStroke();
textSize(10);
fill(255);
     if (state == 1) {
 fill(0, 40, 132);
stroke(255);
noStroke();
textSize(10);
fill(255);
    textSize(50);
    text("IMMIGRATION SCREENING", width/2, 50);
    textSize(20);
    text("Flagged for review: Human oversight required", width/2, height/2);
    
} else if (state == 2) {
    background(127);
    fill(0, 40, 132);
stroke(255);
noStroke();
textSize(10);
fill(255);
fill(255);
textSize(20);
    text("Low risk: No further review required", width/2, height/2);
    textSize(50);
    text("IMMIGRATION SCREENING", width/2, 50);
} 
}