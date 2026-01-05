document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  if (!emailPattern.test(email)) {
    alert("Invalid email format");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find((u) => u.email === email);

  if (!user) {
    alert("No account found. Please register.");
    return;
  }

  if (user.password !== password) {
    alert("Incorrect password");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));

  alert("Login successful");
  window.location.href = "CCdashboard.html";
});
