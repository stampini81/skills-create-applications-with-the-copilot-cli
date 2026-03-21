#!/usr/bin/env node

/**
 * Test script for advanced calculator operations
 */

const { modulo, power, squareRoot, calculate } = require('./calculator.js');

console.log('\n=================================');
console.log('   Advanced Operations Tests');
console.log('=================================\n');

// Test modulo
console.log('MODULO TESTS:');
console.log(`modulo(10, 3) = ${modulo(10, 3)} (Expected: 1)`);
console.log(`modulo(15, 4) = ${modulo(15, 4)} (Expected: 3)`);
console.log(`modulo(20, 5) = ${modulo(20, 5)} (Expected: 0)`);
console.log(`modulo(10, 0) = ${modulo(10, 0)} (Expected: Error message)`);

console.log('\nEXPONENTIATION TESTS:');
console.log(`power(2, 3) = ${power(2, 3)} (Expected: 8)`);
console.log(`power(5, 2) = ${power(5, 2)} (Expected: 25)`);
console.log(`power(10, 0) = ${power(10, 0)} (Expected: 1)`);
console.log(`power(3, 4) = ${power(3, 4)} (Expected: 81)`);

console.log('\nSQUARE ROOT TESTS:');
console.log(`squareRoot(16) = ${squareRoot(16)} (Expected: 4)`);
console.log(`squareRoot(25) = ${squareRoot(25)} (Expected: 5)`);
console.log(`squareRoot(100) = ${squareRoot(100)} (Expected: 10)`);
console.log(`squareRoot(2) = ${squareRoot(2)} (Expected: ~1.414)`);
console.log(`squareRoot(-16) = ${squareRoot(-16)} (Expected: Error message)`);

console.log('\nCALCULATE FUNCTION TESTS:');
console.log(`calculate(10, '%', 3) = ${calculate(10, '%', 3)} (Expected: 1)`);
console.log(`calculate(2, '^', 3) = ${calculate(2, '^', 3)} (Expected: 8)`);
console.log(`calculate(2, '**', 3) = ${calculate(2, '**', 3)} (Expected: 8)`);
console.log(`calculate(16, '√', null) = ${calculate(16, '√', null)} (Expected: 4)`);
console.log(`calculate(25, 'sqrt', null) = ${calculate(25, 'sqrt', null)} (Expected: 5)`);

console.log('\n=================================');
console.log('All advanced operation tests completed!');
console.log('=================================\n');
