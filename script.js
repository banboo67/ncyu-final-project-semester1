let cat = document.getElementById("cat");
let speedInput = document.getElementById("speed");

let angle = 0;           // 目前的角度
let isSpinning = false;  // 開關：一開始不轉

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
    
    // 3D 水平旋轉
    cat.style.transform = `perspective(500px) rotateY(${angle}deg)`;
    
    // 彩虹變色特效
    cat.style.filter = `hue-rotate(${angle}deg)`;
  }
  requestAnimationFrame(spin);
}

spin();