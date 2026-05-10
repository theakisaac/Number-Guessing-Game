let minNum = 90;
let maxNum = 100;
let result = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

const btn = document.querySelector(".btn");
const message = document.querySelector(".message");
let attempts = 0;
btn.addEventListener("click", (e) => {
  e.preventDefault();
  guessGame();
});

function guessGame() {
  let guess;

  let running = true;

  const inputNumber = Number(document.getElementById("inputNumber").value);

  if (inputNumber === 0 || !inputNumber) {
    message.textContent = `Enter number between ${minNum} and ${maxNum}`;
    return;
  }

  if (inputNumber < minNum || inputNumber > maxNum) {
    message.textContent = `You can only enter number between ${minNum} and ${maxNum}`;
    return;
  }

  attempts++;
  if (inputNumber < result) {
    message.textContent =
      "❌ Try Again! The number you guessed is lower than the result.";
    return;
  }

  if (inputNumber > result) {
    message.textContent =
      "❌ Try Again! The number you guessed is greater than the result.";
    return;
  }

  if (inputNumber === result) {
    message.textContent = `✅ CORRECT. The number you guessed is exactly the result. You made ${attempts} attempts`;
    resetGame();
  }
}

function resetGame() {
  const playAgain = confirm("You won! Are you playing again?");

  if (playAgain) {
    attempts = 0;
    result = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
    document.getElementById("inputNumber").value = "";

    message.textContent = "";
  }
}
