const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('current-player');
const restartBtn = document.getElementById('restart-btn');
const modal = document.getElementById('winner-modal');
const modalMessage = document.getElementById('modal-message');
const modalRestart = document.getElementById('modal-restart');

// Start Screen Elements
const startModal = document.getElementById('start-modal');
const startBtn = document.getElementById('start-game-btn');
const playerXInput = document.getElementById('player-x-name');
const playerOInput = document.getElementById('player-o-name');

let currentPlayer = 'X';
let gameActive = false; // Game starts inactive until "Start Game" is clicked
let gameState = ["", "", "", "", "", "", "", "", ""];
let playerXName = "Jogador X";
let playerOName = "Jogador O";

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const startGame = () => {
    playerXName = playerXInput.value.trim() || "Jogador X";
    playerOName = playerOInput.value.trim() || "Jogador O";

    startModal.classList.add('hidden');
    gameActive = true;
    updateStatusText();
};

const handleCellClick = (clickedCellEvent) => {
    const clickedCell = clickedCellEvent.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (gameState[clickedCellIndex] !== "" || !gameActive) {
        return;
    }

    handleCellPlayed(clickedCell, clickedCellIndex);
    handleResultValidation();
};

const handleCellPlayed = (clickedCell, clickedCellIndex) => {
    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());
};

const handleResultValidation = () => {
    let roundWon = false;
    for (let i = 0; i <= 7; i++) {
        const winCondition = winningConditions[i];
        let a = gameState[winCondition[0]];
        let b = gameState[winCondition[1]];
        let c = gameState[winCondition[2]];
        if (a === '' || b === '' || c === '') {
            continue;
        }
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        endGame(false);
        return;
    }

    let roundDraw = !gameState.includes("");
    if (roundDraw) {
        endGame(true);
        return;
    }

    handlePlayerChange();
};

const handlePlayerChange = () => {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatusText();
};

const updateStatusText = () => {
    statusText.textContent = currentPlayer === "X" ? playerXName : playerOName;
    statusText.className = `player-${currentPlayer.toLowerCase()}`;
};

const endGame = (draw) => {
    gameActive = false;
    if (draw) {
        modalMessage.textContent = "Empate!";
    } else {
        const winnerName = currentPlayer === "X" ? playerXName : playerOName;
        modalMessage.textContent = `${winnerName} Venceu!`;
    }
    modal.classList.remove('hidden');
};

const restartGame = () => {
    gameActive = true;
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    updateStatusText();
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove('x', 'o');
    });
    modal.classList.add('hidden');
};

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
modalRestart.addEventListener('click', restartGame);
startBtn.addEventListener('click', startGame);
