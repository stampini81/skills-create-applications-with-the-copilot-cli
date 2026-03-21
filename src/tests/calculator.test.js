/**
 * Comprehensive Unit Tests for Calculator Functions
 * Tests all basic arithmetic operations and edge cases
 */

const {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
  calculate
} = require('../calculator.js');

describe('Calculator - Addition Tests', () => {
  test('adds 2 + 3 to equal 5 (from calc-basic-operations.png)', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds positive numbers', () => {
    expect(add(10, 20)).toBe(30);
    expect(add(100, 50)).toBe(150);
  });

  test('adds negative numbers', () => {
    expect(add(-5, -3)).toBe(-8);
    expect(add(-10, -20)).toBe(-30);
  });

  test('adds positive and negative numbers', () => {
    expect(add(10, -5)).toBe(5);
    expect(add(-10, 15)).toBe(5);
  });

  test('adds decimal numbers', () => {
    expect(add(1.5, 2.5)).toBe(4);
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
  });

  test('adds zero', () => {
    expect(add(0, 0)).toBe(0);
    expect(add(5, 0)).toBe(5);
    expect(add(0, 5)).toBe(5);
  });

  test('adds large numbers', () => {
    expect(add(1000000, 2000000)).toBe(3000000);
  });
});

describe('Calculator - Subtraction Tests', () => {
  test('subtracts 10 - 4 to equal 6 (from calc-basic-operations.png)', () => {
    expect(subtract(10, 4)).toBe(6);
  });

  test('subtracts positive numbers', () => {
    expect(subtract(20, 10)).toBe(10);
    expect(subtract(100, 25)).toBe(75);
  });

  test('subtracts negative numbers', () => {
    expect(subtract(-5, -3)).toBe(-2);
    expect(subtract(-10, -20)).toBe(10);
  });

  test('subtracts to negative result', () => {
    expect(subtract(5, 10)).toBe(-5);
    expect(subtract(0, 5)).toBe(-5);
  });

  test('subtracts decimal numbers', () => {
    expect(subtract(5.5, 2.2)).toBeCloseTo(3.3);
    expect(subtract(10.75, 5.25)).toBe(5.5);
  });

  test('subtracts zero', () => {
    expect(subtract(0, 0)).toBe(0);
    expect(subtract(10, 0)).toBe(10);
    expect(subtract(0, 10)).toBe(-10);
  });

  test('subtracts large numbers', () => {
    expect(subtract(1000000, 500000)).toBe(500000);
  });
});

describe('Calculator - Multiplication Tests', () => {
  test('multiplies 45 * 2 to equal 90 (from calc-basic-operations.png)', () => {
    expect(multiply(45, 2)).toBe(90);
  });

  test('multiplies positive numbers', () => {
    expect(multiply(5, 4)).toBe(20);
    expect(multiply(10, 10)).toBe(100);
  });

  test('multiplies negative numbers', () => {
    expect(multiply(-5, -3)).toBe(15);
    expect(multiply(-10, -2)).toBe(20);
  });

  test('multiplies positive and negative numbers', () => {
    expect(multiply(5, -3)).toBe(-15);
    expect(multiply(-5, 3)).toBe(-15);
  });

  test('multiplies by zero', () => {
    expect(multiply(0, 0)).toBe(0);
    expect(multiply(10, 0)).toBe(0);
    expect(multiply(0, 10)).toBe(0);
  });

  test('multiplies by one', () => {
    expect(multiply(10, 1)).toBe(10);
    expect(multiply(1, 10)).toBe(10);
  });

  test('multiplies decimal numbers', () => {
    expect(multiply(2.5, 4)).toBe(10);
    expect(multiply(1.5, 2.5)).toBe(3.75);
  });

  test('multiplies large numbers', () => {
    expect(multiply(1000, 1000)).toBe(1000000);
  });
});

describe('Calculator - Division Tests', () => {
  test('divides 20 / 5 to equal 4 (from calc-basic-operations.png)', () => {
    expect(divide(20, 5)).toBe(4);
  });

  test('divides positive numbers', () => {
    expect(divide(100, 10)).toBe(10);
    expect(divide(50, 2)).toBe(25);
  });

  test('divides negative numbers', () => {
    expect(divide(-10, -2)).toBe(5);
    expect(divide(-20, -4)).toBe(5);
  });

  test('divides positive and negative numbers', () => {
    expect(divide(10, -2)).toBe(-5);
    expect(divide(-10, 2)).toBe(-5);
  });

  test('divides to decimal result', () => {
    expect(divide(5, 2)).toBe(2.5);
    expect(divide(10, 3)).toBeCloseTo(3.333, 2);
  });

  test('divides decimal numbers', () => {
    expect(divide(5.5, 2)).toBe(2.75);
    expect(divide(10.5, 3.5)).toBe(3);
  });

  test('divides by one', () => {
    expect(divide(10, 1)).toBe(10);
    expect(divide(100, 1)).toBe(100);
  });

  test('divides zero by number', () => {
    expect(divide(0, 5)).toBe(0);
    expect(divide(0, 100)).toBe(0);
  });

  test('handles division by zero error', () => {
    expect(divide(10, 0)).toBe('Error: Cannot divide by zero');
    expect(divide(0, 0)).toBe('Error: Cannot divide by zero');
    expect(divide(-10, 0)).toBe('Error: Cannot divide by zero');
  });

  test('divides large numbers', () => {
    expect(divide(1000000, 1000)).toBe(1000);
  });
});

