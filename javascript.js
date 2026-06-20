const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const message = document.getElementById('message');
const attemptsCount = document.getElementById('attemptsCount');
const restartBtn = document.getElementById('restartBtn');

let secretNumber = randomNumber();
let attempts = 0;

function randomNumber() {
    return Math.floor(Math.random() * 100) + 1;
}

function setMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}

function resetInput() {
    guessInput.value = '';
    guessInput.focus();
}

function checkGuess() {
    const userGuess = Number(guessInput.value);

    if (Number.isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        setMessage('❌ Please enter a valid number between 1 and 100.', 'red');
        resetInput();
        return;
    }

    attempts++;
    attemptsCount.textContent = attempts;

    if (userGuess === secretNumber) {
        setMessage(`🎉 Correct! You guessed it in ${attempts} tries!`, 'green');
        guessInput.disabled = true;
        guessBtn.disabled = true;
        restartBtn.classList.remove('hidden');
        return;
    }

    setMessage(
        userGuess > secretNumber ? '😤 high! Try a low number.' : '🥹 low! Try a high number.',
        userGuess > secretNumber ? '#d9534f' : '#f0ad4e'
    );

    resetInput();
}

function resetGame() {
    secretNumber = randomNumber();
    attempts = 0;
    attemptsCount.textContent = '0';
    setMessage('Make your first guess!', '#444');
    guessInput.disabled = false;
    guessBtn.disabled = false;
    restartBtn.classList.add('hidden');
    resetInput();
}

guessBtn.addEventListener('click', checkGuess);
restartBtn.addEventListener('click', resetGame);
guessInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkGuess();
});