function showRegister() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "block";
}

function register() {
  const email = document.getElementById("regEmail").value;
  const username = document.getElementById("regUsername").value;
  const password = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirm").value;
  const error = document.getElementById("regError");

  if (password !== confirm) {
    error.innerText = "Password dan Confirm Password tidak sama!";
    return;
  }

  localStorage.setItem("email", email);
  localStorage.setItem("username", username);
  localStorage.setItem("password", password);

  alert("Register berhasil!");
  showLogin();
}
