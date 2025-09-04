let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

let string = "";
let arr = Array.from(buttons);

// handle button clicks
arr.forEach(button => {
    button.addEventListener("click", (e) => {
        let value = e.target.innerHTML;

        if (value === "=") {
            input.value = calculate(string); // use custom function
            string = input.value;
        } else if (value === "AC") {
            string = "";
            input.value = "";
        } else if (value === "DEL") {
            string = string.slice(0, -1);
            input.value = string;
        } else {
            string += value;
            input.value = string;
        }
    });
});

// custom calculation (step by step)
function calculate(expr) {
    try {
        expr = expr.replace(/×/g, "*").replace(/÷/g, "/");

        // split numbers and operators
        let numbers = expr.split(/[\+\-\*\/]/).map(Number);
        let operators = expr.split(/[0-9.]+/).filter(op => op);

        if (numbers.length === 0) return "Error";

        // start with first number
        let result = numbers[0];

        // apply operators one by one
        for (let i = 0; i < operators.length; i++) {
            let nextNum = numbers[i + 1];
            let op = operators[i];

            if (op === "+") result += nextNum;
            else if (op === "-") result -= nextNum;
            else if (op === "*") result *= nextNum;
            else if (op === "/") result /= nextNum;
        }

        return result;
    } catch {
        return "Error";
    }
}



