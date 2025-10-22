// =====================================
// Flashcard Quiz — Full Solution (Base Features Only)
// =====================================

// STEP 1: Review Starter Code
// No JavaScript required for this step.
// Open index.html in the browser.
// Confirm you see the landing page and Start button.


// =====================================
// STEP 2: Set Up State for Common Game Features
// =====================================

// Copy the global questions into your own array
// so you don't change the original data by accident
let deck = [...questions];

// Track quiz progress
let currentIndex = 0;       // which question you're on
let score = 0;              // number correct
let isGameOver = false;     // flag for end of game
let selectedOption = null;  // the last choice the player clicked


// =====================================
// STEP 3: Populate render() Stub with Comments
// =====================================

// A central render function will decide
// what the player should see at each stage
function render() {
    // TODO: If game has not started → show landing
    // TODO: If game is running → show question view
    // TODO: If game is over → show final score
}


// =====================================
// STEP 4: Add startGame() Function
// =====================================

// Get landing and game board elements from the page
const landing = document.getElementById("landing");
const gameBoard = document.getElementById("game");

function startGame() {
    // Reset state values
    currentIndex = 0;
    score = 0;
    isGameOver = false;
    selectedOption = null;

    // Hide the landing page
    landing.classList.add("hidden");

    // Show the game board
    gameBoard.classList.remove("hidden");

    // Show the first question
    render();
}

// When Start Game is clicked, run startGame
document.getElementById("start-btn").addEventListener("click", startGame);


// =====================================
// STEP 5: Build Logic for User Choices
// =====================================

// Get the three option buttons
const answerButtons = document.querySelectorAll(".answer");

// Add a click event to each button
for (let i = 0; i < answerButtons.length; i++) {
    let btn = answerButtons[i];

    btn.addEventListener("click", function () {
        // Save which option was clicked
        selectedOption = i;

        // Remove highlight from all buttons
        for (let j = 0; j < answerButtons.length; j++) {
            answerButtons[j].classList.remove("active");
        }

        // Highlight the button that was clicked
        btn.classList.add("active");
    });
}


// =====================================
// STEP 6: Submit Answer and Check for Game Over
// =====================================

// Grab the submit button and feedback area
const submitBtn = document.getElementById("submit-btn");
const feedback = document.getElementById("feedback");

// When Submit Answer is clicked, check the answer
submitBtn.addEventListener("click", function () {
    // If player hasn't picked anything yet
    if (selectedOption === null) {
        feedback.textContent = "Please choose an option first.";
        return;
    }

    // Get the current question
    const question = deck[currentIndex];
    // Find the correct answer's index in options
    const correctIndex = question.options.indexOf(question.answer);

    // Compare player's choice to correct answer
    if (selectedOption === correctIndex) {
        score++;
        feedback.textContent = "Correct!";
    } else {
        feedback.textContent = "Incorrect! The answer was " + question.answer;
    }

    // Check if this was the last question
    const lastQuestion = currentIndex >= deck.length - 1;
    if (lastQuestion) {
        isGameOver = true;
        render(); // Go to game over screen
    } else {
        // Move to next question
        currentIndex++;
        selectedOption = null;
        render();
    }
});


// =====================================
// STEP 7: Change Question and Render New Card
// =====================================

// Get the question text element
const questionText = document.getElementById("question");

function populateCard() {
    const question = deck[currentIndex];

    // Show the question text
    questionText.textContent = question.question;

    // Fill the option buttons with answers
    for (let i = 0; i < answerButtons.length; i++) {
        answerButtons[i].textContent = question.options[i];
        answerButtons[i].classList.remove("active");
    }

    // Clear any old selection and feedback
    selectedOption = null;
    feedback.textContent = "";
}

// Update render to use populateCard during game play
function render() {
    if (isGameOver) {
        renderGameOver();
    } else {
        populateCard();
    }
}


// =====================================
// STEP 8: Implement Game Over Sequence
// =====================================

function renderGameOver() {
    // Replace question text with "Game Over"
    questionText.textContent = "Game Over!";

    // Show final score
    feedback.textContent = "Final Score: " + score + " / " + deck.length;

    // Create a replay button
    const replayBtn = document.createElement("button");
    replayBtn.textContent = "Play Again";

    // When clicked, reset the game
    replayBtn.addEventListener("click", startGame);

    // Add the button to the game board
    gameBoard.appendChild(replayBtn);
}
