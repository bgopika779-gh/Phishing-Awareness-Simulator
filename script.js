
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username.trim() !== "" && password.trim() !== "") {

        message.style.color = "green";
        message.textContent = "Login Successful! Welcome " + username;

    } else {

        message.style.color = "red";
        message.textContent = "Please enter all details.";

    }

});
