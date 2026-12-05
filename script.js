
/* ==========================================
   CALCULUS QUEST
   STAGE 2 - DIFFICULTY BUTTONS
========================================== */

// GET HTML ELEMENTS

const startButton = document.getElementById("startButton");
const backButton = document.getElementById("backButton");
const continueButton = document.getElementById("continueButton");

const homeScreen = document.getElementById("homeScreen");
const setupScreen = document.getElementById("setupScreen");
const difficultyScreen = document.getElementById("difficultyScreen");
const gameScreen = document.getElementById("gameScreen");
const boardScreen = document.getElementById("boardScreen");
const beginGameButton = document.getElementById("beginGameButton");
const backDifficultyButton = document.getElementById("backDifficultyButton");
const backGameButton = document.getElementById("backGameButton");
const backBoardButton = document.getElementById("backBoardButton");
const nextRoundButton = document.getElementById("nextRoundButton");
const currentPlayerDisplay = document.getElementById("currentPlayerDisplay");
const roundInfo = document.getElementById("roundInfo");

const player1Input = document.getElementById("player1Name");
const player2Input = document.getElementById("player2Name");

const easyButton = document.getElementById("easyButton");
const mediumButton = document.getElementById("mediumButton");
const hardButton = document.getElementById("hardButton");

const roundTitle = document.getElementById("roundTitle");
const roundDescription = document.getElementById("roundDescription");

const displayPlayer1 = document.getElementById("displayPlayer1");
const displayPlayer2 = document.getElementById("displayPlayer2");

// PLAYER STATUS PANEL
const player1StatusName = document.getElementById("player1StatusName");
const player2StatusName = document.getElementById("player2StatusName");

// PLAYER STATUS CARDS
const player1StatusCard = document.querySelectorAll(".player-status")[0];
const player2StatusCard = document.querySelectorAll(".player-status")[1];

// PLAYER PROGRESS BARS
const player1Progress = document.getElementById("player1Progress");
const player2Progress = document.getElementById("player2Progress");

const player1PositionDisplay = document.getElementById("player1PositionDisplay");
const player2PositionDisplay = document.getElementById("player2PositionDisplay");

// QUESTION AND DICE ELEMENTS

const questionText = document.getElementById("questionText");
const answerInput = document.getElementById("answerInput");
const submitAnswerButton = document.getElementById("submitAnswerButton");

const rollButton = document.getElementById("rollButton");
const diceDisplay = document.getElementById("diceDisplay");
const diceResultDisplay = document.getElementById("diceResultDisplay");
const feedbackMessage = document.getElementById("feedbackMessage");


// PLAYER INFORMATION

let player1Name = "";
let player2Name = "";

let selectedDifficulty = "";

let currentRound = 1;

// START GAME BUTTON

startButton.addEventListener("click", function() {

    homeScreen.style.display = "none";
    setupScreen.style.display = "block";
    window.scrollTo(0, 0);

});


// BACK TO HOME BUTTON

backButton.addEventListener("click", function() {

    setupScreen.style.display = "none";
    homeScreen.style.display = "grid";
    window.scrollTo(0, 0);

});


// CONTINUE BUTTON

continueButton.addEventListener("click", function() {

    player1Name = player1Input.value.trim();
    player2Name = player2Input.value.trim();

    if (player1Name === "" || player2Name === "") {

        alert("Please enter the names of both players!");

        return;

    }

    setupScreen.style.display = "none";
    difficultyScreen.style.display = "block";

    console.log("Player 1:", player1Name);
    console.log("Player 2:", player2Name);

});

backDifficultyButton.addEventListener("click", function() {
    difficultyScreen.style.display = "none";
    setupScreen.style.display = "block";
    window.scrollTo(0, 0);
});

backGameButton.addEventListener("click", function() {
    gameScreen.style.display = "none";
    difficultyScreen.style.display = "block";
    window.scrollTo(0, 0);
});

backBoardButton.addEventListener("click", function() {
    boardScreen.style.display = "none";
    gameScreen.style.display = "block";
    document.body.classList.remove("board-active");
    window.scrollTo(0, 0);
});


// DIFFICULTY SELECTION FUNCTION

function selectDifficulty(difficulty, title, description) {

    selectedDifficulty = difficulty;

    difficultyScreen.style.display = "none";
    gameScreen.style.display = "block";

    roundTitle.textContent = title;
    roundDescription.textContent = description;

    displayPlayer1.textContent = "Player 1: " + player1Name;
    displayPlayer2.textContent = "Player 2: " + player2Name;

    player1StatusName.textContent = player1Name;
    player2StatusName.textContent = player2Name;

    console.log("Selected Difficulty:", selectedDifficulty);

}


// EASY BUTTON

easyButton.addEventListener("click", function() {

    selectDifficulty(
        "Easy",
        "ROUND 1 - EASY",
        "Basic Differential Calculus"
    );

});


// MEDIUM BUTTON

mediumButton.addEventListener("click", function() {

    selectDifficulty(
        "Medium",
        "ROUND 2 - MEDIUM",
        "Intermediate Differential Calculus"
    );

});


// HARD BUTTON

hardButton.addEventListener("click", function() {

    selectDifficulty(
        "Hard",
        "ROUND 3 - HARD",
        "Advanced Differential Calculus"
    );

});

// ==========================================
// STAGE 3 - GENERATE SNAKE AND LADDER BOARD
// ==========================================

