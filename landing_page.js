let usernames = JSON.parse(localStorage.getItem("savedUsername")) || [];
let passwords = JSON.parse(localStorage.getItem("savedPassword")) || [];

function login(event) {
    event.preventDefault();
    
    const userInput_username = document.getElementById("user_username").value.trim();
    const userInput_password = document.getElementById("user_password").value.trim();
    const messageBox = document.getElementById("loginMessage");

    const usernameIndex = usernames.indexOf(userInput_username);

    if (usernameIndex !== -1 && passwords[usernameIndex] === userInput_password) {
        messageBox.style.color = "green";
        messageBox.textContent = "✅ Logged in! Redirecting...";
    
        setTimeout(() => {
            window.location.href = "main_page.html";
        }, 2000);
    } else {
        messageBox.style.color = "red";
        messageBox.textContent = "❌ Invalid username or password.";
    }
}