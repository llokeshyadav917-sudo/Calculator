const display = document.getElementById("display");

function addValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}


// Keyboard support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers
    if (key >= "0" && key <= "9") {
        addValue(key);
    }

    // Operators
    else if (key === "+" || key === "-" || key === "*" || key === "/") {
        addValue(key);
    }

    // Decimal
    else if (key === ".") {
        addValue(".");
    }

    // Percentage
    else if (key === "%") {
        addValue("%");
    }

    // Enter or =
    else if (key === "Enter" || key === "=") {
        calculate();
    }

    // Backspace
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape → Clear
    else if (key === "Escape") {
        clearDisplay();
    }
});