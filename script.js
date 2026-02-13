let display = document.getElementById("display");

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        document.getElementById("login-box").classList.add("hidden");
        document.getElementById("calculator-box").classList.remove("hidden");
    }
    if(user === "bhanu"&& pass === "1212"){
        document.getElementById("login-box").classList.add("hidden");
        document.getElementById("calculator-box").classList.remove("hidden");
    } else {
        document.getElementById("error").innerText = "Invalid username or password!";
        document.getElementById("error").style.color = "red";
    }
}

function logout() {
    document.getElementById("calculator-box").classList.add("hidden");
    document.getElementById("login-box").classList.remove("hidden");
    clearDisplay();
}

function press(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        display.value = Function('"use strict";return (' + display.value + ')')();
    } catch {
        display.value = "Error";
    }
}