const gameBoard = document.getElementById("gameBoard");

// SNAKE AND LADDER POSITIONS

const ladders = {
    3: 11,
    8: 16,
    15: 25,
    20: 29
};

const snakes = {
    14: 5,
    22: 10,
    27: 18
};

// CREATE 30 NUMBERED TILES IN ZIGZAG ORDER

for (let i = 1; i <= 30; i++) {

    const tile = document.createElement("div");

    tile.classList.add("board-tile");

    tile.textContent = i;

    // IDENTIFY SPECIAL TILES

if (ladders[i]) {

    tile.classList.add("ladder-tile");
    tile.textContent = i + " 🪜";

}

else if (snakes[i]) {

    tile.classList.add("snake-tile");
    tile.textContent = i + " 🐍";

}

    // PLAYER PIECES
const playerPieces = document.createElement("div");

playerPieces.classList.add("player-pieces");

playerPieces.id = "players-on-tile-" + i;

tile.appendChild(playerPieces);

    tile.id = "tile-" + i;

    // Determine the row and column
    const rowFromBottom = Math.floor((i - 1) / 6);
    const positionInRow = (i - 1) % 6;

    const column = rowFromBottom % 2 === 0
        ? positionInRow + 1
        : 6 - positionInRow;

    const row = 5 - rowFromBottom;

    tile.style.gridRow = row;
    tile.style.gridColumn = column;

    gameBoard.appendChild(tile);

}
// ==========================================
// INITIAL PLAYER POSITIONS
// ==========================================

// PLAYER STARTING POSITIONS

let player1Position = 1;
let player2Position = 1;

// CURRENT PLAYER TURN

let currentPlayer = 1;


// QUESTION AND DICE STATUS

let questionAnswered = false;
let attemptsRemaining = 1;
let diceResult = 0;

// GAME STATUS

let gameStarted = false;

// CREATE PLAYER 1 PIECE

const player1Piece = document.createElement("div");

player1Piece.classList.add("player-piece", "player-one-piece");

player1Piece.title = "Player 1";

// CREATE PLAYER 2 PIECE

const player2Piece = document.createElement("div");

player2Piece.classList.add("player-piece", "player-two-piece");

player2Piece.title = "Player 2";

// PLACE BOTH PLAYERS ON TILE 1

document.getElementById("players-on-tile-1").appendChild(player1Piece);
document.getElementById("players-on-tile-1").appendChild(player2Piece);

// ==========================================
// MOVE PLAYER PIECE
// ==========================================

function movePlayerPiece(playerPiece, newPosition) {

    const targetTile = document.getElementById(
        "players-on-tile-" + newPosition
    );

    if (targetTile) {
        targetTile.appendChild(playerPiece);
    }

}

// ==========================================
// UPDATE PLAYER STATUS PANEL
// ==========================================

function updatePlayerStatus() {

    player1StatusName.textContent = player1Name;
    player2StatusName.textContent = player2Name;

    const sidePlayer1 = document.getElementById("boardSidePlayer1");
    const sidePlayer2 = document.getElementById("boardSidePlayer2");
    if (sidePlayer1) {
        sidePlayer1.querySelector(".side-player-name").textContent = player1Name || "PLAYER 1";
        sidePlayer1.setAttribute("aria-label", player1Name || "Player 1");
    }
    if (sidePlayer2) {
        sidePlayer2.querySelector(".side-player-name").textContent = player2Name || "PLAYER 2";
        sidePlayer2.setAttribute("aria-label", player2Name || "Player 2");
    }

    player1PositionDisplay.textContent = player1Position;
    player2PositionDisplay.textContent = player2Position;

    // UPDATE PLAYER PROGRESS
    player1Progress.style.width = (player1Position / 30 * 100) + "%";
    player2Progress.style.width = (player2Position / 30 * 100) + "%";

    // HIGHLIGHT CURRENT PLAYER
player1StatusCard.classList.remove("active-player");
player2StatusCard.classList.remove("active-player");

if (currentPlayer === 1) {
    player1StatusCard.classList.add("active-player");
} else {
    player2StatusCard.classList.add("active-player");
}

}

// PLACE BOTH PLAYERS ON TILE 1

document.getElementById("players-on-tile-1").appendChild(player1Piece);

document.getElementById("players-on-tile-1").appendChild(player2Piece);

// ==========================================
// BEGIN GAME BUTTON
// ==========================================

beginGameButton.addEventListener("click", function() {
    gameScreen.style.display = "none";
    boardScreen.style.display = "block";
    document.body.classList.add("board-active");
    window.scrollTo(0, 0);

    currentPlayerDisplay.textContent = player1Name + "'S TURN";
    roundInfo.textContent = roundTitle.textContent;

    // UPDATE PLAYER STATUS PANEL
    updatePlayerStatus();

    // SHUFFLE QUESTIONS FOR A NEW GAME
    shuffleQuestions();

    generateQuestion();

    console.log("Game Board Successfully Opened!");
});

// ==========================================
// CALCULUS QUEST - QUESTION BANK
// ==========================================

