// --- ELEMENTS ---
const inputField = document.getElementById('numInput');
const submitButton = document.getElementById('submitBtn');
const messagePara = document.getElementById('message');
const resetButton = document.getElementById('resetBtn');
let expenses = [];
const listContainer = document.getElementById('historyList');
const categorySelect = document.getElementById('categoryInput');

// --- FUNCTIONS ---
function addExpense() {
    const amount = parseFloat(inputField.value);
    const category = categorySelect.value;
    if (isNaN(amount)) {
        messagePara.innerText = 'Please enter an amount.';
    } else {
        expenses.push({ amount: amount, category: category });

        localStorage.setItem('expenses', JSON.stringify(expenses));

        inputField.value = '';
        let total = 0;
        for (let i = 0; i < expenses.length; i++) {
            total += expenses[i].amount;
        }

        const newItem = document.createElement('li');

        newItem.innerText = `${category}: $${amount}`;
        listContainer.appendChild(newItem);
        messagePara.innerText = "Total: $" + total;
    }
}

function resetForm() {
    inputField.value = '';
    messagePara.innerText = '';
    expenses = [];

    listContainer.innerHTML = '';

    localStorage.removeItem('expenses')
}

function loadExpenses() {
    const savedExpenses = localStorage.getItem('expenses');

    if (savedExpenses) {
        expenses = JSON.parse(savedExpenses);
        let total = 0
        for (let i = 0; i < expenses.length; i++) {
            const amount = expenses[i];
            total += amount;

            const newItem = document.createElement('li');
            newItem.innerText = '$' + amount;
            listContainer.appendChild(newItem);
        }
        messagePara.innerText = 'Total: $' + total;
    }
}

// --- EVENT LISTENERS ---
loadExpenses();
submitButton.addEventListener('click', addExpense);
resetButton.addEventListener('click', resetForm);
