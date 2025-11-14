let timer;
let seconds = 0;
let running = false;

function updateDisplay() {
  let hrs = Math.floor(seconds / 3600);
  let mins = Math.floor((seconds % 3600) / 60);
  let secs = seconds % 60;

  document.getElementById("display").innerText =
    `${hrs.toString().padStart(2, '0')}:` +
    `${mins.toString().padStart(2, '0')}:` +
    `${secs.toString().padStart(2, '0')}`;
}

document.getElementById("start").onclick = function () {
  if (!running) {
    running = true;
    timer = setInterval(() => {
      seconds++;
      updateDisplay();
    }, 1000);
  }
};

document.getElementById("stop").onclick = function () {
  running = false;
  clearInterval(timer);
};

document.getElementById("reset").onclick = function () {
  running = false;
  clearInterval(timer);
  seconds = 0;
  updateDisplay();
};