const questionBank = {

    
Easy: [
    { question: "Find the derivative of y = cos(x).", answer: "-sin(x)" },
    { question: "Find the derivative of y = sin(θ).", answer: "cos(θ)" },
    { question: "Find the derivative of y = cot(t).", answer: "-csc^2(t)" },
    { question: "Find the derivative of y = tan(z).", answer: "sec^2(z)" },
    { question: "Find the derivative of y = csc(u).", answer: "-csc(u)cot(u)" },
    { question: "Find the derivative of y = sec(r).", answer: "sec(r)tan(r)" },
    { question: "Find the derivative of y = 4cos(x) + 5sin(x).", answer: "-4sin(x)+5cos(x)" },
    { question: "Find the derivative of y = 6sec(θ) - 3tan(θ).", answer: "6sec(θ)tan(θ)-3sec^2(θ)" },
    { question: "Find the derivative of y = 8csc(t) + 2cot(t).", answer: "-8csc(t)cot(t)-2csc^2(t)" },
    { question: "Find the derivative of f(z) = cos(z) - sin(z).", answer: "-sin(z)-cos(z)" },
    { question: "Find the derivative of f(u) = 3cot(u) + 7tan(u).", answer: "-3csc^2(u)+7sec^2(u)" },
    { question: "Find the derivative of f(x) = 5csc(x) - 9sec(x).", answer: "-5csc(x)cot(x)-9sec(x)tan(x)" },
    { question: "Find the derivative of y = arccos(x).", answer: "-1/sqrt(1-x^2)" },
    { question: "Find the derivative of y = arcsin(u).", answer: "1/sqrt(1-u^2)" },
    { question: "Find the derivative of y = arccot(t).", answer: "-1/(1+t^2)" },
    { question: "Find the derivative of y = arctan(θ).", answer: "1/(1+θ^2)" },
    { question: "Find the derivative of y = arccsc(z).", answer: "-1/(abs(z)*sqrt(z^2-1))" },
    { question: "Find the derivative of y = arcsec(r).", answer: "1/(abs(r)*sqrt(r^2-1))" },
    { question: "Find the derivative of y = 4^x.", answer: "4^x*ln(4)" },
    { question: "Find the derivative of y = 9^t.", answer: "9^t*ln(9)" },
    { question: "Find the derivative of y = 6^u.", answer: "6^u*ln(6)" },
    { question: "Find the derivative of f(x) = 3^x + 7e^x.", answer: "3^x*ln(3)+7e^x" },
    { question: "Find the derivative of f(t) = 8e^t - 5^t.", answer: "8e^t-5^t*ln(5)" },
    { question: "Find the derivative of f(θ) = 12^θ + 2e^θ.", answer: "12^θ*ln(12)+2e^θ" },
    { question: "Find the derivative of y = 8ln(x).", answer: "8/x" },
    { question: "Find the derivative of y = ln(t) + ln(t+4).", answer: "1/t+1/(t+4)" },
    { question: "Find the derivative of y = ln(3u) - ln(u).", answer: "0" },
    { question: "Find the derivative of f(x) = 6ln(x) - 5cos(x).", answer: "6/x+5sin(x)" },
    { question: "Find the derivative of f(t) = 2^t + 4ln(t).", answer: "2^t*ln(2)+4/t" },
    { question: "Find the derivative of f(z) = arctan(z) + 3ln(z).", answer: "1/(1+z^2)+3/z" }
],

    
Medium: [
    { question: "31. Find the derivative of y = cos(6x).", answer: "-6sin(6x)" },
    { question: "32. Find the derivative of y = sin(7t).", answer: "7cos(7t)" },
    { question: "33. Find the derivative of y = cot(4u).", answer: "-4csc^2(4u)" },
    { question: "34. Find the derivative of y = csc(5θ).", answer: "-5csc(5θ)cot(5θ)" },
    { question: "35. Find the derivative of y = cos⁻¹(4x).", answer: "-4/sqrt(1-16x^2)" },
    { question: "36. Find the derivative of y = cot⁻¹(3t).", answer: "-3/(1+9t^2)" },
    { question: "37. Find the derivative of y = sec⁻¹(2u).", answer: "1/(abs(u)*sqrt(4u^2-1))" },
    { question: "38. Find the derivative of y = e^(-4x).", answer: "-4e^(-4x)" },
    { question: "39. Find the derivative of y = 5^(3t).", answer: "3*5^(3t)*ln(5)" },
    { question: "40. Find the derivative of y = ln(9x).", answer: "1/x" },
    { question: "41. Find the derivative of y = tan(4x+3).", answer: "4sec^2(4x+3)" },
    { question: "42. Find the derivative of y = e^(2x-7).", answer: "2e^(2x-7)" },
    { question: "43. Find the derivative of y = ln(6t-1).", answer: "6/(6t-1)" },
    { question: "44. Find the derivative of y = sin⁻¹(5x-2).", answer: "5/sqrt(1-(5x-2)^2)" },
    { question: "45. Find the derivative of y = sec(2-5θ).", answer: "-5sec(2-5θ)tan(2-5θ)" },
    { question: "46. Find the derivative of y = x^2 sin(x).", answer: "2xsin(x)+x^2cos(x)" },
    { question: "47. Find the derivative of y = x^4 cos(x).", answer: "4x^3cos(x)-x^4sin(x)" },
    { question: "48. Find the derivative of y = e^(-x) sin(x).", answer: "e^(-x)(cos(x)-sin(x))" },
    { question: "49. Find the derivative of y = x^3 ln(x).", answer: "x^2(3ln(x)+1)" },
    { question: "50. Find the derivative of y = 5^x cot(x).", answer: "5^x(ln(5)cot(x)-csc^2(x))" },
    { question: "51. Find the derivative of y = t^2 e^(3t).", answer: "te^(3t)(2+3t)" },
    { question: "52. Find the derivative of y = x cos(4x).", answer: "cos(4x)-4xsin(4x)" },
    { question: "53. Find the derivative of y = e^(2x) tan⁻¹(x).", answer: "e^(2x)(2tan^(-1)(x)+1/(1+x^2))" },
    { question: "54. Find the derivative of y = tan(x)/x.", answer: "(xsec^2(x)-tan(x))/x^2" },
    { question: "55. Find the derivative of y = cos(x)/x^3.", answer: "-(xsin(x)+3cos(x))/x^4" },
    { question: "56. Find the derivative of y = e^(-x)/(x-2).", answer: "e^(-x)(1-x)/(x-2)^2" },
    { question: "57. Find the derivative of y = ln(x)/x^3.", answer: "(1-3ln(x))/x^4" },
    { question: "58. Find the derivative of y = csc(x)/e^x.", answer: "-e^(-x)csc(x)(cot(x)+1)" },
    { question: "59. Find the derivative of y = e^(3x)/cos(x).", answer: "e^(3x)(3cos(x)+sin(x))/cos^2(x)" },
    { question: "60. Find the derivative of y = sin(3x)/x.", answer: "(3xcos(3x)-sin(3x))/x^2" }
],

    
Hard: [
    { question: "61. Find the derivative of y = cos^3(4x).", answer: "-12cos^2(4x)sin(4x)" },
    { question: "62. Find the derivative of y = tan^4(2t+1).", answer: "8tan^3(2t+1)sec^2(2t+1)" },
    { question: "63. Find the derivative of y = ln(cos(x)).", answer: "-tan(x)" },
    { question: "64. Find the derivative of y = ln(csc(x)-cot(x)).", answer: "csc(x)" },
    { question: "65. Find the derivative of y = e^(cos(3x)).", answer: "-3sin(3x)e^(cos(3x))" },
    { question: "66. Find the derivative of y = sin^(-1)(x/3).", answer: "1/sqrt(9-x^2)" },
    { question: "67. Find the derivative of y = tan^(-1)(e^(2x)).", answer: "2e^(2x)/(1+e^(4x))" },
    { question: "68. Find the derivative of y = ln(sqrt(5x-2)).", answer: "5/(2(5x-2))" },
    { question: "69. Find the derivative of y = e^(sin^(-1)(2t)).", answer: "2e^(sin^(-1)(2t))/sqrt(1-4t^2)" },
    { question: "70. Find the derivative of y = ln(cuberoot(x^2+4)).", answer: "2x/(3(x^2+4))" },
    { question: "71. Find the derivative of y = sin(e^(-3x)).", answer: "-3e^(-3x)cos(e^(-3x))" },
    { question: "72. Find the derivative of y = [ln(x^3+2)]^4.", answer: "12x^2(ln(x^3+2))^3/(x^3+2)" },
    { question: "73. Find the derivative of y = x^3 e^(-2x) cos(4x).", answer: "x^2e^(-2x)((3-2x)cos(4x)-4xsin(4x))" },
    { question: "74. Find the derivative of y = e^(3x) sin^(-1)(2x).", answer: "e^(3x)(3sin^(-1)(2x)+2/sqrt(1-4x^2))" },
    { question: "75. Find the derivative of y = sin(4x)cos(5x).", answer: "4cos(4x)cos(5x)-5sin(4x)sin(5x)" },
    { question: "76. Find the derivative of y = (e^(2x)+e^(-2x))/(e^(2x)-e^(-2x)).", answer: "-8/(e^(2x)-e^(-2x))^2" },
    { question: "77. Find the derivative of y = ln(x^2+4)/x^2.", answer: "(2x^2-2(x^2+4)ln(x^2+4))/(x^3(x^2+4))" },
    { question: "78. Find the derivative of y = x cos^(-1)(x)/sqrt(1-x^2).", answer: "(cos^(-1)(x)-x*sqrt(1-x^2))/(1-x^2)^(3/2)" },
    { question: "79. Find the derivative of y = e^(-x)sin(3x)/(x^2+2).", answer: "(e^(-x)((x^2+2)(3cos(3x)-sin(3x))-2xsin(3x)))/(x^2+2)^2" },
    { question: "80. Find the derivative of y = csc^2(3x)cot(3x).", answer: "-3csc^2(3x)(2cot^2(3x)+csc^2(3x))" },
    { question: "81. Find the derivative of y = ln((x-2)/(x+2)).", answer: "4/(x^2-4)" },
    { question: "82. Find the derivative of y = t^3 tan^(-1)(4t).", answer: "3t^2tan^(-1)(4t)+4t^3/(1+16t^2)" },
    { question: "83. Find the derivative of y = cos(x^2)/e^(2x).", answer: "-2e^(-2x)(xsin(x^2)+cos(x^2))" },
    { question: "84. Find the derivative of y = x^2 ln(1+e^(-x)).", answer: "2xln(1+e^(-x))-x^2e^(-x)/(1+e^(-x))" },
    { question: "85. Find the derivative of y = x^(2x), where x > 0.", answer: "2x^(2x)(ln(x)+1)" },
    { question: "86. Find the derivative of y = x^(cos(x)), where x > 0.", answer: "x^(cos(x))(cos(x)/x-sin(x)ln(x))" },
    { question: "87. Find the derivative of y = (sin(x))^x.", answer: "(sin(x))^x(ln(sin(x))+x*cot(x))" },
    { question: "88. Find the derivative of y = (3x-1)^(2x).", answer: "(3x-1)^(2x)(2ln(3x-1)+6x/(3x-1))" },
    { question: "89. Find the derivative of y = (ln(x))^(sin(x)).", answer: "(ln(x))^(sin(x))(cos(x)ln(ln(x))+sin(x)/(x*ln(x)))" },
    { question: "90. Find the derivative of y = ((x^2+3)^4 cos^2(3x))/sqrt(e^(4x)(3x+2)).", answer: "((x^2+3)^4*cos^2(3x))/sqrt(e^(4x)*(3x+2))*(8x/(x^2+3)-6tan(3x)-4-3/(2*(3x+2)))" }
]
};

