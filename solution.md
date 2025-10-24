# Solution Code - Quiz Game

<details>
<summary> Step 1 Solution - Review the Starter Code</summary>
JavaScript – `script.js`

```jsx
// No JavaScript required for this step.
// Open index.html in the browser.
// Confirm you see the landing page and Start button.
```

</details>

<details>
<summary>Step 2 Solution – Set Up State for Common Game Features</summary>

JavaScript – `script.js`

```jsx
// Copy the global questions into your own array
// so you don't change the original data by accident
let deck = [...questions];

// Track quiz progress
let currentIndex = 0;   // which question you're on
let score = 0;          // number correct
let isGameOver = false; // flag for end of game
let selectedOption = null; // the last choice the player clicked
```
</details>  
<details>
<summary>Step 3 Solution – Populate the render() Stub</summary>
JavaScript – `script.js`

```jsx
// A central render function will decide
// what the player should see at each stage
function render() {
  // TODO: If game has not started → show landing
  // TODO: If game is running → show question view
  // TODO: If game is over → show final score
}
```
</details>  

<details>

<summary> Step 4 Solution – Add the startGame() Function</summary>
JavaScript – `script.js`

```jsx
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
```
</details>   


<details>

<summary> Step 5 Solution – Build Logic for User Choices</summary>
JavaScript – `script.js`

```jsx
// Get the three option buttons
const answerButtons = document.querySelectorAll(".answer");

// Add a click event to each button
for (let i = 0; i < answerButtons.length; i++) {
  let btn = answerButtons[i];

  btn.addEventListener("click", function() {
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
```
</details>   


<details>

<summary> Step 6 Solution – Submit Answer and Check for Game Over</summary>
JavaScript – `script.js`

```jsx
// Grab the submit button and feedback area
const submitBtn = document.getElementById("submit-btn");
const feedback = document.getElementById("feedback");

// When Submit Answer is clicked, check the answer
submitBtn.addEventListener("click", function() {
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
```
</details>   


<details>

<summary> Step 7 Solution – Change the Question and Render a New Card</summary>
JavaScript – `script.js`

```jsx
// Get the question text element
const questionText = document.getElementById("question");

const totalSpan = document.getElementById("total");
const scoreSpan = document.getElementById("score");
const remainingSpan = document.getElementById("remaining");

function populateCard() {
  const question = deck[currentIndex];

  // Show the question text
  questionText.textContent = question.question;
  
  // Update Status UI
  totalSpan.textContent = deck.length;
	scoreSpan.textContent = score;
	remainingSpan.textContent = deck.length - currentIndex;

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
```
</details>   


<details>

<summary> Step 8 Solution – Implement the Game Over Sequence</summary>

JavaScript – `script.js`

```jsx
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
```
</details>   


<details>
<summary>Final Solution</summary>

HTML – `index.html`

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flashcard Flip Quiz</title>
    <link rel="stylesheet" href="theme.css">
    <link rel="stylesheet" href="styles.css">
    <script src="questions.js" defer></script>
    <script src="app.js" defer></script>
</head>

<body>
    <!-- Landing Screen -->
    <div id="landing">
        <h1>Flashcard Quiz</h1>
        <p>Test your knowledge with a set of multiple-choice questions. Click Start to begin!</p>
        <button id="start-btn">Start Game</button>
    </div>

    <!-- Game Board (hidden until game starts) -->
    <div id="game" class="hidden">
        <h2>Flashcard Quiz</h2>
        <!-- Score + Progress -->
        <div id="status">
            <p>Total Questions: <span id="total">0</span></p>
            <p>Score: <span id="score">0</span></p>
            <p>Remaining: <span id="remaining">0</span></p>
        </div>

        <!-- Flashcard Area -->
        <div id="card">
            <p id="question">Question will appear here</p>
            <div id="options">
                <button class="answer">Option 1</button>
                <button class="answer">Option 2</button>
                <button class="answer">Option 3</button>
            </div>
            <button id="submit-btn">Submit Answer</button>
        </div>

        <!-- Feedback -->
        <div id="feedback" role="alert"></div>
    </div>
</body>

</html>Ï
```

JavaScript – `script.js`

```jsx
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

  btn.addEventListener("click", function() {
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
submitBtn.addEventListener("click", function() {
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

```
</details>