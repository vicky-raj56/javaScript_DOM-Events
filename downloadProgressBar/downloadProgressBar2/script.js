// const progressBar = document.querySelector("#progressBar");
// const progressText = document.querySelector("#progressText");

// // button select
// const startBtn = document.querySelector("#startBtn");
// const pauseBtn = document.querySelector("#pauseBtn");
// const resetBtn = document.querySelector("#resetBtn");
// const downloadSec = 5; // mujhay itna second me downlaod kerna h
// let progressCount = 0; // kitna percent krna h download

// startBtn.addEventListener("click", () => {
//   const clear = setInterval(
//     () => {
//       if (progressCount < 100) {
//         progressCount++;
//         progressBar.style.width = `${progressCount}%`;
//         progressText.textContent = `${progressCount}%`;
//        } else {
//      document.querySelector("h2").textContent = "Downloaded."
//         clearInterval(clear);
//       }
//     },
//     (downloadSec * 1000) / 100,
//   );

//   // pause btn
//   pauseBtn.addEventListener("click", () => {
//     progressBar.style.width = `${progressCount}%`;
//     progressText.textContent = `${progressCount}%`;
//     clearInterval(clear);
//   });

//   // Rset btn
//   resetBtn.addEventListener("click", () => {
//     progressCount = 0;
//     progressBar.style.width = `${progressCount}%`;
//     progressText.textContent = `${progressCount}%`;
//     clearInterval(clear);
//   });
// });

// this code  modify by chatgpt

const progressBar = document.querySelector("#progressBar");
const progressText = document.querySelector("#progressText");

// buttons
const startBtn = document.querySelector("#startBtn");
const pauseBtn = document.querySelector("#pauseBtn");
const resetBtn = document.querySelector("#resetBtn");

const downloadSec = 5; // kitne second me download complete hoga
let progressCount = 0;
let intervalId = null;

// START
startBtn.addEventListener("click", () => {
  // agar already running hai to dobara start na ho
  if (intervalId !== null) return;

  intervalId = setInterval(
    () => {
      if (progressCount < 100) {
        progressCount++;
        progressBar.style.width = `${progressCount}%`;
        progressText.textContent = `${progressCount}%`;
        console.log(intervalId);
      } else {
        progressText.textContent = "Download Completed ✅";
        clearInterval(intervalId);
        intervalId = null;
      }
    },
    (downloadSec * 1000) / 100,
  );
});

// PAUSE
pauseBtn.addEventListener("click", () => {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
});

// RESET
resetBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;

  progressCount = 0;
  progressBar.style.width = "0%";
  progressText.textContent = "0%";
});