// ==========================================
// RANDOM QUESTION GENERATOR
// ==========================================

let currentQuestion = null;

// RANDOM QUESTION LIST
let shuffledQuestions = [];
let questionIndex = 0;

// SHUFFLE QUESTIONS RANDOMLY
function shuffleQuestions() {
    const questions = [...questionBank[selectedDifficulty]];

    shuffledQuestions = questions.sort(() => Math.random() - 0.5);

    questionIndex = 0;
}

function generateQuestion() {

    // GET QUESTIONS BASED ON SELECTED DIFFICULTY
    const questions = questionBank[selectedDifficulty];

    // SELECT QUESTION BASED ON THE SHARED SEQUENCE
    // SELECT A RANDOMIZED QUESTION
if (questionIndex >= shuffledQuestions.length) {
    shuffleQuestions();
}

currentQuestion = shuffledQuestions[questionIndex];
questionIndex++;

    // DISPLAY QUESTION
    questionText.textContent = currentQuestion.question;

    // CLEAR PREVIOUS ANSWER
    answerInput.value = "";

    // CLEAR FEEDBACK
    feedbackMessage.textContent = "";

    // LOCK DICE UNTIL ANSWER IS CORRECT
    questionAnswered = false;
    attemptsRemaining = 1;
    submitAnswerButton.disabled = false;
    rollButton.disabled = true;

}

