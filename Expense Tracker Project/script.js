const form = document.getElementById("transactionForm");

const description = document.getElementById("description");

const amount = document.getElementById("amount");

const type = document.getElementById("type");

const transactionList = document.getElementById("transactionList");
let transactions = [];
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = description.value;
    const money = Number(amount.value);
    const category = type.value;

    if (money <= 0 || !Number.isFinite(money)) {
        alert("Please enter a valid amount!");
        return;
    }

    const transaction = {
        description: name,
        amount: money,
        type: category
    };

    transactions.push(transaction);

    displayTransactions();
    updateSummary();

    form.reset();
});
function displayTransactions() {

    transactionList.innerHTML = "";

    for (let i = 0; i < transactions.length; i++) {

        const li = document.createElement("li");

        const details = document.createElement("span");

        details.textContent =
            transactions[i].description +
            " - ₹" + transactions[i].amount +
            " (" + transactions[i].type + ")";

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            transactions.splice(i, 1);

            displayTransactions();

            updateSummary();

        });

        li.appendChild(details);

        li.appendChild(deleteBtn);

        transactionList.appendChild(li);
    }
}
function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    for (let i = 0; i < transactions.length; i++) {

        if (transactions[i].type === "income") {
            totalIncome += transactions[i].amount;
        } 
        else {
            totalExpense += transactions[i].amount;
        }
    }

    let balance = totalIncome - totalExpense;

    document.getElementById("income").textContent = "₹" + totalIncome;

    document.getElementById("expense").textContent = "₹" + totalExpense;

    document.getElementById("balance").textContent = "₹" + balance;
}