// Initialize variables to store the parts of the calculation
let firstNumber = "";
let operator = "";
let secondNumber = "";
// 1. Add
function add(a, b) {
    return a + b;
}

// 2. Subtract
function subtract(a, b) {
    return a - b;
}

// 3. Multiply
function multiply(a, b) {
    return a * b;
}

// 4. Divide
function divide(a, b) {
    if (b === 0) {
        return "Nice try! No division by zero."; // Snarky error message required later by the prompt
    }
    return a / b;
}
console.log(add(5, 3));       // Expected output: 8
console.log(subtract(10, 4));  // Expected output: 6
console.log(multiply(2, 6));   // Expected output: 12
console.log(divide(20, 5));    // Expected output: 4
console.log(divide(5, 0));     // Expected output: "Nice try! No division by zero."