// ==========================================
// MATHEMATICAL ANSWER NORMALIZER
// ==========================================

function normalizeAnswer(answer) {

    return answer
        .toLowerCase()
        .replace(/\s+/g, "")
        .replace(/×/g, "*")
        .replace(/−/g, "-")
        .replace(/\*/g, "")
        .replace(/-1(?=[a-z])/g, "-")
        .replace(/1(?=[a-z])/g, "");

}

// ==========================================
// ANSWER CHECKING SYSTEM
// ==========================================

submitAnswerButton.addEventListener("click", function() {

    const userAnswer = answerInput.value.trim();
    const correctAnswer = currentQuestion.answer;

    if (userAnswer === "") {
        feedbackMessage.textContent = "Please enter your answer!";
        return;
    }

    if (normalizeAnswer(userAnswer) === normalizeAnswer(correctAnswer)) {

        feedbackMessage.textContent = "Correct! You can now roll the dice.";
        feedbackMessage.style.color = "lightgreen";

        questionAnswered = true;
        submitAnswerButton.disabled = true;
        rollButton.disabled = false;

    } else {

        // WRONG ANSWER
attemptsRemaining--;

feedbackMessage.textContent =
    "Incorrect! Correct answer: " + correctAnswer;

feedbackMessage.style.color = "salmon";

questionAnswered = false;
rollButton.disabled = true;
submitAnswerButton.disabled = true;

// SWITCH PLAYER AFTER 2 SECONDS
setTimeout(function() {

    if (currentPlayer === 1) {
        currentPlayer = 2;
        currentPlayerDisplay.textContent = player2Name + "'S TURN";
    } else {
        currentPlayer = 1;
        currentPlayerDisplay.textContent = player1Name + "'S TURN";
    }

    submitAnswerButton.disabled = false;
    updatePlayerStatus();
    generateQuestion();

}, 2000);
    }
});

// ==========================================
// ROLL DICE + PLAYER MOVEMENT SYSTEM
// ==========================================

