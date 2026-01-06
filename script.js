let startTime = 0;
let intervalId;
let running = false;

const display = document.getElementById("display");
const hand = document.getElementById("hand");
const startStopBtn = document.getElementById("startStopBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapList = document.getElementById("lapList");
const buttonContainer = document.getElementById("buttonContainer");

function formatTime(ms) {
  const date = new Date(ms);
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");
  const seconds = String(date.getUTCSeconds()).padStart(2, "0");
  const centiseconds = String(Math.floor(date.getUTCMilliseconds() / 10)).padStart(2, "0");
  return `${minutes}:${seconds}:${centiseconds}`;
}

function updateDisplay() {
  const elapsed = Date.now() - startTime;
  display.textContent = formatTime(elapsed);

  const angle = (elapsed % 60000) / 1000 * 6;
  hand.style.transform = `translateX(-50%) rotate(${angle}deg)`;
}

function toggleStartStop() {
  if (!running) {
    startTime = Date.now() - (window.elapsed || 0);
    intervalId = setInterval(updateDisplay, 10);
    running = true;
    startStopBtn.innerHTML = '<i class="fas fa-pause"></i>';
    buttonContainer.classList.add("show-controls");
  } else {
    clearInterval(intervalId);
    window.elapsed = Date.now() - startTime;
    running = false;
    startStopBtn.innerHTML = '<i class="fas fa-play"></i>';
  }
}

function recordLap() {
  if (!running) return;
  const lapTime = formatTime(Date.now() - startTime);
  const li = document.createElement("li");
  li.textContent = lapTime;
  lapList.prepend(li);
}

function reset() {
  clearInterval(intervalId);
  display.textContent = "00:00:00";
  hand.style.transform = "translateX(-50%) rotate(0deg)";
  startStopBtn.innerHTML = '<i class="fas fa-play"></i>';
  lapList.innerHTML = "";
  running = false;
  window.elapsed = 0;
  buttonContainer.classList.remove("show-controls");
}

startStopBtn.addEventListener("click", toggleStartStop);
lapBtn.addEventListener("click", recordLap);
resetBtn.addEventListener("click", reset);
