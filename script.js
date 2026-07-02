// --- Core Math Operators ---
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => b === 0 ? "Nice try, smarty!" : a / b;

// --- State Variables ---
let firstNumber = "";
let secondNumber = "";
let currentOperator = "";
let isDisplayingResult = false; // Flag to check if a fresh calculation result is on screen

const display = document.getElementById("display");

// --- The Router ---
function operate(operator, a, b) {
    const num1 = parseFloat(a);
    const num2 = parseFloat(b);
    if (isNaN(num1) || isNaN(num2)) return "";

    switch (operator) {
        case "+": return add(num1, num2);
        case "-": return subtract(num1, num2);
        case "*": return multiply(num1, num2);
        case "/": return divide(num1, num2);
        default: return "";
    }
}

// --- Gotcha Proof: Digit Inputs ---
function appendDigit(digit) {
    // Gotcha check: If a result is currently displayed, typing a new number wipes the state fresh
    if (isDisplayingResult) {
        firstNumber = "";
        display.textContent = "";
        isDisplayingResult = false;
    }

    // Clear placeholder text or setup screen for secondNumber input
    if (display.textContent === "0" || (currentOperator && !secondNumber)) {
        display.textContent = digit;
    } else {
        display.textContent += digit;
    }

    // Keep state tracking variables accurately updated
    if (!currentOperator) {
        firstNumber = display.textContent;
    } else {
        secondNumber = display.textContent;
    }
}

// --- Gotcha Proof: Operator Handling ---
function setOperator(operator) {
    // Gotcha handling: Consecutive operators clicked? Don't evaluate. Just switch to the latest one.
    if (firstNumber && currentOperator && !secondNumber) {
        currentOperator = operator;
        return;
    }

    // Gotcha handling: Evaluating pairs sequentially (e.g., 12 + 7 - 1)
    if (firstNumber && currentOperator && secondNumber) {
        calculate();
    }

    currentOperator = operator;
    isDisplayingResult = false; // Prepare state to accept second operand
}

// --- Gotcha Proof: Calculation Core ---
function calculate() {
    // Gotcha check: Pressing '=' prematurely before completing the expression avoids crashing
    if (!firstNumber || !currentOperator || !secondNumber) return;

    let result = operate(currentOperator, firstNumber, secondNumber);

    // Gotcha check: Avoid crashing or rendering long values past display bounds if division by zero occurs
    if (typeof result === "number") {
        // Rounding long decimals to a clean maximum of 5 floating points
        result = Math.round(result * 100000) / 100000;
    }

    display.textContent = result;
    
    // Set up the result string to instantly chain into a future operation
    firstNumber = result.toString();
    secondNumber = "";
    currentOperator = "";
    isDisplayingResult = true; 
}

// --- Gotcha Proof: Total Reset ---
function clearCalculator() {
    firstNumber = "";
    secondNumber = "";
    currentOperator = "";
    isDisplayingResult = false;
    display.textContent = "0";
}

// --- Extra Credit: Decimal Validation ---
function appendDecimal() {
    if (isDisplayingResult) {
        clearCalculator();
    }

    // If second number is ready to start but empty, treat it as "0."
    if (currentOperator && !secondNumber) {
        display.textContent = "0";
        secondNumber = "0";
    }

    // Prevent typing multiple decimals in a single number instance
    if (!display.textContent.includes(".")) {
        display.textContent += ".";
        if (!currentOperator) {
            firstNumber = display.textContent;
        } else {
            secondNumber = display.textContent;
        }
    }
}

// --- Extra Credit: Backspace Button ---
function handleBackspace() {
    if (isDisplayingResult) return; // Prevent modifying an evaluated calculation output

    let text = display.textContent;
    if (text.length > 1) {
        display.textContent = text.slice(0, -1);
    } else {
        display.textContent = "0";
    }

    // Sync state tracking back down with the altered UI display strings
    if (!currentOperator) {
        firstNumber = display.textContent === "0" ? "" : display.textContent;
    } else {
        secondNumber = display.textContent === "0" ? "" : display.textContent;
    }
}

// --- Extra Credit: Keyboard Support Mapping ---
window.addEventListener("keydown", (e) => {
    if (e.key >= "0" && e.key <= "9") appendDigit(e.key);
    if (e.key === ".") appendDecimal();
    if (e.key === "=" || e.key === "Enter") calculate();
    if (e.key === "Backspace") handleBackspace();
    if (e.key === "Escape" || e.key.toLowerCase() === "c") clearCalculator();
    if (["+", "-", "*", "/"].includes(e.key)) setOperator(e.key);
});