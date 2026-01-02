let score = 0;
let timeLeft = 60; // seconds
let timer;
let isGameActive = false;
let firstCard;
let secondCard;

const startButton = document.getElementById('startBtn');
startButton.addEventListener('click', startGame);
const restartButton = document.getElementById('restartBtn');
restartButton.addEventListener('click', restartGame);

const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('time');
const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalScoreDisplay = document.getElementById('finalScore');
const gameBoard = document.getElementById('gameBoard');
const gameOverText = document.getElementById('gameOverText');

let cardValues = ["A", "A", "B", "B", "C", "C", "D", "D", "E", "E", "F", "F", "G", "G", "H", "H"];

function startGame() {
    isGameActive = true;
    score = 0;
    timeLeft = 60;
    scoreDisplay.textContent = `${score}`;
    timerDisplay.textContent = `${timeLeft}`;
    startScreen.style.display = 'none';
    gameScreen.style.display = 'block';
    shuffleCards(cardValues)
    createCards()
    startTimer();
}

function startTimer() {

    clearInterval(timer);


    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `${timeLeft}`;

        if (timeLeft === 0) {
            clearInterval(timer);
            endGame();
        }
    }, 1000);   
}

function endGame() {
    isGameActive = false;
    gameScreen.style.display = 'none';
    gameOverScreen.style.display = 'block';
    finalScoreDisplay.textContent = `${score}`;
}

function shuffleCards(cardValues) {
    for (let i = cardValues.length - 1; i > 0; i--) {
        let randomIndex = Math.floor(Math.random() * (i + 1));

        let temp = cardValues[i];
        cardValues[i] = cardValues[randomIndex];
        cardValues[randomIndex] = temp;
    }
}

function createCards() {
    gameBoard.innerHTML = '';

    for (let i = 0; i < cardValues.length; i++) {
        const card = document.createElement("div");
        card.classList.add("card");
        card.textContent = cardValues[i];

        card.dataset.value = cardValues[i];
        card.textContent = "";

        gameBoard.appendChild(card);

        card.addEventListener('click', () => flipCard(card));
    }
}

function flipCard(card) {
    if (!isGameActive || card.textContent !== "" || card === firstCard) return;

    card.textContent = card.dataset.value;
    card.classList.add('flipped');

    if (!firstCard) {
        firstCard = card;
    } else {
        secondCard = card;
        checkMatch();
    }
}

function checkMatch() {
    if (firstCard.dataset.value === secondCard.dataset.value) {
        score += 10;
        scoreDisplay.textContent = `${score}`;

        firstCard = null;
        secondCard = null;

        if (score == 80) {
            endGame();
            gameOverText.textContent = "Congratulations! You Won!";
        }
    } else {
        setTimeout(() => {
            firstCard.textContent = "";
            secondCard.textContent = "";

            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');

            firstCard = null;
            secondCard = null;
        }
        , 800);
    }
}



function restartGame() {
    gameOverScreen.style.display = 'none';
    startScreen.style.display = 'block';

    clearInterval(timer);

    score = 0;
    timeLeft = 60;
    scoreDisplay.textContent = "0";
    timerDisplay.textContent = "60";

    firstCard = null;
    secondCard = null;
    gameBoard.innerHTML = '';
}