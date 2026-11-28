```javascript
function showMessage() {
    alert("Welcome to FitTrack!");
}

function trackSteps() {

    let steps = Number(document.getElementById("steps").value);

    if (document.getElementById("steps").value === "" ||
        !Number.isInteger(steps) || steps < 0) {

        document.getElementById("result").innerHTML =
            "Please enter a valid number of steps.";

    } else {

        document.getElementById("result").innerHTML =
            "You completed " + steps + " steps today!";
    }
}

function getAdvice() {

    let advice = [
        "Take a short walk every day.",
        "Drink enough water.",
        "Maintain a regular sleep schedule.",
        "Take breaks from sitting.",
        "Enjoy regular physical activities."
    ];

    let random = Math.floor(Math.random() * advice.length);

    document.getElementById("advice").innerHTML =
        advice[random];
}
```S