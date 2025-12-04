
let timer = document.getElementById('timer');
let scoreDisplay = document.getElementById('score');
let gameGrid = document.getElementById('game-grid');
let gameStarted = false;
let gamePaused = false;
let timeInterval;
let minutes = 2;
let seconds = 0;
let score = 0;
let cardValues = [];
let revealedCards = [];
let matchedPairs = 0;
let totalPairs = 18; 


const symbols = [
    'Black_Panther.png', 'Blade.png', 'Groot.png', 
    'Human_Torch.png', 'Iron_Fist.png', 'Iron_Man.png',
    'Loki_Hero.png', 'Magneto.png', 'Moon_Knight.png',
    'Namor.png', 'Rocket_Raccoon.png', 'Spider-Man.png',
    'Star-Lord.png', 'The_Punisher.png', 'The_Thing.png',
    'Ultron.png', 'Winter_Soldier.png', 'Wolverine.png'
];


function createGameBoard() {
    cardValues = [];
    gameGrid.innerHTML = '';
    

    for (let i = 0; i < totalPairs; i++) {
        cardValues.push(symbols[i]);
        cardValues.push(symbols[i]);
    }
    

    shuffleCards();
    
    
    for (let i = 0; i < 36; i++) {
        let card = document.createElement('button');
        card.className = 'card';
        card.id = 'card' + i;
        card.innerHTML = '?';
        card.style.backgroundImage = 'none';
        card.onclick = () => revealCard(i);
        gameGrid.appendChild(card);
    }
}


function shuffleCards() {
    for (let i = cardValues.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [cardValues[i], cardValues[j]] = [cardValues[j], cardValues[i]];
    }
}


function revealCard(index) {
    if (!gameStarted || gamePaused) return;
    if (revealedCards.length >= 2) return;
    
    let card = document.getElementById('card' + index);
    if (card.classList.contains('revealed') || card.classList.contains('matched')) return;
    
   
    card.style.backgroundImage = `url('img/${cardValues[index]}')`;
    card.style.backgroundSize = 'cover';
    card.style.backgroundPosition = 'center';
    card.style.backgroundRepeat = 'no-repeat';
    card.innerHTML = '';
    card.classList.add('revealed');
    revealedCards.push({index: index, symbol: cardValues[index], element: card});
    
    if (revealedCards.length === 2) {
        setTimeout(checkMatch, 800);
    }
}


function checkMatch() {
    let card1 = revealedCards[0];
    let card2 = revealedCards[1];
    
    if (card1.symbol === card2.symbol) {
        
        card1.element.classList.add('matched');
        card2.element.classList.add('matched');
        score++;
        matchedPairs++;
        scoreDisplay.textContent = score;
        
        
        if (matchedPairs === totalPairs) {
            endGame('¡Felicidades! Has completado el memorama');
        }
    } else {
      
        card1.element.style.backgroundImage = 'none';
        card2.element.style.backgroundImage = 'none';
        card1.element.innerHTML = '?';
        card2.element.innerHTML = '?';
        card1.element.classList.remove('revealed');
        card2.element.classList.remove('revealed');
    }
    
    revealedCards = [];
}


function startGame() {
    if (gameStarted && !gamePaused) return;
    
    if (!gameStarted) {
        createGameBoard();
        gameStarted = true;
    }
    
    gamePaused = false;
    timeInterval = setInterval(updateTimer, 1000);
    
    document.getElementById('start-btn').textContent = 'Continuar';
}


function pauseGame() {
    if (!gameStarted) return;
    
    gamePaused = true;
    clearInterval(timeInterval);
}

function updateTimer() {
    timer.textContent = minutes + ':' + (seconds < 10 ? '0' + seconds : seconds);
    
    if (seconds === 0) {
        if (minutes === 0) {
            endGame('Se acabó el tiempo');
            return;
        }
        minutes--;
        seconds = 59;
    } else {
        seconds--;
    }
}


function endGame(message) {
    gameStarted = false;
    gamePaused = false;
    clearInterval(timeInterval);
    
    
    let allCards = document.querySelectorAll('.card');
    allCards.forEach(card => {
        card.classList.add('disabled');
        card.onclick = null;
    });
    
    setTimeout(() => {
        alert(message);
    }, 500);
}


function resetGame() {
    gameStarted = false;
    gamePaused = false;
    clearInterval(timeInterval);
    
    minutes = 2;
    seconds = 0;
    score = 0;
    matchedPairs = 0;
    revealedCards = [];
    
    timer.textContent = '2:00';
    scoreDisplay.textContent = '0';
    document.getElementById('start-btn').textContent = 'Comenzar';
    
 
    let allCards = document.querySelectorAll('.card');
    allCards.forEach(card => {
        card.style.backgroundImage = 'none';
        card.classList.remove('revealed', 'matched', 'disabled');
    });
    
    createGameBoard();
}


window.onload = function() {
    createGameBoard();
};