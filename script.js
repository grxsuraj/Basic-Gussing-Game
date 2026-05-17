let randomNumber;
let maxNumber;
let attempts = 0;

// Called when user clicks START GAME
function startGame() {
    maxNumber = parseInt(document.getElementById('max-input').value);

    // Validate input
    if (!maxNumber || maxNumber < 1) {
        let input = document.getElementById('max-input');
        input.focus();
        input.style.borderColor = 'var(--accent2)';
        return;
    }

    // Generate random number between 1 and maxNumber
    randomNumber = Math.floor(Math.random() * maxNumber) + 1;
    attempts = 0;

    // Reset UI
    document.getElementById('range-label').textContent = `Range: 1 – ${maxNumber}`;
    document.getElementById('attempt-num').textContent = '0';
    document.getElementById('history').innerHTML = '';
    document.getElementById('feedback').className = 'feedback';
    document.getElementById('feedback').innerHTML = '<span>Enter your first guess below...</span>';

    showScreen('game-screen');
    document.getElementById('guess-input').value = '';
    document.getElementById('guess-input').focus();
}

// Called when user clicks GUESS button (or presses Enter)
function submitGuess() {
    const guessInput = document.getElementById('guess-input');
    const guess = parseInt(guessInput.value);

    // Validate input
    if (isNaN(guess)) {
        guessInput.style.borderColor = 'var(--accent2)';
        setTimeout(() => guessInput.style.borderColor = '', 500);
        return;
    }

    guessInput.style.borderColor = '';
    attempts++;
    document.getElementById('attempt-num').textContent = attempts;

    const feedback = document.getElementById('feedback');
    const history = document.getElementById('history');

    if (guess === randomNumber) {
        // Correct guess → show win screen
        showResult(true, guess);

    } else if (guess < randomNumber) {
        // Too low → go higher
        feedback.className = 'feedback higher';
        feedback.innerHTML = '<span>↑</span><span>Go HIGHER! Your guess is too low.</span>';
        addChip(history, guess, 'low');

    } else {
        // Too high → go lower
        feedback.className = 'feedback lower';
        feedback.innerHTML = '<span>↓</span><span>Go LOWER! Your guess is too high.</span>';
        addChip(history, guess, 'high');
    }

    guessInput.value = '';
    guessInput.focus();
}

// Adds a small chip to the history row
function addChip(container, num, type) {
    const chip = document.createElement('span');
    chip.className = `history-chip ${type}`;
    chip.textContent = num;
    container.appendChild(chip);
}

// Called when user clicks QUIT GAME
function quitGame() {
    showResult(false, null);
}

// Shows the result screen with win or quit message
function showResult(won, guess) {
    const icon = document.getElementById('result-icon');
    const title = document.getElementById('result-title');
    const desc = document.getElementById('result-desc');

    if (won) {
        icon.textContent = '🎯';
        title.className = 'result-title win';
        title.textContent = 'CORRECT!';
        desc.innerHTML = `You guessed <strong>${guess}</strong> in <strong>${attempts}</strong> attempt${attempts !== 1 ? 's' : ''}.<br>The number was <strong>${randomNumber}</strong>.`;
    } else {
        icon.textContent = '👋';
        title.className = 'result-title quit';
        title.textContent = 'QUIT';
        desc.innerHTML = `You quit after <strong>${attempts}</strong> attempt${attempts !== 1 ? 's' : ''}.<br>The answer was <strong>${randomNumber}</strong>.`;
    }

    showScreen('result-screen');
}

// Resets everything back to setup screen
function resetGame() {
    document.getElementById('max-input').value = '';
    showScreen('setup-screen');
}

// Hides all screens, shows only the one with the given id
function showScreen(id) {
    document.querySelectorAll('#setup-screen, #game-screen, #result-screen')
        .forEach(el => el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}