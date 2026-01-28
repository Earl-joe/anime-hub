
async function registerUser() {
    const username = document.getElementById("usernameInput").value.trim();
    const password = document.getElementById("passwordInput").value.trim();
    const email = document.getElementById("emailInput").value.trim()
    const errorMessage = document.getElementById("errorMessage");

    if(!username || !password || !email) {errorMessage.textContent = "please fill all fields"; return;}

    console.log("Username:", username, "Email:", email, "Password:", password);

    try {
        const response = await fetch("http://localhost:3000/signup", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ email, password, username})
        });
        
        const data = await response.json();

        if (!response.ok) {
            errorMessage.textContent = "signup failed";
            return;
        }
        alert("Account created successfully! you can now Login.")
        window.location.href = "login.html"
    } catch (error){
        errorMessage.textContent = "something went Wrong. Try again.";
        console.error("Signup fetch error:", error);
    }
}