rollButton.addEventListener("click", function() {

    if (!questionAnswered) {
        feedbackMessage.textContent = "Answer the question first!";
        return;
    }

    // ROLL DICE
    diceResult = Math.floor(Math.random() * 6) + 1;
    diceDisplay.textContent = "🎲 " + diceResult;
    diceResultDisplay.textContent = "Rolled: " + diceResult;

    rollButton.disabled = true;
    questionAnswered = false;

    console.log("Dice Result:", diceResult);

    // MOVE CURRENT PLAYER
    let newPosition;

    if (currentPlayer === 1) {
        newPosition = player1Position + diceResult;
    } else {
        newPosition = player2Position + diceResult;
    }

    // PREVENT MOVING BEYOND TILE 30
    if (newPosition > 30) {
        newPosition = 30;
    }

    // CHECK LADDERS
    if (ladders[newPosition]) {
        alert("Great! You climbed a ladder!");
        newPosition = ladders[newPosition];
    }

    // CHECK SNAKES
    else if (snakes[newPosition]) {
        alert("Oh no! A snake sent you down!");
        newPosition = snakes[newPosition];
    }

    // UPDATE PLAYER POSITION
    if (currentPlayer === 1) {
        player1Position = newPosition;
        movePlayerPiece(player1Piece, player1Position);
    } else {
        player2Position = newPosition;
        movePlayerPiece(player2Piece, player2Position);
    }

    // UPDATE PLAYER STATUS PANEL
    updatePlayerStatus();

    // CHECK WINNER
    if (player1Position === 30 || player2Position === 30) {

        const winner = player1Position === 30 ? player1Name : player2Name;

        alert("🏆 CONGRATULATIONS, " + winner + "! YOU WIN CALCULUS QUEST!");

        rollButton.disabled = true;
        submitAnswerButton.disabled = true;

        nextRoundButton.style.display = "block";

        return;
    }

    // SWITCH PLAYER TURN
    if (currentPlayer === 1) {
        currentPlayer = 2;
        currentPlayerDisplay.textContent = player2Name + "'S TURN";
    } else {
        currentPlayer = 1;
        currentPlayerDisplay.textContent = player1Name + "'S TURN";
    }

    // UPDATE ACTIVE PLAYER HIGHLIGHT
    updatePlayerStatus();

    // GENERATE NEXT QUESTION
    generateQuestion();

    console.log("Easy questions:", questionBank.Easy.length);
    console.log("Medium questions:", questionBank.Medium.length);
    console.log("Hard questions:", questionBank.Hard.length);

});

// ==========================================
// NEXT ROUND SYSTEM
// ==========================================

nextRoundButton.addEventListener("click", function() {

    // CHECK IF ALL ROUNDS ARE COMPLETED
    if (currentRound >= 3) {
        alert("🏆 CONGRATULATIONS! YOU COMPLETED ALL 3 ROUNDS!");
        nextRoundButton.style.display = "none";
        return;
    }

    // MOVE TO THE NEXT ROUND
    currentRound++;

    // SET NEW DIFFICULTY
    if (currentRound === 2) {
        selectedDifficulty = "Medium";
        roundTitle.textContent = "ROUND 2 - MEDIUM";
        roundDescription.textContent = "Get ready for more challenging questions!";
    } else if (currentRound === 3) {
        selectedDifficulty = "Hard";
        roundTitle.textContent = "ROUND 3 - HARD";
        roundDescription.textContent = "The final challenge begins!";
    }

    // RESET PLAYER POSITIONS
    player1Position = 1;
    player2Position = 1;
    currentPlayer = 1;
    // SHUFFLE QUESTIONS FOR THE NEW ROUND
    shuffleQuestions();

    movePlayerPiece(player1Piece, 1);
    movePlayerPiece(player2Piece, 1);

    // RESET GAME DISPLAY
    currentPlayerDisplay.textContent = player1Name + "'S TURN";
    roundInfo.textContent = roundTitle.textContent;
    diceDisplay.textContent = "🎲";
    diceResult = 0;
    diceResultDisplay.textContent = "Roll result: —";
    feedbackMessage.textContent = "";

    // HIDE NEXT ROUND BUTTON
    nextRoundButton.style.display = "none";

    // UPDATE PLAYER STATUS
    updatePlayerStatus();

    // LOAD FIRST QUESTION OF NEW ROUND
    generateQuestion();

});

