let timerDisplay = document.getElementById("timer");
let startButton = document.getElementById("start");
let resetButton = document.getElementById("reset");
let stopButton = document.getElementById("stop");


let time = 25 * 60;
let timer = null;
let isRunning = false;

function updateDisplay(){
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
    timerDisplay.innerText = `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
}

startButton.addEventListener("click", () => {
    if(!isRunning){
        isRunning = true;
        timer = setInterval(() => {
            if(time > 0){
                time--;
                updateDisplay();
            }
            else{
                clearInterval(timer);
                alert("Time's Up!");
            }
        }, 1000);
    }
});

stopButton.addEventListener("click", () => {
    clearInterval(timer);
    isRunning = false;
});

resetButton.addEventListener("click", () => {
    clearInterval(timer);
    time = 25 * 60;
    updateDisplay();
    isRunning = false;
});

updateDisplay();