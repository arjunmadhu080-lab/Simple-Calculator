function calculate(operator) {
    const firstInput = document.getElementById("num1").value.trim();
    const secondInput = document.getElementById("num2").value.trim();

    const resultElement = document.getElementById("result");
    const messageElement = document.getElementById("message");

    if (firstInput === "" || secondInput === "") {
        resultElement.textContent = "";
        messageElement.textContent = "Please enter both numbers.";
        return;
    }

    const a = Number(firstInput);
    const b = Number(secondInput);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        resultElement.textContent = "";
        messageElement.textContent = "Please enter valid numbers.";
        return;
    }

    let result;

    if (operator === "+") {
        result = a + b;
    } else if (operator === "-") {
        result = a - b;
    } else if (operator === "*") {
        result = a * b;
    } else if (operator === "/") {
        if (b === 0) {
            resultElement.textContent = "";
            messageElement.textContent = "Cannot divide by zero.";
            return;
        }
        result = a / b;
    }

    resultElement.textContent = "Result: " + result;
    messageElement.textContent = "";
}
