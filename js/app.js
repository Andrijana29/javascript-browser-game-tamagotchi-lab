/*-------------------------------- Pseudocode --------------------------------*/



/*-------------------------------- Constants --------------------------------*/
const state = {
    boredom: 0,
    hunger: 0,
    sleepiness: 0
  };
const formattedTime = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
document.getElementById("timerDisplay").textContent = formattedTime;
 // Start the timer
 const timerInterval = setInterval(updateTimerDisplay, 1000); // Update every second

/*---------------------------- Variables (state) ----------------------------*/
let timer = 60s;
      function formatTime(unit) {
        return unit < 10 ? "0" + unit : unit;
    }

    function updateTimerDisplay() {
        seconds++;
        if (seconds === 60) {
            seconds = 0;
        }}

let gameOver = false;
if (player.health <= 0) { gameOver = true; }
if (!gameOver) { // Allow player to move }
if (gameOver) {
    // Display "Game Over" message to the player
    console.log("Game Over! You lost.")
if (gameOver && Input.isKeyPressed("R")) { gameOver = false; resetGame(); }

/*------------------------ Cached Element References ------------------------*/
const boredomStatEl
const hungerStatEl
const sleepinessStatEl
const gameMessageEl
const resetBtnEl

/*-------------------------------- Functions --------------------------------*/
function initApp(
    function myRepeatingFunction() {
        console.log("This message repeats every 2 seconds.");
      }
)   let timerId = setInterval(myRepeatingFunction, 2000);
    console.log("Application initialized!");
    setTimeout(() => {
        clearInterval(timerId);
        console.log("Interval stopped after 10 seconds.");
      }, 10000);
      function runGame() {
        console.log("Game is running!");
      }
      
      setInterval(runGame, 2000);
      function render() {
        console.log("Rendering content...");
      }
      render();

/*----------------------------- Event Listeners -----------------------------*/


