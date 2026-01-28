async function authenticate() {
  const email = document.getElementById("emailInput").value.trim();
  const password = document.getElementById("passwordInput").value.trim();
  const errorMessage = document.getElementById("errorMessage");

  errorMessage.textContent = ""; // Clear previous error

  if (!email || !password) {
    errorMessage.textContent = "Please fill all fields";
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      errorMessage.textContent = data.message || "Login failed";
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.username)

    // SUCCESS — you can store token or redirect
    alert("Login successful!");

    // Example redirect
    window.location.href = "dashboard.html";

  } catch (error) {
    errorMessage.textContent = "Something went wrong. Try again.";
    console.log(error);
  }
}
