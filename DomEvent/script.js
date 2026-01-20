const body = document.querySelector("body");
const h1 = document.createElement("h1");
h1.textContent = "Click anywhere to change background color";
h1.style.textAlign = "center";
h1.style.paddingTop = "20px";
h1.style.color = "#fff";
body.appendChild(h1);

const btn = document.querySelector("#btn");
// btn.addEventListener("click", ()=>{
//       body.style.backgroundColor = "black"
//       body.style.color = "white"
// })
// btn.addEventListener("dblclick",()=>{
//       body.style.backgroundColor = "grey"
//       body.style.color = "black"
// })
// btn.addEventListener("click", ()=>{
//       const red = Math.floor(Math.random() * 256);
//       const green = Math.floor(Math.random() * 256);
//       const blue = Math.floor(Math.random() * 256);
//       body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
// });

// acha ab bs do color chnage singleclick  krne pe  black and white btn pe
let isBlack = false;
btn.addEventListener("click", () => {
  if (!isBlack) {
    body.style.backgroundColor = "black";
    body.style.color = "white";
    isBlack = true;
  } else {
    body.style.backgroundColor = "white";
    body.style.color = "black";
    isBlack = false;
  }
});

// ab maine jo html me input element banaya main chahata hu ki jab main show pe click kru to password ka value dikhe ya hide pe click kru to password ka value hide ho jaye
// const passwordInput = document.querySelector("#password");
// const toggleBtn = document.querySelector("#toggleBtn");
// toggleBtn.addEventListener("click", ()=>{
//       const type = passwordInput.getAttribute("type");
//       if(type === "password"){
//             passwordInput.setAttribute("type", "text");
//             toggleBtn.textContent = "Hide";
//       }
//       else{
//             passwordInput.setAttribute("type", "password");
//             toggleBtn.textContent = "Show";
//       }
// });

const passwordInput = document.querySelector("#password");
const toggleBtn = document.querySelector("#toggleBtn");

toggleBtn.addEventListener("click", () => {
  const type = passwordInput.getAttribute("type");
  if (type === "password") {
    passwordInput.setAttribute("type", "text");
    toggleBtn.textContent = "hide";
  } else {
    passwordInput.setAttribute("type", "password");
    toggleBtn.textContent = "show";
  }
});
