document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.buttons button');
    let currentInput = '0';
    let shouldResetDisplay = false;

    // Add a click event listener to every button
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const buttonText = button.textContent;

            // Handle different button types
            if (buttonText === 'C') {
                // Clear the display
                currentInput = '0';
            } else if (buttonText === '=') {
                // Calculate the result
                try {
                    // Use eval() to calculate the string expression.
                    // Note: eval() is powerful but can be a security risk in other contexts.
                    currentInput = eval(currentInput).toString();
                } catch (error) {
                    currentInput = 'Error';
                }
                shouldResetDisplay = true;
            } else {
                // Handle numbers and operators
                if (currentInput === '0' || shouldResetDisplay) {
                    currentInput = buttonText;
                    shouldResetDisplay = false;
                } else {
                    currentInput += buttonText;
                }
            }

            // Update the display
            display.textContent = currentInput;
        });
    });
});