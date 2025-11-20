let usernameStorage = JSON.parse(localStorage.getItem("savedUsername")) || [];
let passwordStorage = JSON.parse(localStorage.getItem("savedPassword")) || [];

function saveUsername(event) {
    event.preventDefault();

    const username = document.getElementById("user_username").value;
    usernameStorage.push(username);
    localStorage.setItem("savedUsername", JSON.stringify(usernameStorage));

    const password = document.getElementById("user_password").value;
    passwordStorage.push(password);
    localStorage.setItem("savedPassword", JSON.stringify(passwordStorage));
    alert("Saved!");

    window.location.href = "index.html";
}
