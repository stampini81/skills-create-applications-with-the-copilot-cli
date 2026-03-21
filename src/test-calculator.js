#!/usr/bin/env node

/**
 * Test script for calculator.js
 * Tests the basic operations shown in calc-basic-operations.png
 */

const { add, subtract, multiply, divide, calculate } = require('./calculator.js');

console.log('\n=================================');
console.log('   Calculator Function Tests');
console.log('=================================\n');

// Test cases from the image
const testCases = [
  { num1: 2, operator: '+', num2: 3, expected: 5 },
  { num1: 10, operator: '-', num2: 4, expected: 6 },
  { num1: 45, operator: '*', num2: 2, expected: 90 },
  { num1: 20, operator: '/', num2: 5, expected: 4 }
];

console.log('Testing operations from calc-basic-operations.png:\n');

testCases.forEach((test, index) => {
  const result = calculate(test.num1, test.operator, test.num2);
  const passed = result === test.expected;
  const status = passed ? '✓ PASS' : '✗ FAIL';
  
  console.log(`Test ${index + 1}: ${test.num1} ${test.operator} ${test.num2}`);
  console.log(`  Expected: ${test.expected}`);
  console.log(`  Got: ${result}`);
  console.log(`  ${status}\n`);
});

console.log('=================================');
console.log('Testing individual functions:\n');

// Test individual functions
console.log(`add(2, 3) = ${add(2, 3)} (Expected: 5)`);
console.log(`subtract(10, 4) = ${subtract(10, 4)} (Expected: 6)`);
console.log(`multiply(45, 2) = ${multiply(45, 2)} (Expected: 90)`);
console.log(`divide(20, 5) = ${divide(20, 5)} (Expected: 4)`);

console.log('\n=================================');
console.log('Testing edge cases:\n');

// Test edge cases
console.log(`divide(10, 0) = ${divide(10, 0)} (Expected: Error message)`);
console.log(`calculate(5, '+', 'abc') = ${calculate(5, '+', 'abc')} (Expected: Error message)`);
console.log(`calculate(10, '%', 2) = ${calculate(10, '%', 2)} (Expected: Error message)`);

console.log('\n=================================');
console.log('All tests completed!');
console.log('=================================\n');
