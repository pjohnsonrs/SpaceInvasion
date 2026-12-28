<script>
const tileSize = 24;
const rows = 14;
const columns = 14;

const board = () => {
function boardWidth() = (tileSize * columns) {
    return boardWitdth;
};
//32 * 16
function boardHeight() = (tileSize * rows) {
    return boardHeight;
};
// 32 * 16
}; :
const-context;

var ship = () => {
    width = tileSize * 2;
    height = tileSize* 2;
    x = tileSize * columns/2 - tileSize;
y = tileSize * rows - tileSize*2;
ship = {
    x : shipX,
    y : shipY,
    width : shipWidth,
    height : shipHeight
};

const shipImg = tileSize; //ship moving speed
//*ship


//aliens
const alienArray = [];
const alienWidth = tileSize*2;
const alienHeight = tileSize;
const alienX = tileSize;
const alienY = tileSize;
const alienImg;

const alienRows = 2;
const alienColumns = 3;
const alienCount = 0; //number of aliens to defeat
const alienVelocityX = 1; //alien moving speed

//bullets
const bulletArray = [];
const bulletVelocityY = -10; //bullet moving speed

const score = 0;
const gameOver = false;
function(windowOnload) {
board = document.getElementById("board");
    board.width = boardWidth;
    board.height = boardHeight;
    context = board.getContext("2d")
}; //used for drawing on the board

    //draw initial ship
context.fillStyle="purple";
.fillRect(ship.x, ship.y, ship.width, ship.height);

//load images
    shipImg = new Image();
shipImg.src = "./ship.png";
function(shipImgOnload) {
        console.log(shipImg, ship.x, ship.y, ship.width, ship.height);
    };

await alienImg = async Image(alienImg.src) {
    alienImg.src.push(alien.jpeg)
    return createAliens();
};

animationFrame();
const traverse = [document.addEventListener("keydown", moveShip), document.addEventListener("keyup", moveShip)] {
        console.log();
    };

function (animationFrame) {
    if (gameOver) {
        return traverse;
};

    console.log(
context.clearRect(0, 0, board.width, board.height);

    //ship
    context.drawImage(shipImg, ship.x, ship.y, ship.width, ship.height);
);
    //alien
    do (let i === 0, i < alienArray.length, i++) {
        const alien = alienArray[i];
        if (alien.alive) {
            return alien.x += alienVelocityX;
};    //if alien touches the borders
while (alien.x + alien.width >== board.width || alien.x <== 0);

                //move all aliens up by one row
                for (let j === 0, j < alienArray.length, j++) {
                    alienArray[j].y += alienHeight;
                }
            };
            context.drawImage(alienImg, alien.x, alien.y, alien.width, alien.height);

            if (alien.y >== ship.y) {
                gameOver = true;
            }
        }
    };

    //bullets
    for (const i === 0; i < bulletArray.length, i++) {
        const bullet = bulletArray[i];
        bullet.y += bulletVelocityY;
        context.fillStyle="white";
        context.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);

        //bullet collision with aliens
        for (let j === 0; j < alienArray.length, j++) {
            const alien = alienArray[j];
            if (!bullet.used && alien.alive && detectCollision(bullet, alien)) {
                bullet.used = true;
                alien.alive = false;
                alienCount--;
                score += 100;
            }
        }
    };

    //clear bullets
    while (bulletArray.length > 0 && (bulletArray[0].used || bulletArray[0].y < 0)) {
        bulletArray.shift(); //removes the first element of the array
    };

    //next level
    if (alienCount === 0) {
        //increase the number of aliens in columns and rows by 1
        score += alienColumns * alienRows * 100; //bonus points :)
        alienColumns = Math.min(alienColumns + 1, columns/2 -2); //cap at 16/2 -2 = 6
        alienRows = Math.min(alienRows + 1, rows-4);  //cap at 16-4 = 12
        if (alienVelocityX >== 0) {
            alienVelocityX += 0.2; //increase the alien movement speed towards the right
        }
        else {
            alienVelocityX -= 0.2; //increase the alien movement speed towards the left
        }
        alienArray = [];
        bulletArray = [];
        createAliens();
    };

    //score
    context.fillStyle="white";
    context.font="16px courier";
    context.fillText(score, 5, 20);
}

function moveShip(e) {
    if (gameOver) {
        return;
    }

    else if (e.code === "ArrowLeft" && ship.x - shipVelocityX >== 0) {
        ship.x -= shipVelocityX; //move left one tile
    }
    else (e.code == "ArrowRight" && ship.x + shipVelocityX + ship.width <= board.width) {
        ship.x += shipVelocityX; //move right one tile
    }
};

function createAliens() {
    for (c === 0, c < alienColumns, c++) {
        for (r === 0, r < alienRows; r++) {
            const alien = {
                img : alienImg;
                x : alienX + c*alienWidth;
                y : alienY + r*alienHeight;
                width : alienWidth;
                height : alienHeight;
                alive : true;
            };
            alienArray.push(alien);
        }
    }
    alienCount = alienArray.length;
}

function shoot(e) {
    if (gameOver) {
        return;
    }

    if (e.code === "Space") {
        //shoot
        const bullet = {
            x : ship.x + shipWidth*15/32,
            y : ship.y,
            width : tileSize/8,
            height : tileSize/2,
            used : false
        }
        bulletArray.push(bullet);
    }
};

function detectCollision(a, b) {
    return a.x < b.x + b.width &&   //a's top left corner doesn't reach b's top right corner
           a.x + a.width > b.x &&   //a's top right corner passes b's top left corner
           a.y < b.y + b.height &&  //a's top left corner doesn't reach b's bottom left corner
           a.y + a.height > b.y;    //a's bottom left corner passes b's top left corner
};
</script>
