function generatePassword(passwordLength, includeLowercase, includeUppercase, includeNumbers, includeSymbols) {
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numberChars = '0123456789';
    const symbolChars = '¬!"£$%^&*()_+}{[]:@;/?>.<,|=';

    let allowedChars = '';
    let password = '';

    allowedChars += includeLowercase ? lowerCaseChars : '';
    allowedChars += includeUppercase ? upperCaseChars : '';
    allowedChars += includeNumbers ? numberChars : '';
    allowedChars += includeSymbols ? symbolChars : '';

    if (passwordLength <= 0) {
        return 'Password length must be at least one.';
    }

    if (allowedChars.length === 0) {
        return 'At least one set of characters must be selected.';
    }

    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    return password;
}

const rangeInput = document.getElementById('numRange');
const numberInput = document.getElementById('passwordLength');
const generateButton = document.getElementById('generateButton');
const copyButton = document.getElementById('copyPasswordButton');
const passwordOutput = document.getElementById('password');
const includeLowercase = document.getElementById('includeLowercase');
const includeUppercase = document.getElementById('includeUppercase');
const includeNumbers = document.getElementById('includeNumbers');
const includeSymbols = document.getElementById('includeSymbols');

function syncLength(value) {
    const min = Number(rangeInput.min);
    const max = Number(rangeInput.max);
    let numericValue = Number(value);

    if (Number.isNaN(numericValue)) {
        numericValue = min;
    }

    numericValue = Math.min(max, Math.max(min, numericValue));

    rangeInput.value = numericValue;
    numberInput.value = numericValue;
}

function generateAndCopyPassword() {
    const passwordLength = Number(numberInput.value);
    const password = generatePassword(
        passwordLength,
        includeLowercase.checked,
        includeUppercase.checked,
        includeNumbers.checked,
        includeSymbols.checked
    );

    passwordOutput.value = password;
    copyButton.disabled = false;

    navigator.clipboard.writeText(password)
        .catch(() => {
            passwordOutput.value = `${password} (copy failed)`;
        });
}

rangeInput.addEventListener('input', () => {
    syncLength(rangeInput.value);
});

numberInput.addEventListener('input', () => {
    syncLength(numberInput.value);
});

generateButton.addEventListener('click', generateAndCopyPassword);

copyButton.addEventListener('click', async () => {
    const password = passwordOutput.value;
    if (!password || password.includes('Your password')) {
        return;
    }

    try {
        await navigator.clipboard.writeText(password);
        copyButton.textContent = 'Copied!';
        setTimeout(() => {
            copyButton.textContent = 'Copy Password';
        }, 1500);
    } catch (error) {
        copyButton.textContent = 'Copy failed';
    }
});

syncLength(rangeInput.value);
generateAndCopyPassword();