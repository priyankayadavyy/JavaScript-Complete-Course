const firstInput = document.querySelector("#a");
const operatorInput = document.querySelector("#op");
const secondInput = document.querySelector("#b");
const result = document.querySelector("#result");

document.querySelector("#calculate").addEventListener("click", () => {
  const first = Number(firstInput.value);
  const second = Number(secondInput.value);
  const operator = operatorInput.value;
  let answer;

  if (operator === "+") answer = first + second;
  else if (operator === "-") answer = first - second;
  else if (operator === "*") answer = first * second;
  else answer = second === 0 ? "Cannot divide by zero" : first / second;

  result.textContent = String(answer);
});
