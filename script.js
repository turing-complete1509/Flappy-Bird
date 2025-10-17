const gameContainer = document.querySelector('#game-container');
const bird = document.querySelector('#bird');
const pipes = document.querySelectorAll('.pipe-obstacle');
const gameOverMessage = document.getElementById('game-over-message');

let birdTop = 250;
let gravity = 0.2;
let velocity = 0;
const flapStrength = -5;

let isGameOver = false;
let pipeData = [
    {left : 288},
    {left: 488}
];

const pipeSpeed = 2;
let gameTimerId;

function gameLoop(){
    if(isGameOver){
        return;
    }

    velocity += gravity;
    birdTop += velocity;
    bird.style.top = birdTop + 'px';

    pipes.forEach((pipe,index) => {
        let currentPipe = pipeData[index];

        currentPipe.left -= pipeSpeed;
        pipe.style.left = currentPipe.left + 'px';

        if (currentPipe.left < -52) { 
            currentPipe.left = 288;
        }
    });
    
    checkCollisions();
}

function flap(){
    if(isGameOver){
        return;
    }

    velocity = flapStrength;
}

function checkCollisions(){
    if(birdTop > 472 || birdTop < 0){
        gameOver();
    }

    pipes.forEach(pipe => {
        const topPipe = pipe.querySelector('.pipe-top');
        const bottomPipe = pipe.querySelector('.pipe-bottom');

        const birdRect = bird.getBoundingClientRect();
        const topPipeRect = topPipe.getBoundingClientRect();
        const bottomPipeRect = bottomPipe.getBoundingClientRect();

        const collidesWithTop = (birdRect.right > topPipeRect.left) && (birdRect.left < topPipeRect.right) && (birdRect.top < topPipeRect.bottom);
        const collidesWithBottom = (birdRect.right > bottomPipeRect.left) && (birdRect.left < bottomPipeRect.right) && (birdRect.bottom > bottomPipeRect.top);

        if(collidesWithTop || collidesWithBottom){
            gameOver();
        }

    })
}

function gameOver(){
    clearInterval(gameTimerId);
    isGameOver = true;
    gameOverMessage.style.display = 'block';
}

function resetGame(){
    birdTop = 250;
    velocity = 0;
    bird.style.top = birdTop + 'px';

    pipeData[0].left = 288;
    pipeData[1].left = 488;
    pipes.forEach((pipe,index) => {
        pipe.style.left = pipeData[index].left + 'px';
    });

    isGameOver = false;
    gameOverMessage.style.display = 'none';

    gameTimerId = setInterval(gameLoop, 20);
}

function handleUserInput(){
    if(isGameOver){
        resetGame();
    }else{
        flap();
    }
}

document.addEventListener('keydown', (event) => {
    if(event.code == 'Space'){
        handleUserInput();
    }
})

document.addEventListener('click', handleUserInput);

gameTimerId = setInterval(gameLoop, 20);