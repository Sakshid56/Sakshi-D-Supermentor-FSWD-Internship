// ════════════════════════════════════
// JAVASCRIPT CALCULATOR – Console
// ════════════════════════════════════

// ── Individual Operation Functions ──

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
    return "Error: Cannot divide by zero!";
  }
  return a / b;
}

function modulus(a, b) {
  if (b === 0) {
    return "Error: Cannot take modulus of zero!";
  }
  return a % b;
}

function power(base, exponent) {
  return Math.pow(base, exponent);
}

// ── Main Calculator Function ──

function calculate(a, operator, b) {
  let result;

  switch (operator) {
    case '+':
      result = add(a, b);
      break;
    case '-':
      result = subtract(a, b);
      break;
    case '*':
      result = multiply(a, b);
      break;
    case '/':
      result = divide(a, b);
      break;
    case '%':
      result = modulus(a, b);
      break;
    case '**':
      result = power(a, b);
      break;
    default:
      result = "Error: Unknown operator!";
  }

  console.log(`${a} ${operator} ${b} = ${result}`);
  return result;
}

// ── Test Operations ──

console.log("===== CALCULATOR RESULTS =====");

calculate(10, '+', 5);
calculate(10, '-', 5);
calculate(10, '*', 5);
calculate(10, '/', 5);
calculate(10, '/', 0);
calculate(10, '%', 3);
calculate(2, '**', 8);

// ── Advanced Math ──

console.log("\n===== ADVANCED MATH =====");

console.log(`√144 = ${Math.sqrt(144)}`);
console.log(`|−25| = ${Math.abs(-25)}`);
console.log(`π = ${Math.PI.toFixed(4)}`);
console.log(`ceil(4.2) = ${Math.ceil(4.2)}`);
console.log(`floor(4.9) = ${Math.floor(4.9)}`);
console.log(`round(4.5) = ${Math.round(4.5)}`);
console.log(`Random = ${Math.random().toFixed(4)}`);

// ── History Feature ──

const history = [];

function calcWithHistory(a, op, b) {
  const result = calculate(a, op, b);
  history.push({ expression: `${a} ${op} ${b}`, result });
}

console.log("\n===== HISTORY =====");

calcWithHistory(5, '+', 3);
calcWithHistory(20, '/', 4);
calcWithHistory(7, '**', 2);

history.forEach((item, i) => {
  console.log(`[${i + 1}] ${item.expression} = ${item.result}`);
});