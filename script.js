let canvas = document.getElementById("canvas");
let blockSize = 25;
let row = 35;
let col = 35;
let canvasWidth = col * blockSize;
let canvasHeight = row * blockSize;
canvas.width = canvasWidth;
canvas.height = canvasHeight;
canvas.style.backgroundColor = "black";
canvas.style.border = "20px solid gray";
canvas.style.display = "none"
let ctx = canvas.getContext("2d");

let score = 0;
let scoreElement = document.getElementById("score");
let startEl = document.querySelector(".start");
let buttonPlay = document.getElementById("buttonPlay")
let gameOverEl = document.querySelector(".game-over");
let buttonPlayAgain = document.getElementById("buttonPlayAgain");
let finalScore = document.getElementById("finalScore");
let sideEl= document.querySelector(".side");
gameOverEl.style.display = "none";
scoreElement.innerHTML = score;


let isStart = false;
let isGameOver = false;




let interval;

let snake = [
    { x: 0, y: 2 },
    { x: 0, y: 1 },
    { x: 0, y: 0 },
];

let fruit;

let snakeDirection = "D";
let nextDirection = "D";



buttonPlay.addEventListener("click", () => {
    isStart = true;
    isGameOver = false;
    startEl.style.display = "none";
    canvas.style.display = "inline-block";
    start();
})

buttonPlayAgain.addEventListener("click", () => {

    snake = [
        { x: 0, y: 2 },
        { x: 0, y: 1 },
        { x: 0, y: 0 },

    ];



    score = 0;
    scoreElement.innerHTML = score;
    snakeDirection = "D";
    nextDirection = "D";
    isStart = true;
    isGameOver = false;
    canvas.style.display = "inline-block";
    gameOverEl.style.display = "none";
    start()
})

function start() {
    if (!isStart && !isGameOver) {
        canvas.style.display = "none";
        startEl.style.display = "block"
        sideEl.style.display = "none";
    }
    if (isStart && !isGameOver) {
        sideEl.style.display = "block";

        fruit = addFruit();
        interval = setInterval(() => {
            move();
            draw();
        }, 100);
    }
    if (!isStart && isGameOver) {
        startEl.style.display = "none";
        canvas.style.display = "none";
        sideEl.style.display = "none";
        gameOverEl.style.display = "block"
        finalScore.innerHTML = score;
    }
}

start();

function draw() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight)
    for (let i = snake.length - 1; i >= 0; i--) {
        let s = snake[i];
        if (i == 0) {
            ctx.fillStyle = "blue"
        } else {
            ctx.fillStyle = "cyan";
        }

        ctx.fillRect(s.x * blockSize, s.y * blockSize, blockSize, blockSize)
    }

    ctx.fillStyle = "red";
    ctx.fillRect(fruit.x * blockSize, fruit.y * blockSize, blockSize, blockSize);
}

function addFruit() {
    while (true) {
        let randomX = Math.floor(Math.random() * col);
        let randomY = Math.floor(Math.random() * row);
        let bool = false;
        for (let s of snake) {
            if (randomX == s.x && randomY == s.y) {
                bool = true;
                break;
            }
        }

        if (!bool) {
            return { x: randomX, y: randomY };
        }
    }
}

function move() {

    snakeDirection = nextDirection;

    let newX;
    let newY;

    if (snakeDirection == "D") {
        newX = 0;
        newY = 1;
    }
    if (snakeDirection == "U") {
        newX = 0;
        newY = -1;
    }
    if (snakeDirection == "R") {
        newX = 1;
        newY = 0;
    }
    if (snakeDirection == "L") {
        newX = -1;
        newY = 0;
    }

    let head = snake[0];

    snake.unshift({ x: head.x + newX, y: head.y + newY });


    let newHead = snake[0];
    if (newHead.x == fruit.x && newHead.y == fruit.y) {
        fruit = addFruit();
        score += 20;
        scoreElement.innerHTML = score;
    } else {
        snake.pop();
    }

    if (newHead.x < 0) {
        snake[0].x = col;
    }
    if (newHead.x > col) {
        snake[0].x = 0;
    }
    if (newHead.y < 0) {
        snake[0].y = row;
    }
    if (newHead.y > row) {
        snake[0].y = 0;
    }

    for (let i = snake.length - 1; i > 0; i--) {
        let s = snake[i];
        if (newHead.x == s.x && newHead.y == s.y) {
            clearInterval(interval);
            isGameOver = true;
            isStart = false;
            start();

        }
    }
}

document.addEventListener("keydown", (e) => {
    if ((e.code == "ArrowUp" || e.code == "KeyW") && snakeDirection !== "D") {
        nextDirection = "U";
    }
    if ((e.code == "ArrowDown" || e.code == "KeyS") && snakeDirection !== "U") {
        nextDirection = "D";

    }
    if ((e.code == "ArrowRight" || e.code == "KeyD") && snakeDirection !== "L") {
        nextDirection = "R";

    }
    if ((e.code == "ArrowLeft" || e.code == "KeyA") && snakeDirection !== "R") {
        nextDirection = "L";

    }
})