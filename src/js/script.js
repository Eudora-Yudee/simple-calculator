document.addEventListener("DOMContentLoaded", function() {

const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDisplay = document.getElementById("result");
const errorDisplay = document.getElementById("error");

const addBtn = document.getElementById("add");
const subtractBtn = document.getElementById("subtract");
const multiplyBtn = document.getElementById("multiply");
const divideBtn = document.getElementById("divide");

function validateInputs(num1, num2) {
    if (num1 === "" || num2 === "") {
        errorDisplay.textContent = "Please fill in both inputs.";
        resultDisplay.textContent = "Result:";
        return false;
    }

    if (isNaN(num1) || isNaN(num2)) {
        errorDisplay.textContent = "Invalid input. Please enter numbers only.";
        resultDisplay.textContent = "Result:";
        return false;
    }

    return true;
}

function calculate(operation) {
    const num1 = num1Input.value.trim();
    const num2 = num2Input.value.trim();

    if (!validateInputs(num1, num2)) return;

    const number1 = Number(num1);
    const number2 = Number(num2);

    errorDisplay.textContent = "";

    let result;

    if (operation === "add") {
        result = number1 + number2;
    } else if (operation === "subtract") {
        result = number1 - number2;
    } else if (operation === "multiply") {
        result = number1 * number2;
    } else if (operation === "divide") {
        if (number2 === 0) {
            errorDisplay.textContent = "Cannot divide by zero.";
            resultDisplay.textContent = "Result:";
            return;
        }
        result = number1 / number2;
    }

    resultDisplay.textContent = "Result: " + result;
}

addBtn.addEventListener("click", () => calculate("add"));
subtractBtn.addEventListener("click", () => calculate("subtract"));
multiplyBtn.addEventListener("click", () => calculate("multiply"));
divideBtn.addEventListener("click", () => calculate("divide"));

});
