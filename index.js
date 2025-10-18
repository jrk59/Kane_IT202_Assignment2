// reverse string
const revButton = document.getElementById('revButton');
const revInput = document.getElementById('revInput');
const revP = document.getElementById('revP');

revButton.addEventListener('click', function() {
    revP.textContent = 'Reversed String: ' + revInput.value.split('').reverse().join('');
});


// palindrome check
const palButton = document.getElementById('palButton');
const palInput = document.getElementById('palInput');
const palP = document.getElementById('palP');

palButton.addEventListener('click', function() {
    const palStr = palInput.value
    if (!/^\d+$/.test(palStr)) { // i think this is literally the first time i've ever had to use a regex since CS288
        palP.textContent = 'Please enter a string consisting of only numbers.';
    }
    else if (palStr === palStr.split('').reverse().join('')) {
        palP.textContent = '"' + palStr + '" is a palindrome!';
    }
    else {
        palP.textContent = '"' + palStr + '" is not a palindrome.';
    }
});


// tip calculator
const calcButton = document.getElementById('calcButton');
const billInput = document.getElementById('billInput');
const tipInput = document.getElementById('tipInput');
const tipP = document.getElementById('tipP');

calcButton.addEventListener('click', function() {
    const bill = parseFloat(billInput.value);
    const tipPercent = parseFloat(tipInput.value);
    if (isNaN(bill) || isNaN(tipPercent)) {
        tipP.textContent = 'Please enter valid numbers for both fields.';
        return;
    }
    const tipAmount = bill * (tipPercent / 100);
    const total = bill + tipAmount;
    tipP.textContent = 'Tip Amount: $' + tipAmount.toFixed(2) + ' | Total Amount: $' + total.toFixed(2);
});