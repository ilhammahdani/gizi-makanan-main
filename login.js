document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("errorMsg");

  // Ganti username & password sesuai kebutuhanmu
  const validUser = "ilhammahdani";
  const validPass = "2222105091";

  if (username === validUser && password === validPass) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "index.html";
  } else {
    errorMsg.style.display = "block";
  }
});
