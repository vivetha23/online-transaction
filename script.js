let balance = 50000;
const balanceSpan = document.getElementById('balance');
const transferBtn = document.getElementById('transferBtn');
const transactionList = document.getElementById('transactionList');
const message = document.getElementById('message');

transferBtn.addEventListener('click', () => {
    const recipient = document.getElementById('recipient').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);

    message.textContent = '';

    if (!recipient || isNaN(amount) || amount <= 0) {
        message.textContent = 'Please enter valid recipient and amount.';
        return;
    }

    if (amount > balance) {
        message.textContent = 'Insufficient balance.';
        return;
    }

    // Deduct balance
    balance -= amount;
    balanceSpan.textContent = balance.toFixed(2);

    // Add to transaction list
    const li = document.createElement('li');
    li.textContent = `- ₹${amount.toFixed(2)} (Transfer to ${recipient})`;
    transactionList.prepend(li);

    // Clear inputs
    document.getElementById('recipient').value = '';
    document.getElementById('amount').value = '';

    message.style.color = 'green';
    message.textContent = 'Transfer successful!';
});