// Polished presentation layer: multiple choice, field guide, and animated pieces.
(() => {
    const questionPanel = document.querySelector('.question-panel');
    const answerChoices = document.createElement('div');
    answerChoices.className = 'answer-choices';
    answerChoices.setAttribute('role', 'group');
    answerChoices.setAttribute('aria-label', 'Answer choices');
    questionPanel.insertBefore(answerChoices, answerInput);
    answerInput.hidden = true;
    submitAnswerButton.hidden = true;

    const modal = document.getElementById('howToPlayModal');
    const howButton = document.createElement('button');
    howButton.id = 'howToPlayButton'; howButton.className = 'ghost-button'; howButton.textContent = 'HOW TO PLAY';
    const actionButtons = document.createElement('div');
    actionButtons.className = 'board-action-buttons';
    document.querySelector('#boardScreen > h2').after(actionButtons);
    actionButtons.appendChild(howButton);
    const closeModal = () => { modal.hidden = true; };
    document.getElementById('homeHowToPlay').addEventListener('click', () => { modal.hidden = false; });
    howButton.addEventListener('click', () => { modal.hidden = false; });
    document.getElementById('closeHowToPlay').addEventListener('click', closeModal);
    document.getElementById('gotItButton').addEventListener('click', closeModal);
    modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
    beginGameButton.addEventListener('click', () => { modal.hidden = false; });
    const originalGenerateQuestion = generateQuestion;
    window.generateQuestion = generateQuestion = function() {
        originalGenerateQuestion();
        const pool = questionBank[selectedDifficulty].map(item => item.answer);
        const correct = currentQuestion.answer;
        const distractors = [...new Set(pool.filter(answer => answer !== correct))].sort(() => Math.random() - .5).slice(0, 3);
        const choices = [...distractors, correct].sort(() => Math.random() - .5);
        answerChoices.replaceChildren();
        choices.forEach((answer, index) => {
            const button = document.createElement('button');
            button.className = 'answer-choice'; button.type = 'button';
            button.innerHTML = `<span>${String.fromCharCode(65 + index)}</span><b>${answer}</b>`;
            button.addEventListener('click', () => {
                if (submitAnswerButton.disabled) return;
                answerChoices.querySelectorAll('button').forEach(option => option.disabled = true);
                answerInput.value = answer;
                submitAnswerButton.click();
                button.classList.add(answer === correct ? 'choice-correct' : 'choice-wrong');
            });
            answerChoices.appendChild(button);
        });
    };
    const originalMove = movePlayerPiece;
    movePlayerPiece = async function(piece, destination) {
        const here = Number(piece.dataset.position || 1);
        const landed = destination >= here ? Math.min(30, here + diceResult) : destination;
        const isClimb = Boolean(ladders[landed] === destination);
        const isSlide = Boolean(snakes[landed] === destination);
        const walkCount = Math.max(0, landed - here);
        for (let step = 1; step <= walkCount; step++) {
            const tileNumber = here + step;
            piece.classList.add('hopping');
            originalMove(piece, tileNumber);
            piece.dataset.position = tileNumber;
            playAudio('step');
              await new Promise(resolve => setTimeout(resolve, 300));
            piece.classList.remove('hopping');
        }
        if (isClimb || isSlide) {
            playAudio(isClimb ? 'ladder' : 'snake');
            piece.classList.add(isClimb ? 'climbing' : 'sliding');
            await new Promise(resolve => setTimeout(resolve, 420));
            originalMove(piece, destination); piece.dataset.position = destination;
            piece.classList.remove('climbing', 'sliding');
        } else if (destination < here) {
            originalMove(piece, destination); piece.dataset.position = destination;
        }
        if (destination === 30) playAudio('win');
    };
    [player1Piece, player2Piece].forEach(piece => piece.dataset.position = '1');
    [player1Piece, player2Piece].forEach(piece => {
        const tongue = document.createElement('span');
        tongue.className = 'player-tongue';
        tongue.setAttribute('aria-hidden', 'true');
        piece.appendChild(tongue);
    });
    const oldRoll = rollButton.textContent;
    rollButton.addEventListener('click', () => {
        const faceMap = ['','⚀','⚁','⚂','⚃','⚄','⚅'];
        diceDisplay.innerHTML = `<div class="die-cube"><span class="die-face front">${faceMap[diceResult]}</span><span class="die-face back">${faceMap[7-diceResult]}</span><span class="die-face right">⚃</span><span class="die-face left">⚷</span><span class="die-face top">⚄</span><span class="die-face bottom">⚁</span></div>`;
        diceDisplay.classList.remove('rolling'); void diceDisplay.offsetWidth; diceDisplay.classList.add('rolling');
        rollButton.textContent = oldRoll;
    });
    // A 3D die is built from CSS faces so it remains crisp and works without a graphics package.
    diceDisplay.innerHTML = '<div class="die-cube"><span class="die-face front">⚀</span><span class="die-face back">⚅</span><span class="die-face right">⚃</span><span class="die-face left">⚷</span><span class="die-face top">⚄</span><span class="die-face bottom">⚁</span></div>';
    const diceRollBackdrop = document.createElement('div');
    diceRollBackdrop.className = 'dice-roll-backdrop';
    diceRollBackdrop.setAttribute('aria-hidden', 'true');
    document.body.appendChild(diceRollBackdrop);
    let diceReturnMarker = null;
    let diceReturnTimer = null;
    function returnDiceToPanel() {
        if (diceReturnTimer) clearTimeout(diceReturnTimer);
        diceReturnTimer = null;
        if (diceReturnMarker && diceReturnMarker.parentNode) {
            diceReturnMarker.parentNode.insertBefore(diceDisplay, diceReturnMarker);
            diceReturnMarker.remove();
        }
        diceReturnMarker = null;
        diceDisplay.classList.remove('center-roll');
        diceDisplay.classList.remove('rolling');
        diceRollBackdrop.classList.remove('visible');
    }
    function centerDiceDuringRoll() {
        if (diceReturnMarker || !diceDisplay.classList.contains('rolling')) return;
        diceReturnMarker = document.createComment('dice display position');
        diceDisplay.parentNode.insertBefore(diceReturnMarker, diceDisplay);
        document.body.appendChild(diceDisplay);
        diceRollBackdrop.classList.add('visible');
        diceDisplay.classList.add('center-roll');
        diceReturnTimer = setTimeout(returnDiceToPanel, 1050);
    }
    rollButton.addEventListener('click', () => {
        if (rollButton.disabled) return;
        requestAnimationFrame(centerDiceDuringRoll);
    }, true);
    // Web Audio synthesis starts only after the first user gesture (browser autoplay policy).
    let audioContext = null, masterGain = null, musicTimer = null, musicStep = 0, muted = false;
    function ensureAudio() {
        if (!audioContext) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return false;
            audioContext = new AudioContextClass();
            masterGain = audioContext.createGain(); masterGain.gain.value = muted ? 0 : 0.24;
            masterGain.connect(audioContext.destination);
        }
        if (audioContext.state === 'suspended') audioContext.resume();
        return true;
    }
    function tone(frequency, duration, type = 'sine', volume = 0.13, delay = 0) {
        if (!ensureAudio()) return;
        const start = audioContext.currentTime + delay;
        const oscillator = audioContext.createOscillator(), gain = audioContext.createGain();
        oscillator.type = type; oscillator.frequency.setValueAtTime(frequency, start);
        gain.gain.setValueAtTime(0.0001, start); gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        oscillator.connect(gain); gain.connect(masterGain); oscillator.start(start); oscillator.stop(start + duration + 0.03);
    }
    function playAudio(kind) {
        if (!ensureAudio()) return;
        if (kind === 'step') { tone(520, .08, 'triangle', .075); tone(760, .055, 'sine', .035, .035); }
        if (kind === 'correct') [660, 880, 1100].forEach((hz, i) => tone(hz, .22, 'sine', .09, i * .09));
        if (kind === 'wrong') { tone(280, .24, 'triangle', .1); tone(210, .3, 'sine', .08, .12); }
        if (kind === 'ladder') [440, 554, 659, 880].forEach((hz, i) => tone(hz, .35, 'sine', .08, i * .1));
        if (kind === 'snake') { tone(430, .6, 'sawtooth', .055); tone(330, .58, 'triangle', .06, .12); tone(220, .6, 'sine', .07, .25); }
        if (kind === 'win') [523, 659, 784, 1047, 1318].forEach((hz, i) => tone(hz, .7, 'triangle', .1, i * .14));
        if (kind === 'roll') {
            const length = Math.floor(audioContext.sampleRate * .72), buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) * .62;
            const noise = audioContext.createBufferSource(), filter = audioContext.createBiquadFilter(), gain = audioContext.createGain();
            noise.buffer = buffer; filter.type = 'lowpass'; filter.frequency.setValueAtTime(1800, audioContext.currentTime);
            filter.frequency.exponentialRampToValueAtTime(350, audioContext.currentTime + .72);
            gain.gain.setValueAtTime(.0001, audioContext.currentTime); gain.gain.linearRampToValueAtTime(.18, audioContext.currentTime + .04); gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + .72);
            noise.connect(filter); filter.connect(gain); gain.connect(masterGain); noise.start(); noise.stop(audioContext.currentTime + .74);
            for (let i = 0; i < 7; i++) tone(150 + Math.random() * 200, .04, 'square', .025, i * .09);
        }
    }
    function startMusic() {
        if (!ensureAudio() || musicTimer) return;
        const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46];
        const chords = [[261.63,329.63,392],[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66]];
        // Soft filtered wind creates a quiet ambient bed beneath the melody.
        const ambienceBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 3, audioContext.sampleRate);
        const ambienceData = ambienceBuffer.getChannelData(0);
        for (let i = 0; i < ambienceData.length; i++) ambienceData[i] = (Math.random() * 2 - 1) * .24;
        const ambience = audioContext.createBufferSource(), ambienceFilter = audioContext.createBiquadFilter(), ambienceGain = audioContext.createGain();
        ambience.buffer = ambienceBuffer; ambience.loop = true;
        ambienceFilter.type = 'lowpass'; ambienceFilter.frequency.value = 520; ambienceFilter.Q.value = .35;
        ambienceGain.gain.value = .035; ambience.connect(ambienceFilter); ambienceFilter.connect(ambienceGain); ambienceGain.connect(masterGain); ambience.start();
        musicTimer = setInterval(() => {
            const i = musicStep++ % melody.length;
            tone(melody[i], .42, 'sine', .05);
            if (i % 2 === 0) tone(melody[i] / 2, .65, 'triangle', .025);
            if (i % 4 === 0) chords[Math.floor(musicStep / 4) % chords.length].forEach(hz => tone(hz, 1.65, 'sine', .012));
        }, 480);
    }
    document.addEventListener('pointerdown', ensureAudio, { once: true });
    const muteButton = document.createElement('button');
    muteButton.type = 'button'; muteButton.className = 'ghost-button audio-toggle'; muteButton.textContent = 'SOUND ON'; muteButton.setAttribute('aria-pressed', 'false');
    howButton.after(muteButton);
    muteButton.addEventListener('click', () => {
        ensureAudio(); muted = !muted; masterGain.gain.setTargetAtTime(muted ? 0 : .24, audioContext.currentTime, .04);
        muteButton.textContent = muted ? 'SOUND OFF' : 'SOUND ON'; muteButton.setAttribute('aria-pressed', String(muted));
    });
    const homeSoundToggle = document.getElementById('homeSoundToggle');
    homeSoundToggle.addEventListener('click', () => {
        muteButton.click();
        homeSoundToggle.textContent = muteButton.textContent;
    });
    beginGameButton.addEventListener('click', startMusic);
    rollButton.addEventListener('click', () => { if (!rollButton.disabled || diceResult) playAudio('roll'); });
    submitAnswerButton.addEventListener('click', () => {
        if (!currentQuestion || !answerInput.value.trim()) return;
        const isCorrect = normalizeAnswer(answerInput.value) === normalizeAnswer(currentQuestion.answer);
        playAudio(isCorrect ? 'correct' : 'wrong');
        if (isCorrect) {
            const activePiece = currentPlayer === 1 ? player1Piece : player2Piece;
            activePiece.classList.remove('celebrating');
            void activePiece.offsetWidth;
            activePiece.classList.add('celebrating');
            setTimeout(() => activePiece.classList.remove('celebrating'), 950);
        }
    });
    nextRoundButton.addEventListener('click', () => { if (musicTimer) { clearInterval(musicTimer); musicTimer = null; } });
    // Correct the roll trigger: the main game handler has already set diceResult by this listener.
})();
