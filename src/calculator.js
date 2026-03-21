#!/usr/bin/env node

/**
 * Node.js CLI Calculator Application
 * 
 * Supports the following basic arithmetic operations:
 * - Addition (+): Add two numbers together
 * - Subtraction (-): Subtract the second number from the first
 * - Multiplication (×): Multiply two numbers
 * - Division (÷): Divide the first number by the second (with division by zero handling)
 */

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

/**
 * Addition operation
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
 */
function add(a, b) {
  return a + b;
}

/**
 * Subtraction operation
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Difference of a and b
 */
function subtract(a, b) {
  return a - b;
}

/**
 * Multiplication operation
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Product of a and b
 */
function multiply(a, b) {
  return a * b;
}

/**
 * Division operation
 * @param {number} a - Numerator
 * @param {number} b - Denominator
 * @returns {number|string} Quotient of a and b, or error message if dividing by zero
 */
function divide(a, b) {
  if (b === 0) {
    return 'Error: Cannot divide by zero';
  }
  return a / b;
}

/**
 * Perform calculation based on operator
 * @param {number} num1 - First number
 * @param {string} operator - Operation to perform (+, -, ×, ÷, *, /)
 * @param {number} num2 - Second number
 * @returns {number|string} Result of the calculation
 */
function calculate(num1, operator, num2) {
  const a = parseFloat(num1);
  const b = parseFloat(num2);

  if (isNaN(a) || isNaN(b)) {
    return 'Error: Invalid number input';
  }

  switch (operator) {
    case '+':
      return add(a, b);
    case '-':
      return subtract(a, b);
    case '*':
    case '×':
      return multiply(a, b);
    case '/':
    case '÷':
      return divide(a, b);
    default:
      return 'Error: Invalid operator. Use +, -, ×/*, or ÷//';
  }
}

/**
 * Main calculator interface
 */
function runCalculator() {
  console.log('\n=================================');
  console.log('   Node.js CLI Calculator');
  console.log('=================================');
  console.log('Supported operations:');
  console.log('  + (Addition)');
  console.log('  - (Subtraction)');
  console.log('  × or * (Multiplication)');
  console.log('  ÷ or / (Division)');
  console.log('=================================\n');

  rl.question('Enter calculation (e.g., 5 + 3) or "quit" to exit: ', (input) => {
    input = input.trim();

    if (input.toLowerCase() === 'quit' || input.toLowerCase() === 'exit') {
      console.log('Thank you for using the calculator!');
      rl.close();
      return;
    }

    const parts = input.split(' ');
    
    if (parts.length !== 3) {
      console.log('Error: Please use format: number operator number (e.g., 5 + 3)');
      runCalculator();
      return;
    }

    const [num1, operator, num2] = parts;
    const result = calculate(num1, operator, num2);
    
    console.log(`\nResult: ${result}\n`);
    
    runCalculator();
  });
}

// Start the calculator if run directly
if (require.main === module) {
  runCalculator();
}

// Export functions for testing
module.exports = {
  add,
  subtract,
  multiply,
  divide,
  calculate
};
