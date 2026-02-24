// Get elements
const lengthInput = document.getElementById("length");
const uppercaseCheckbox = document.getElementById("includeUppercase");
const lowercaseCheckbox = document.getElementById("includeLowercase");
const numbersCheckbox = document.getElementById("includeNumbers");
const symbolsCheckbox = document.getElementById("includeSymbols");
const generateBtn = document.getElementById("generateBtn");
const result = document.getElementById("result");

// Character sets
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+[]{}|;:,.<>?";

// Generate password function
function generatePassword() {
    const length = parseInt(lengthInput.value);
    let allChars = "";
    let password = "";

    if (uppercaseCheckbox.checked) {
        allChars += upperChars;
    }
    if (lowercaseCheckbox.checked) {
        allChars += lowerChars;
    }
    if (numbersCheckbox.checked) {
        allChars += numberChars;
    }
    if (symbolsCheckbox.checked) {
        allChars += symbolChars;
    }

    if (allChars === "") {
        result.textContent = "Please select at least one option!";
        return;
    }

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
    }

    result.textContent = password;
}

// Event listener
generateBtn.addEventListener("click", generatePassword);
