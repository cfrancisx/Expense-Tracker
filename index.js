let expenses = localStorage.getItem("expenses") ? JSON.parse(localStorage.getItem("expenses")) : [];

const form = document.getElementById("expense-form")
const descriptionInput = document.getElementById("description")
const amountInput = document.getElementById("amount")
const categoryInput = document.getElementById("category")
let expenseList = document.getElementById("expense-list")
let totalInput = document.getElementById("total")

form.addEventListener("submit", function (e) {
    e.preventDefault();
    
    const newExpense = {
        id: Date.now(),
        description: descriptionInput.value,
        amount: parseFloat(amountInput.value),
        category: categoryInput.value
    };

    expenses.push(newExpense);
    form.reset();

    renderExpenses()
})

function renderExpenses() {
    expenseList.innerHTML = ""
    
    expenses.forEach(function (expense) {
    
    const li = document.createElement("li")
        li.innerHTML = `${expense.description} ${expense.category} ${expense.amount}
        <button class="delete-btn" data-id="${expense.id}">Delete</button>`
        expenseList.appendChild(li)
    })

    updateTotal()

    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function updateTotal() {
    const total = expenses.reduce(function (accumulator, currentItem) {
        return accumulator + currentItem.amount
    }, 0)
    totalInput.innerHTML = total;
}

expenseList.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete-btn")) {
        const idToDelete = Number(e.target.dataset.id);
        expenses = expenses.filter(function (expense) {
            return expense.id !== idToDelete;
        });
        renderExpenses();
    }
});

renderExpenses();