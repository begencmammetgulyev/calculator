const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '0';
let previousValue = null;
let operator = null;
let waitingForSecondValue = false;

function updateDisplay() {
  display.value = currentInput;
}

function clearAll() {
  currentInput = '0';
  previousValue = null;
  operator = null;
  waitingForSecondValue = false;
  updateDisplay();
}

function appendNumber(value) {
  if (waitingForSecondValue) {
    currentInput = value;
    waitingForSecondValue = false;
  } else {
    currentInput = currentInput === '0' ? value : currentInput + value;
  }
  updateDisplay();
}

function appendDecimal() {
  if (waitingForSecondValue) {
    currentInput = '0.';
    waitingForSecondValue = false;
  } else if (!currentInput.includes('.')) {
    currentInput += '.';
  }
  updateDisplay();
}

function deleteLast() {
  if (waitingForSecondValue) return;

  if (currentInput.length <= 1 || currentInput === '0') {
    currentInput = '0';
  } else {
    currentInput = currentInput.slice(0, -1);
  }
  updateDisplay();
}

function performOperation(nextOperator) {
  const inputValue = parseFloat(currentInput);

  if (operator && waitingForSecondValue) {
    operator = nextOperator;
    return;
  }

  if (previousValue === null) {
    previousValue = inputValue;
  } else if (operator) {
    const result = calculate(previousValue, inputValue, operator);
    currentInput = String(result);
    previousValue = result;
  }

  waitingForSecondValue = true;
  operator = nextOperator;
  updateDisplay();
}

function calculate(firstValue, secondValue, currentOperator) {
  switch (currentOperator) {
    case '+':
      return firstValue + secondValue;
    case '-':
      return firstValue - secondValue;
    case '*':
      return firstValue * secondValue;
    case '/':
      return secondValue === 0 ? 'Error' : firstValue / secondValue;
    default:
      return secondValue;
  }
}

function evaluate() {
  if (!operator || previousValue === null) return;

  const inputValue = parseFloat(currentInput);
  const result = calculate(previousValue, inputValue, operator);

  currentInput = String(result);
  previousValue = null;
  operator = null;
  waitingForSecondValue = false;
  updateDisplay();
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === 'operator') {
      performOperation(value);
      return;
    }

    if (action === 'clear') {
      clearAll();
      return;
    }

    if (action === 'delete') {
      deleteLast();
      return;
    }

    if (action === 'equals') {
      evaluate();
      return;
    }

    if (value === '.') {
      appendDecimal();
    } else if (value !== undefined) {
      appendNumber(value);
    }
  });
});

document.addEventListener('keydown', (event) => {
  const key = event.key;

  if (/^[0-9]$/.test(key)) {
    appendNumber(key);
  } else if (key === '.') {
    appendDecimal();
  } else if (['+', '-', '*', '/'].includes(key)) {
    performOperation(key);
  } else if (key === 'Enter' || key === '=') {
    evaluate();
  } else if (key === 'Backspace') {
    deleteLast();
  } else if (key === 'Escape') {
    clearAll();
  }
});

updateDisplay();
