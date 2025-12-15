const numbers = [];
for (let i = 1; i <= 90; i++) {
  numbers.push(i);
}

const board = document.getElementById("board");
const drawBtn = document.getElementById("drawBtn");

const drawnNumbers = [];
const cells = [];

for (let i = 0; i < numbers.length; i++) {
  const cell = document.createElement("div");
  cell.className = "cell";
  cell.innerText = numbers[i];
  board.appendChild(cell);
  cells.push(cell);
}

function highlightCell(number) {
  cells[number - 1].classList.add("drawn");
}

function drawNumber() {
  let randomNumber;

  do {
    randomNumber = Math.floor(Math.random() * 90) + 1;
  } while (drawnNumbers.includes(randomNumber));

  drawnNumbers.push(randomNumber);

  highlightCell(randomNumber);
}

drawBtn.addEventListener("click", drawNumber);
