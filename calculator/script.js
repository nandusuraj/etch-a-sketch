
// Mathematical functions

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }

    return a / b;
}


// Operate function

function operate(operator, a, b) {
    let result;

    if (operator === "+") result = add(a, b);
    else if (operator === "-") result = subtract(a, b);
    else if (operator === "*") result = multiply(a, b);
    else if (operator === "/") result = divide(a, b);
    else return "Wrong operator";

    if (typeof result === "string") {
        return result;
    }

    return Number(result.toFixed(10));
}


// DOM elements

const display = document.querySelector("#display");

const digitButtons = document.querySelectorAll(".digit");
const operatorButtons = document.querySelectorAll(".operator");

const equalsButton = document.querySelector(".equals");
const clearButton = document.querySelector(".clear");
const decimalButton = document.querySelector(".decimal");


// Calculator state

let currentNumber = "";
let firstNumber = null;
let operator = null;
let justCalculated = false;


// Digit buttons

digitButtons.forEach(button => {
    button.addEventListener("click", () => {

        if (justCalculated) {
            currentNumber = "";
            firstNumber = null;
            operator = null;
            justCalculated = false;
        }

        currentNumber += button.textContent;
        display.textContent = currentNumber;
    });
});


// Operator buttons

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {

        if (currentNumber === "" && firstNumber !== null) {
            operator = button.textContent;
            justCalculated = false;
            return;
        }

        if (
            firstNumber !== null &&
            operator !== null &&
            currentNumber !== ""
        ) {
            let result = operate(
                operator,
                firstNumber,
                Number(currentNumber)
            );

            if (typeof result === "string") {
                display.textContent = result;
                currentNumber = "";
                firstNumber = null;
                operator = null;
                justCalculated = false;
                return;
            }

            firstNumber = result;
            currentNumber = String(result);
            display.textContent = result;
        }
        else {
            firstNumber = Number(currentNumber);
        }

        operator = button.textContent;
        currentNumber = "";
        justCalculated = false;
    });
});


// Equals button

equalsButton.addEventListener("click", () => {

    if (
        currentNumber === "" ||
        firstNumber === null ||
        operator === null
    ) {
        return;
    }

    let result = operate(
        operator,
        firstNumber,
        Number(currentNumber)
    );

    display.textContent = result;

    if (typeof result === "string") {
        currentNumber = "";
        firstNumber = null;
        operator = null;
        justCalculated = false;
        return;
    }

    currentNumber = String(result);
    firstNumber = result;
    operator = null;
    justCalculated = true;
});


// Clear button

clearButton.addEventListener("click", () => {
    currentNumber = "";
    firstNumber = null;
    operator = null;
    justCalculated = false;

    display.textContent = "0";
});


// Decimal button

decimalButton.addEventListener("click", () => {

    if (justCalculated) {
        currentNumber = "";
        firstNumber = null;
        operator = null;
        justCalculated = false;
    }

    if (!currentNumber.includes(".")) {

        if (currentNumber === "") {
            currentNumber = "0.";
        }
        else {
            currentNumber += ".";
        }

        display.textContent = currentNumber;
    }
});


// Keyboard support

document.addEventListener("keydown", (event) => {

    // Prevent browser defaults for calculator keys
    if (
        (event.key >= "0" && event.key <= "9") ||
        ["+", "-", "*", "/", "Enter", "=", ".", "Backspace", "Escape"].includes(event.key)
    ) {
        event.preventDefault();
    }

    // Digits
    if (event.key >= "0" && event.key <= "9") {
        const matchingButton = [...digitButtons].find(
            button => button.textContent === event.key
        );

        matchingButton?.click();
    }

    // Operators
    else if (["+", "-", "*", "/"].includes(event.key)) {
        const matchingButton = [...operatorButtons].find(
            button => button.textContent === event.key
        );

        matchingButton?.click();
    }

    // Equals
    else if (event.key === "Enter" || event.key === "=") {
        equalsButton.click();
    }

    // Decimal
    else if (event.key === ".") {
        decimalButton.click();
    }

    // Backspace
    else if (event.key === "Backspace") {
    if (justCalculated) {
        justCalculated = false;
        firstNumber = null;
        operator = null;
    }

    currentNumber = currentNumber.slice(0, -1);
    display.textContent = currentNumber || "0";
    }

    // Clear
    else if (event.key === "Escape") {
        clearButton.click();
    }
});
