const boxes = document.querySelectorAll(".box");
const scoreDisplay = document.querySelector("#score");
const timerDisplay = document.querySelector("#time-left");
const start = document.querySelector("#start");
const restart = document.querySelector("#restart");

let score = 0;
let currentBox = null;
let timerId = null;
let countDownTimerId = null;
let timeLeft = 30;

const characters = [
    "images/stitch.png",
    "images/olaf.png",
    "images/groot.png"
];

// Randomly place a character
function randomBox() {

    boxes.forEach(box => {
        box.classList.remove("mole");
        box.style.backgroundImage = "";
    });

    let randomIndex = Math.floor(Math.random() * boxes.length);
    let selectedBox = boxes[randomIndex];

    let randomCharacter =
        characters[Math.floor(Math.random() * characters.length)];

    selectedBox.style.backgroundImage = `url(${randomCharacter})`;
    selectedBox.style.backgroundSize = "100% 100%";
    selectedBox.style.backgroundRepeat = "no-repeat";
    selectedBox.style.backgroundPosition = "center";
    selectedBox.classList.add("mole");

    currentBox = selectedBox.id;
}

// Score when box is clicked
boxes.forEach(box => {

    box.addEventListener("click", () => {

        if(box.id === currentBox){

            if(box.style.backgroundImage.includes("stitch")){
                score += 10;
            }
            else if(box.style.backgroundImage.includes("olaf")){
                score += 20;
            }
            else{
                score += 30;
            }

            scoreDisplay.textContent = score;
            currentBox = null;
            box.classList.remove("mole");
            box.style.backgroundImage = "";
        }

    });

});

// Timer countdown
function countDown() {

    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {

        clearInterval(timerId);
        clearInterval(countDownTimerId);

        boxes.forEach(box => {
            box.classList.remove("mole");
            box.style.backgroundImage = "";
        });

        alert(`Game Over!\nYour score is ${score}`);
    }
    currentBox = null;

}

// Start game
start.addEventListener("click", () => {

    score = 0;
    timeLeft = 30;

    scoreDisplay.textContent = score;
    timerDisplay.textContent = timeLeft;

    clearInterval(timerId);
    clearInterval(countDownTimerId);

    timerId = setInterval(randomBox, 700);
    countDownTimerId = setInterval(countDown, 1000);

});

// Restart game
restart.addEventListener("click", () => {

    score = 0;
    timeLeft = 30;

    scoreDisplay.textContent = score;
    timerDisplay.textContent = timeLeft;

    clearInterval(timerId);
    clearInterval(countDownTimerId);

    boxes.forEach(box => {
        box.classList.remove("mole");
        box.style.backgroundImage = "";
    });

    timerId = setInterval(randomBox, 700);
    countDownTimerId = setInterval(countDown, 1000);

});