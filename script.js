let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    const userGuess = Number(document.getElementById("guessInput").value);
    const message = document.getElementById("message");
    const attemptsDisplay = document.getElementById("attempts");

    if (!userGuess) {
        message.textContent = "⚠️ Please enter a number!";
        return;
    }

    attempts++;

    if (userGuess === randomNumber) {
        message.textContent = `🎉 Correct! The number was ${randomNumber}`;
        message.style.color = "#00ffcc";
    } 
    else if (userGuess < randomNumber) {
        message.textContent = "📉 Too low! Try again.";
        message.style.color = "#ffd700";
    } 
    else {
        message.textContent = "📈 Too high! Try again.";
        message.style.color = "#ff4d4d";
    }

    attemptsDisplay.textContent = `Attempts: ${attempts}`;
}

function resetGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("message").textContent = "";
    document.getElementById("attempts").textContent = "Attempts: 0";
    document.getElementById("guessInput").value = "";
}