const display = document.querySelector("output");

function updateDisplay(value) {
  display.textContent = value;
}

let currentInput = "0";

function inputDigit(digit) {
  if (currentInput === "0") {
    currentInput = digit;
  } else {
    currentInput += digit;
  }

  updateDisplay(currentInput);
}

function inputDecimal() {
  if (!currentInput.includes(".")) {
    currentInput += ".";
    updateDisplay(currentInput);
  }
}

let previousInput = "";
let operator = null;

function chooseOperator(nextOperator) {
  previousInput = currentInput;
  operator = nextOperator;
  currentInput = "0";
}

function resetCalculator() {
  currentInput = "0";
  previousInput = "";
  operator = null;
  updateDisplay(currentInput);
}

function deleteLastDigit() {
  currentInput = currentInput.slice(0, -1);

 if (currentInput === "") {
  currentInput = "0";
 }
 
  updateDisplay(currentInput);

}

const buttons = document.querySelectorAll(".keypad button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.textContent.trim();

    if ("0123456789".includes(key)) {
      inputDigit(key);
    } else if (key === ".") {
      inputDecimal();
    } else if (["+", "-", "/", "x"].includes(key)) {
      chooseOperator(key);
    } else if (key === "=") {
      calculateResult();
    } else if (key === "RESET") {
      resetCalculator();
    } else if (key === "DEL") {
      deleteLastDigit();
    }
  });
});

function calculateResult() {

if (operator === null) {
  return;
}

const firstNumber = Number(previousInput);

  const secondNumber = Number(currentInput);

  let result;
  switch (operator) {
    case "+":
    result = firstNumber + secondNumber;
    break;
    case "-":
      result = firstNumber - secondNumber;
      break;
      case "x":
        result = firstNumber * secondNumber;
        break;
        case "/":
          if (secondNumber === 0) {
            updateDisplay("Error");
            currentInput = "0";
            previousInput = "";
            operator = null;
            return;
          }
          result = firstNumber / secondNumber;
          break;
  }
 currentInput = String(result);
  updateDisplay(currentInput);

    previousInput = "";
  operator = null;

}