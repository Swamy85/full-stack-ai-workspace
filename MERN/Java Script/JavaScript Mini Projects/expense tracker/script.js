// ========================================
// Application State
// ========================================

let transactions = [];


// ========================================
// DOM Elements
// ========================================

const transactionForm =
    document.getElementById("transactionForm");

const descriptionInput =
    document.getElementById("description");

const amountInput =
    document.getElementById("amount");

const typeInput =
    document.getElementById("type");

const categoryInput =
    document.getElementById("category");

const transactionList =
    document.getElementById("transactionList");

const balanceElement =
    document.getElementById("balance");

const incomeElement =
    document.getElementById("income");

const expenseElement =
    document.getElementById("expense");


// ========================================
// Add Transaction
// ========================================

transactionForm.addEventListener(
    "submit",
    event => {

        // Prevent page refresh
        event.preventDefault();

        // Read input values
        const description =
            descriptionInput.value.trim();

        const amount =
            Number(amountInput.value);

        const type =
            typeInput.value;

        const category =
            categoryInput.value;

        // Create transaction object
        const transaction = {

            id: Date.now(),

            description: description,

            amount: amount,

            type: type,

            category: category
        };

        // Add transaction to state
        transactions.push(transaction);

        // Save data
        saveTransactions();

        // Clear form
        transactionForm.reset();

        // Update UI
        renderTransactions();
    }
);


// ========================================
// Render Transactions
// ========================================

function renderTransactions() {

    // Clear current list
    transactionList.innerHTML = "";

    // Create UI for every transaction
    transactions.forEach(transaction => {

        const li =
            document.createElement("li");

        // Add income/expense class
        li.classList.add(transaction.type);

        li.innerHTML = `
            <div>
                <strong>
                    ${transaction.description}
                </strong>

                <small>
                    ${transaction.category}
                </small>
            </div>

            <div>
                ₹${transaction.amount}

                <button data-id="${transaction.id}">
                    ❌
                </button>
            </div>
        `;

        transactionList.appendChild(li);
    });

    // Update totals
    updateSummary();
}


// ========================================
// Update Summary
// ========================================

function updateSummary() {

    // Calculate income
    const income = transactions
        .filter(
            transaction =>
                transaction.type === "income"
        )
        .reduce(
            (total, transaction) =>
                total + transaction.amount,
            0
        );

    // Calculate expenses
    const expense = transactions
        .filter(
            transaction =>
                transaction.type === "expense"
        )
        .reduce(
            (total, transaction) =>
                total + transaction.amount,
            0
        );

    // Calculate balance
    const balance = income - expense;

    // Update UI
    incomeElement.textContent =
        `₹${income}`;

    expenseElement.textContent =
        `₹${expense}`;

    balanceElement.textContent =
        `₹${balance}`;
}


// ========================================
// Delete Transaction
// ========================================

function deleteTransaction(id) {

    // Remove transaction
    transactions = transactions.filter(
        transaction =>
            transaction.id !== id
    );

    // Save changes
    saveTransactions();

    // Refresh UI
    renderTransactions();
}


// ========================================
// Event Delegation
// ========================================

transactionList.addEventListener(
    "click",
    event => {

        // Find clicked button
        const button =
            event.target.closest("button");

        // Ignore clicks outside buttons
        if (!button) {
            return;
        }

        // Get ID
        const id =
            Number(button.dataset.id);

        // Delete transaction
        deleteTransaction(id);
    }
);


// ========================================
// Save Transactions
// ========================================

function saveTransactions() {

    // Convert array to JSON
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}


// ========================================
// Load Transactions
// ========================================

function loadTransactions() {

    // Get saved JSON
    const savedTransactions =
        localStorage.getItem("transactions");

    // Restore if data exists
    if (savedTransactions) {

        transactions =
            JSON.parse(savedTransactions);
    }

    // Render saved data
    renderTransactions();
}


// ========================================
// Start Application
// ========================================

loadTransactions();