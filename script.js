const textEl = document.getElementById("text");
const speedEl = document.getElementById("speed");
const speedValueEl = document.getElementById("speedValue");

let speed = 300 / speedEl.value;
const text = "Hello World";
let characterId = 1;
let isRunning = true;

writeText();
updateSpeedDisplay();

function writeText() {
  if (!isRunning) return;

  textEl.textContent = text.slice(0, characterId);
  characterId++;

  if (characterId > text.length) {
    characterId = 1;
  }

  setTimeout(writeText, speed);
}

speedEl.addEventListener("input", (e) => {
  speed = 300 / e.target.value;
  updateSpeedDisplay();
});

function updateSpeedDisplay() {
  speedValueEl.textContent = `${speedEl.value}x`;
}
