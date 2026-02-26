document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(user =>
        user.role === role &&
        user.username === username &&
        user.password === password
    );

    if(validUser){
        // ✅ Save login session
        localStorage.setItem("loggedInUser", JSON.stringify(validUser));

        window.location.href = "dashboard.html";
    } else {
        message.style.color = "red";
        message.textContent = "Invalid Credentials!";
    }
});