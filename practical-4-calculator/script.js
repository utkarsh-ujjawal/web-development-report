function calculate(operation) {
  const num1Input = document.getElementById("num1").value;
  const num2Input = document.getElementById("num2").value;
  const resultEl = document.getElementById("result");
  const resultBox = document.getElementById("resultBox");

  resultBox.classList.remove("error");

  if (num1Input === "" || num2Input === "") {
    resultBox.classList.add("error");
    resultEl.textContent = "Please enter both numbers.";
    return;
  }

  const num1 = parseFloat(num1Input);
  const num2 = parseFloat(num2Input);

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    resultBox.classList.add("error");
    resultEl.textContent = "Please enter valid numbers.";
    return;
  }

  let output;
  let symbol;

  switch (operation) {
    case "add":
      output = num1 + num2;
      symbol = "+";
      break;
    case "subtract":
      output = num1 - num2;
      symbol = "-";
      break;
    case "multiply":
      output = num1 * num2;
      symbol = "×";
      break;
    case "divide":
      if (num2 === 0) {
        resultBox.classList.add("error");
        resultEl.textContent = "Cannot divide by zero!";
        return;
      }
      output = num1 / num2;
      symbol = "÷";
      break;
    default:
      return;
  }

  const formattedOutput = Number.isInteger(output)
    ? output
    : parseFloat(output.toFixed(6));

  resultEl.textContent = `${num1} ${symbol} ${num2} = ${formattedOutput}`;
}

function clearCalculator() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("result").textContent = "--";
  document.getElementById("resultBox").classList.remove("error");
}
