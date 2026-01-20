const form = document.querySelector("form");
const error1 = document.querySelector(".error1");
const error2 = document.querySelector(".error2");
const successMsg = document.querySelector("#success-msg");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const span = document.querySelector("#span");

// 🔹 Show / Hide Password (OUTSIDE submit)
span.addEventListener("click", () => {
  const type = password.getAttribute("type");
  if (type === "password") {
    password.setAttribute("type", "text");
    span.textContent = "hide";
  } else {
    password.setAttribute("type", "password");
    span.textContent = "show";
  }
});

// 🔹 Form Submit Validation
form.addEventListener("submit", (dets) => {
  dets.preventDefault();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  const validEmail = emailRegex.test(email.value);
  const validPassword = passwordRegex.test(password.value);

  if (!validEmail) {
    document.querySelector(".error1").style.display = "inline";
  } else {
    document.querySelector(".error1").style.display = "none";
  }

  if (!validPassword) {
    document.querySelector(".error2").style.display = "inline";
  } else {
    document.querySelector(".error2").style.display = "none";
  }

  if (validEmail && validPassword) {
    successMsg.style.display = "block";
  } else {
    successMsg.style.display = "none";
  }
});
