const display = document.getElementById("display");
const buttons = document.querySelectorAll(".num");

let expression = "";
let firstPress = true;
let history = [];

function updateDisplay() {
    if (expression === "") {
        display.textContent = "0";
    } else {
        display.textContent = expression;
    }
}

function downloadHistory() {

    if (history.length === 0) {
        alert("No calculation history to download.");
        return;
    }

    const text = history.join("\n");

    const blob = new Blob([text], { type: "text/plain" });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "Calculation_History.txt";

    link.click();

    URL.revokeObjectURL(link.href);
}

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;

        // First button removes hint
        if (firstPress) {
            expression = "";
            firstPress = false;
        }

        // Clear
        if (value === "C") {

            expression = "";
            updateDisplay();
            return;
        }

        if (value === "←") {

            expression = expression.slice(0, -1);
            updateDisplay();
            return;
        }

        if (value === "=") {

            try {

                const calculation = expression
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/");

                const answer = eval(calculation);

                history.push(expression + " = " + answer);

                expression = answer.toString();

                updateDisplay();

            } catch {

                display.textContent = "Error";

                expression = "";
            }

            return;
        }

        if (value === "Download") {

            downloadHistory();
            return;
        }

        expression += value;

        updateDisplay();

    });

});