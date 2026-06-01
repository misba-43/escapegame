
const app = document.getElementById("app");

let inventory = [];
let score = 0;

let noteFound = false;
let safeUnlocked = false;
let flashlightFound = false;
let timeLeft = 300;
let timer;
const clickSound = new Audio("sounds/click.mp3");
const successSound = new Audio("sounds/success.mp3");
const unlockSound = new Audio("sounds/unlock.mp3");
const winSound = new Audio("sounds/win.mp3");
const gameoverSound = new Audio("sounds/gameover.mp3");

function playSound(sound){
    sound.currentTime = 0;
    sound.play();
}
function startTimer() {

    timer = setInterval(function () {

        timeLeft--;

        if (document.getElementById("timer")) {

            let minutes = Math.floor(timeLeft / 60);
            let seconds = timeLeft % 60;

            document.getElementById("timer").innerText =
                "time left: " +
                String(minutes).padStart(2, "0") +
                ":" +
                String(seconds).padStart(2, "0");
        }

        if (timeLeft <= 0) {

            clearInterval(timer);

            gameoverSound.play();

            app.innerHTML = `
                <h1>game over</h1>
                <p>time is up!</p>
                <button onclick="restartGame()">
                    try again
                </button>
            `;
        }

    }, 1000);
}

showHome();

function showHome() {

app.innerHTML = `
    <img src="images/logo.png" alt="logo" width="180">

    <h1>escape room</h1>

    <p>can you escape all rooms?</p>

    <button onclick="showRoom1()">start game</button>
`;

}

function showRoom1() {

if (!timer) {
    startTimer();
}
app.innerHTML = `
    <div class="room1-bg">

    <h1>room 1</h1>
	<p id="timer">time left: 05:00</p>

    <p>search the room for clues</p>

    <div class="room">
        <button onclick="checkTable()">table</button>
        <button onclick="checkDrawer()">drawer</button>
        <button onclick="checkPainting()">painting</button>
    </div>

    <div class="inventory">
        <h3>inventory</h3>
       ${inventory.includes("key")
    ? '<img src="images/key.png" width="60">'
    : '<p>empty</p>'} 
    </div>

    <p>score: ${score}</p>

    </div>
`;

}


function checkTable() {
    clickSound.play();
    alert("nothing useful on the table");
}
function checkPainting() {

    if (!inventory.includes("key")) {

        inventory.push("key");
        score += 10;
	successSound.play();

        alert("you found a key behind the painting");

    } else {

        alert("you already collected the key");
    }

    showRoom1();
}

function checkDrawer() {

    if (!inventory.includes("key")) {

        alert("drawer is locked");

        return;
    }

    app.innerHTML = `
        <h1>drawer puzzle</h1>

        <p>what has keys but no locks?</p>

        <input
            type="text"
            id="answer"
            placeholder="enter answer"
        >

        <br>

        <button onclick="checkPuzzle1()">submit</button>
    `;
}

function checkPuzzle1() {

    const answer =
        document.getElementById("answer")
        .value
        .trim()
        .toLowerCase();

    if (answer === "keyboard") {

        score += 20;

        alert("correct answer");
	successSound.play();
        showRoom2();

    } else {

        gameoverSound.play();
	alert("wrong answer");
    }
}

function showRoom2() {

app.innerHTML = `
    <div class="room2-bg">

    <h1>room 2</h1>
	<p id="timer"></p>

    <p>Click note for clue and unlock safe</p>

    <div class="room">
        <button onclick="checkBookshelf()">bookshelf</button>
        <button onclick="checkNote()">note</button>
        <button onclick="checkSafe()">safe</button>
    </div>

    <div class="inventory">
        <h3>inventory</h3>
        <p>${inventory.join(", ")}</p>
    </div>

    <p>score: ${score}</p>

    </div>
`;
}

function checkNote() {

    if (!noteFound) {

        noteFound = true;
        score += 10;

        alert("clue found: number 7");

    } else {

        alert("clue already collected");
    }
}

function checkBookshelf() {

    let answer = prompt("what comes after 24?");

    if (answer === "25") {

        safeUnlocked = true;
	score += 20;
	unlockSound.play();
	
        alert("correct! safe unlocked");

    } else {

        gameoverSound.play();
	alert("wrong answer");
    }
}

function checkSafe() {

    if (!safeUnlocked) {

        alert("safe is locked");

        return;
    }

    showRoom3();
}

function showRoom3() {

app.innerHTML = `
    <div class="room3-bg">

    <h1>room 3</h1>
	<p id="timer"></p>



    <p>find the flashlight clue is in wall</p>

    <div class="room">
        <button onclick="checkBox()">box</button>
        <button onclick="checkWall()">wall</button>
        <button onclick="checkDoor()">door</button>
    </div>
	${inventory.includes("key")
    ? '<img src="images/key.png" width="60">'
    : ''}

${inventory.includes("flashlight")
    ? '<img src="images/flashlight.png" width="60">'
    : ''}

    <div class="inventory">
        <h3>inventory</h3>
        
    </div>

    <p>score: ${score}</p>

    </div>
`;
}

function checkBox() {

    if (!flashlightFound) {

        flashlightFound = true;

        inventory.push("flashlight");

        score += 20;
	successSound.play();

        alert("you found a flashlight");

    } else {

        alert("already collected");
    }

    showRoom3();
}

function checkWall() {

    if (!flashlightFound) {

        alert("too dark to see");

    } else {

        alert("hidden clue: number 3");
    }
}

function checkDoor() {

    if (!flashlightFound) {

        alert("find the flashlight first");

        return;
    }

    showFinalDoor();
}

function showFinalDoor() {

    app.innerHTML = `
        <h1>final door</h1>

        <img src="images/door.png" alt="door" width="200">

        <p>use the clues from previous rooms</p>

        <input
            type="text"
            id="finalcode"
            placeholder="enter code"
        >

        <br>

        <button onclick="checkFinalCode()">
            unlock door
        </button>
    `;
}

function checkFinalCode() {

    const code =
        document.getElementById("finalcode")
        .value
        .trim();

    if (code === "73") {

        
	score += 50;

	winSound.play();

	showWin();
    } else {

        gameoverSound.play();
	alert("wrong answer");
    }
}

function showWin() {

    app.innerHTML = `
        <img src="images/logo.png" alt="logo" width="180">

        <h1>you escaped!</h1>

        <p>final score: ${score}</p>

        <button onclick="restartGame()">
            play again
        </button>
    `;
}

function restartGame() {
clearInterval(timer);
timer = null;
timeLeft = 300;
    inventory = [];
    score = 0;

    noteFound = false;
    safeUnlocked = false;
    flashlightFound = false;

    showHome();
}