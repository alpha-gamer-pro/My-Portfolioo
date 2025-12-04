const correctUsername = "admin";
const correctPassword = "12345";

const loginForm = document.getElementById("LoginForm");
const usernameInput = loginForm.querySelector('input[type="text"]');
const passwordInput = loginForm.querySelector('input[type="password"]');
const errorMsg = document.getElementById("error-msg");

loginForm.addEventListener("submit", function (e) {
  e.preventDefault(); // prevent default submission

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (username === correctUsername && password === correctPassword) {
    window.location.href = "index.html"; // redirect if correct
  } else {
    errorMsg.textContent = "Incorrect username or password!";
    errorMsg.classList.add("show");

    setTimeout(() => {
      errorMsg.classList.remove("show");
    }, 3000);
  }
});
