const currentUser = JSON.parse(localStorage.getItem("currentUser"));
let users = JSON.parse(localStorage.getItem("users")) || [];

if (!currentUser) {
  alert("Please login first");
  window.location.href = "CClogin.html";
}

// Pre-fill form
document.getElementById("name").value = currentUser.name;
document.getElementById("email").value = currentUser.email;
document.getElementById("phone").value = currentUser.phone;
document.getElementById("role").value = currentUser.role;

document.getElementById("updateForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const updatedName = document.getElementById("name").value.trim();
  const updatedPhone = document.getElementById("phone").value.trim();

  if (!updatedName || !updatedPhone) {
    alert("Please fill all fields");
    return;
  }

  // Update in users array
  users = users.map((user) => {
    if (user.email === currentUser.email) {
      user.name = updatedName;
      user.phone = updatedPhone;
      localStorage.setItem("currentUser", JSON.stringify(user));
    }
    return user;
  });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Profile updated successfully");
  window.location.href = "CCdashboard.html";
});

function goBack() {
  window.location.href = "CCdashboard.html";
}
