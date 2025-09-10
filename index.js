

const grid = document.querySelector(".grid");
const scoreBoard = document.querySelector("#score");

let score = 0;
let timerId;
const diameterOfBall = 20;
const blockHeight = 20;
const blockWidth = 100;

const boardHeight = 300;
const boardWidth = 560;

let xDirection = -2;
let yDirection = 2;

const userStart = [230, 10];
let currentLocation = userStart;

const ballStart = [270, 40];
let ballCurrentLocation = ballStart;


class Block {
    constructor(xAxis, yAxis) {
        this.bottomLeft = [xAxis, yAxis];
        this.bottomRight = [xAxis + blockWidth, yAxis];
        this.topRight = [xAxis + blockWidth, yAxis + blockHeight];
        this.topLeft = [xAxis, yAxis + blockHeight];
    }
}

const blocks = [
    new Block(10, 270),
    new Block(120, 270),
    new Block(230, 270),
    new Block(340, 270),
    new Block(450, 270),
    new Block(10, 240),
    new Block(120, 240),
    new Block(230, 240),
    new Block(340, 240),
    new Block(450, 240),
    new Block(10, 210),
    new Block(120, 210),
    new Block(230, 210),
    new Block(340, 210),
    new Block(450, 210),
]

function drawBlocks() {

    for (let i = 0; i < blocks.length; i++) {

        const block = document.createElement('div');
        block.classList.add('block');
        block.style.left = blocks[i].bottomLeft[0] + "px";
        block.style.bottom = blocks[i].bottomLeft[1] + "px";
        grid.appendChild(block);

    }
}

drawBlocks();

const user = document.createElement("div");
user.classList.add('user');
grid.appendChild(user);
drawUser();

const ball = document.createElement("div");
ball.classList.add('ball');
grid.appendChild(ball);
drawBall();


function drawUser() {
    user.style.left = currentLocation[0] + "px";
    user.style.bottom = currentLocation[1] + "px";
}

function drawBall() {
    ball.style.left = ballCurrentLocation[0] + "px";
    ball.style.bottom = ballCurrentLocation[1] + "px";
}

function moveUser(e) {

    switch (e.key) {

        case 'ArrowLeft':
            if (currentLocation[0] > 0) {
                currentLocation[0] -= 10;
                drawUser();
            }
            break;
        case 'ArrowRight':
            if (currentLocation[0] < (boardWidth - blockWidth)) {
                currentLocation[0] += 10;
                drawUser();
            }
            break;
    }
}

document.addEventListener('keydown', moveUser);

function moveBall() {
    ballCurrentLocation[0] += xDirection;
    ballCurrentLocation[1] += yDirection;
    drawBall();
    collision();
}

timerId = setInterval(moveBall, 30);

function collision() {
    for (let i = 0; i < blocks.length; i++) {

        if (ballCurrentLocation[0] > blocks[i].bottomLeft[0]
            && ballCurrentLocation[0] > blocks[i].bottomRight[0]
            && (ballCurrentLocation[1] + diameterOfBall) > blocks[i].bottomLeft[1]
            && ballCurrentLocation[1] < blocks[i].topLeft[1]
        ) {
            const allBlocks = document.querySelectorAll('.block');
            allBlocks[i].classList.remove('block');
            blocks.splice(i, 1);
            bounceDirection();
            score += 1;
            scoreBoard.innerHTML = score;
            if (blocks.length == 0) {
                scoreBoard.innerHTML = "You have Won!!!";
                clearInterval(timerId);
                document.removeEventListener('keydown', moveUser);
            }
        }
    }

    if (
        ballCurrentLocation[0] >= (boardWidth - diameterOfBall)
        || ballCurrentLocation[0] <= 0
        || ballCurrentLocation[1] >= (boardHeight - diameterOfBall)
    ) {

        bounceDirection();
    }

    if (
        ballCurrentLocation[0] > currentLocation[0]
        && ballCurrentLocation[0] < (currentLocation[0] + blockWidth)
        && (ballCurrentLocation[1] > currentLocation[1]
        && ballCurrentLocation[1] < currentLocation[1] + blockHeight)
    ) {

        bounceDirection();
    }

    if (ballCurrentLocation[1] <= 0) {
        clearInterval(timerId);
        scoreBoard.innerHTML = "You have Lost!!!";
        document.removeEventListener('keydown', moveUser);
    }

    function bounceDirection() {
        if (xDirection === 2 && yDirection === 2) {
            yDirection = -2;
            return;
        }
        if (xDirection === 2 && yDirection === -2) {
            xDirection = -2;
            return;
        }
        if (xDirection === -2 && yDirection === -2) {
            yDirection = 2;
            return;
        }
        if (xDirection === -2 && yDirection === 2) {
            xDirection = 2;
            return;
        }
    }
}