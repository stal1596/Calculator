// --- STEP 1: Basic Math Operations ---
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => b === 0 ? "Nice try!" : a / b;

// --- STEP 2: State Variables ---
let firstNumber = "";
let secondNumber = "";
let currentOperator = "";
let shouldResetDisplay = false; // Flag to clear screen when typing a new number after an evaluation

const display = document.getElementById("display");

// --- STEP 3: The Operator Router Function ---
function operate(operator, a, b) {
    const num1 = parseFloat(a);
    const num2 = parseFloat(b);
    
    if (isNaN(num1) || isNaN(num2)) return "";

    switch (operator) {
        case "+": return add(num1, num2);
        case "-": subtract(num1, num2);
        case "*": return multiply(num1, num2);
        case "/": return divide(num1, num2);
        default: return "";
    }
}

// --- STEP 5: Updating display and variables dynamically ---
function appendDigit(digit) {
    // If an operation just finished, clear the screen for a completely new number input
    if (shouldResetDisplay) {
        display.textContent = "";
        shouldResetDisplay = false;
    }
    
    // Prevent leading consecutive zeroes
    if (display.textContent === "0") {
        display.textContent = digit;
    } else {
        display.textContent += digit;
    }

    // Build the respective variable depending on whether an operator has been clicked yet
    if (!currentOperator) {
        firstNumber = display.textContent;
    } else {
        secondNumber = display.textContent;
    }
}

// --- STEP 6: Managing State & Operators ---
function setOperator(operator) {
    // Gotcha handling: If the user inputs a pair (e.g., 12 + 7) and hits another operator (-), 
    // evaluate the existing pair first before updating to the new operator.
    if (firstNumber && currentOperator && secondNumber) {
        calculate();
    }
    
    currentOperator = operator;
    // Signal the screen to empty out when the user starts typing the second operand
    shouldResetDisplay = true; 
}

function calculate() {
    // Ensure we have all necessary components to execute an operation
    if (!firstNumber || !currentOperator || !secondNumber) return;

    let result = operate(currentOperator, firstNumber, secondNumber);
    
    // Round long floating-point decimals to fit nicely in the viewport
    if (typeof result === "number" && result.toString().includes(".")) {
        result = Math.round(result * 100000) / 100000;
    }

    display.textContent = result;
    
    // Chain calculations: set the output as the base for the next operation
    firstNumber = result.toString();
    secondNumber = "";
    currentOperator = "";
    shouldResetDisplay = true; 
}

// --- Gotcha handling: Clear button implementation ---
function clearCalculator() {
    firstNumber = "";
    secondNumber = "";
    currentOperator = "";
    shouldResetDisplay = false;
    display.textContent = "0";
}

// --- Extra Credit: Float input validation ---
function appendDecimal() {
    if (shouldResetDisplay) {
        display.textContent = "0";
        shouldResetDisplay = false;
    }
    // Prevent multiple decimals in a single number variable string (e.g., 12.3.56)
    if (!display.textContent.includes(".")) {
        display.textContent += ".";
    }
}