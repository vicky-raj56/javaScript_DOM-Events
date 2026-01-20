const progressBar = document.querySelector(".progress-bar");
const percentage = document.querySelector(".percentage");
const btn = document.querySelector(".btn");
const second = 5;
let count = 0;

btn.addEventListener("click", () => {
  setInterval(
    () => {
      // console.log("joi")
      if (count <= 100) {
        progressBar.style.width = `${count}%`;
        percentage.textContent = `${count}%`;
        count++;
      }
    },
    (second * 1000) / 100,
  );
});
