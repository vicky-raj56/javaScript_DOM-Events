const inputField = document.querySelectorAll(".input");
const form = document.querySelector("form");
const main = document.querySelector("#main");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const container = document.createElement("div");
  container.classList.add("container");
  const profileName = document.createElement("div");
  profileName.classList.add("profile");
  const img = document.createElement("img");
  img.classList.add("img");
  profileName.append(img);
  const h3 = document.createElement("h3");
  h3.classList.add("title");
  const p1 = document.createElement("p");
  p1.classList.add("title");
  const p2 = document.createElement("p");
  p2.classList.add("title");

  container.append(profileName);

  inputField.forEach((val) => {
    img.src = event.target.value;
    h3.textContent = event.target.value;
    p1.textContent = event.target.value;
    p2.textContent = event.target.value;
    main.append(container);

    container.append(h3);
    container.append(p1);
    container.append(p2);
  });
});

// character counet toatal typing

const inputFieldd = document.querySelector("#inputField");
const charCount = document.querySelector("#char-count");
const countSpan = document.querySelector("span");

inputFieldd.addEventListener("input", (event) => {

  countSpan.textContent = inputFieldd.value.length 
 
});
