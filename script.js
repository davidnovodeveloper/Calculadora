let screenValue = 0;
let operator = null;
let waitingForNewNumber = false;

const screen = document.querySelector("h1");
const nums = document.querySelectorAll(".n");
const sum = document.querySelector(".sum");
const rest = document.querySelector(".rest");
const mult = document.querySelector(".mult");
const divi = document.querySelector(".div");
const equal = document.querySelector(".equal");

// Números
nums.forEach(num => {
    num.addEventListener("click", () => {
        if (waitingForNewNumber) {
            screen.textContent = num.textContent;
            waitingForNewNumber = false;
        } else {
            screen.textContent += num.textContent;
        }
    });
});

// Función para operar
function calculate(nextOperator) {
    const currentValue = parseFloat(screen.textContent);
    if (operator) {
        switch(operator) {
            case "sum": screenValue += currentValue; break;
            case "rest": screenValue -= currentValue; break;
            case "mult": screenValue *= currentValue; break;
            case "divi": screenValue /= currentValue; break;
        }
    } else {
        screenValue = currentValue;
    }
    screen.textContent = screenValue;
    operator = nextOperator;
    waitingForNewNumber = true;
}

// Operadores
sum.addEventListener("click", () => calculate("sum"));
rest.addEventListener("click", () => calculate("rest"));
mult.addEventListener("click", () => calculate("mult"));
divi.addEventListener("click", () => calculate("divi"));

// Igual
equal.addEventListener("click", () => calculate(null));
