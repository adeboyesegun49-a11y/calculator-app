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

const buttons = document.querySelectorAll(".keypad button");

buttons.forEach((buttons) => {
  buttons.addEventListener("click", () => {
    const key = buttons.textContent;
      
   if ("0123456789".includes(key)) {
     inputDigit(key);
   }

  })
})


function inputDecimal() {
  if (!currentInput.includes(".")) {
    currentInput += ".";
    updateDisplay(currentInput);
  }
}
  if ("0123456789".includes(key)) {
  inputDigit(key);
} else if (key === ".") {
  inputDecimal();
}

let previousInput = "";
let operator = null;

function chooseOperator(nextOperator) {
  previousInput = currentInput;
  operator = nextOperator;
  currentInput ="0"
}

if ("0123456789".includes(key)) {
  inputDigit(key);
} else if (key === ".") {
  inputDecimal();
} else if (["+", "-", "/", "x"].includes(key)) {
  chooseOperator(key);
}