describe('Calculator - Modulo Tests', () => {
  test('calculates modulo for positive numbers', () => {
    expect(modulo(10, 3)).toBe(1);
    expect(modulo(20, 5)).toBe(0);
  });

  test('calculates modulo with negative numbers', () => {
    expect(modulo(-10, 3)).toBe(-1);
    expect(modulo(10, -3)).toBe(1);
  });

  test('handles modulo by zero error', () => {
    expect(modulo(10, 0)).toBe('Error: Cannot perform modulo by zero');
  });
});

describe('Calculator - Power Tests', () => {
  test('raises number to exponent', () => {
    expect(power(2, 3)).toBe(8);
    expect(power(5, 0)).toBe(1);
  });

  test('handles negative exponents', () => {
    expect(power(2, -2)).toBe(0.25);
  });
});

describe('Calculator - Square Root Tests', () => {
  test('calculates square root for non-negative numbers', () => {
    expect(squareRoot(16)).toBe(4);
    expect(squareRoot(0)).toBe(0);
    expect(squareRoot(2)).toBeCloseTo(1.4142, 3);
  });

  test('handles square root of negative numbers', () => {
    expect(squareRoot(-1)).toBe('Error: Cannot calculate square root of negative number');
  });
});

describe('Calculator - calculate() Function Integration Tests', () => {
  describe('Addition with calculate()', () => {
    test('calculates 2 + 3 using calculate function', () => {
      expect(calculate(2, '+', 3)).toBe(5);
    });

    test('handles string numbers', () => {
      expect(calculate('10', '+', '5')).toBe(15);
    });
  });

  describe('Subtraction with calculate()', () => {
    test('calculates 10 - 4 using calculate function', () => {
      expect(calculate(10, '-', 4)).toBe(6);
    });

    test('handles string numbers', () => {
      expect(calculate('20', '-', '8')).toBe(12);
    });
  });

  describe('Multiplication with calculate()', () => {
    test('calculates 45 * 2 using calculate function', () => {
      expect(calculate(45, '*', 2)).toBe(90);
    });

    test('supports × symbol', () => {
      expect(calculate(6, '×', 7)).toBe(42);
    });

    test('handles string numbers', () => {
      expect(calculate('12', '*', '3')).toBe(36);
    });
  });

  describe('Division with calculate()', () => {
    test('calculates 20 / 5 using calculate function', () => {
      expect(calculate(20, '/', 5)).toBe(4);
    });

    test('supports ÷ symbol', () => {
      expect(calculate(100, '÷', 4)).toBe(25);
    });

    test('handles string numbers', () => {
      expect(calculate('50', '/', '10')).toBe(5);
    });

    test('handles division by zero', () => {
      expect(calculate(10, '/', 0)).toBe('Error: Cannot divide by zero');
    });
  });

  describe('Advanced Operations with calculate()', () => {
    test('calculates modulo', () => {
      expect(calculate(10, '%', 3)).toBe(1);
    });

    test('calculates exponentiation with ^ and **', () => {
      expect(calculate(2, '^', 3)).toBe(8);
      expect(calculate(2, '**', 3)).toBe(8);
    });

    test('calculates square root with √ and sqrt', () => {
      expect(calculate(16, '√', null)).toBe(4);
      expect(calculate(25, 'sqrt', null)).toBe(5);
    });

    test('handles square root of negative values', () => {
      expect(calculate(-9, '√', null)).toBe('Error: Cannot calculate square root of negative number');
    });
  });

  describe('Error Handling', () => {
    test('handles invalid number input', () => {
      expect(calculate('abc', '+', 5)).toBe('Error: Invalid number input');
      expect(calculate(5, '+', 'xyz')).toBe('Error: Invalid number input');
      expect(calculate('abc', '*', 'xyz')).toBe('Error: Invalid number input');
    });

    test('handles invalid operator', () => {
      expect(calculate(8, '&', 2)).toContain('Error: Invalid operator');
    });

    test('handles empty strings', () => {
      expect(calculate('', '+', 5)).toBe('Error: Invalid number input');
      expect(calculate(5, '+', '')).toBe('Error: Invalid number input');
    });

    test('handles null and undefined', () => {
      expect(calculate(null, '+', 5)).toBe('Error: Invalid number input');
      expect(calculate(5, '+', undefined)).toBe('Error: Invalid number input');
    });
  });

  describe('All Operations from calc-basic-operations.png', () => {
    test('2 + 3 = 5', () => {
      expect(calculate(2, '+', 3)).toBe(5);
    });

    test('10 - 4 = 6', () => {
      expect(calculate(10, '-', 4)).toBe(6);
    });

    test('45 * 2 = 90', () => {
      expect(calculate(45, '*', 2)).toBe(90);
    });

    test('20 / 5 = 4', () => {
      expect(calculate(20, '/', 5)).toBe(4);
    });
  });
});

describe('Calculator - Complex Edge Cases', () => {
  test('handles very small decimal numbers', () => {
    expect(add(0.0001, 0.0002)).toBeCloseTo(0.0003);
  });

  test('handles negative zero', () => {
    expect(add(-0, 0)).toBe(0);
  });

  test('handles very large numbers', () => {
    expect(multiply(999999, 999999)).toBe(999998000001);
  });

  test('handles division resulting in repeating decimals', () => {
    expect(divide(1, 3)).toBeCloseTo(0.3333, 3);
    expect(divide(2, 3)).toBeCloseTo(0.6667, 3);
  });
});
