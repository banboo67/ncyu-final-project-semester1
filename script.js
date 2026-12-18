let cat = document.getElementById("cat");
let speedInput = document.getElementById("speed");

let angle = 0;           
let isSpinning = false;  

function startSpin() {
  isSpinning = true;
}

function stopSpin() {
  isSpinning = false;
}

function spin() {
  if (isSpinning) {
    let speed = Number(speedInput.value);
    angle = angle + speed;
    
    cat.style.transform = `perspective(500px) rotateY(${angle}deg)`;
    
    cat.style.filter = `hue-rotate(${angle}deg)`;
  }
  requestAnimationFrame(spin);
}

spin();
