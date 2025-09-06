// Budget Desk - Personal Finance Manager
// YNAB-inspired budgeting application

class BudgetDesk {
    constructor() {
        this.data = {
            income: [],
            categories: [],
            expenses: [],
            transactions: []
        };
        this.init();
    }

    init() {
        this.loadData();
        this.updateDashboard();
        this.updateBudgetTable();
        this.updateAgedMoney();
        this.updateTransactions();
        this.updateCategorySelects();
    }

    // Data Management
    saveData() {
        localStorage.setItem('budgetDeskData', JSON.stringify(this.data));
    }

    loadData() {
        const savedData = localStorage.getItem('budgetDeskData');
        if (savedData) {
            this.data = JSON.parse(savedData);
        } else {
            // Initialize with some default categories
            this.data.categories = [
                { id: 1, name: 'Housing', budgeted: 0, spent: 0 },
                { id: 2, name: 'Food', budgeted: 0, spent: 0 },
                { id: 3, name: 'Transportation', budgeted: 0, spent: 0 },
                { id: 4, name: 'Savings', budgeted: 0, spent: 0 },
                { id: 5, name: 'Entertainment', budgeted: 0, spent: 0 }
            ];
        }
    }

    // Income Management
    addIncome() {
        const amount = parseFloat(document.getElementById('incomeAmount').value);
        const source = document.getElementById('incomeSource').value.trim();

        if (!amount || amount <= 0) {
            this.showMessage('Please enter a valid income amount.', 'error');
            return;
        }

        if (!source) {
            this.showMessage('Please enter an income source.', 'error');
            return;
        }

        const income = {
            id: Date.now(),
            amount: amount,
            source: source,
            date: new Date().toISOString()
        };

        this.data.income.push(income);
        this.addTransaction('income', amount, source, 'Income');
        this.saveData();
        this.updateDashboard();
        this.updateAgedMoney();
        this.updateTransactions();

        // Clear form
        document.getElementById('incomeAmount').value = '';
        document.getElementById('incomeSource').value = '';

        this.showMessage(`Added $${amount.toFixed(2)} from ${source}`, 'success');
    }

    resetIncome() {
        if (this.data.income.length === 0) {
            this.showMessage('No income to reset.', 'error');
            return;
        }

        const totalIncome = this.data.income.reduce((sum, income) => sum + income.amount, 0);
        const confirmMessage = `Are you sure you want to reset all income? This will remove $${totalIncome.toFixed(2)} from your budget.`;
        
        if (!confirm(confirmMessage)) {
            return;
        }

        // Clear all income
        this.data.income = [];
        
        // Remove income transactions
        this.data.transactions = this.data.transactions.filter(transaction => transaction.type !== 'income');
        
        this.saveData();
        this.updateDashboard();
        this.updateAgedMoney();
        this.updateTransactions();

        this.showMessage('All income has been reset to zero.', 'success');
    }

    resetCategories() {
        if (this.data.categories.length === 0) {
            this.showMessage('No categories to reset.', 'error');
            return;
        }

        const customCategories = this.data.categories.filter(cat => 
            !['Housing', 'Food', 'Transportation', 'Savings', 'Entertainment'].includes(cat.name)
        );

        if (customCategories.length === 0) {
            this.showMessage('No custom categories to reset.', 'error');
            return;
        }

        const confirmMessage = `Are you sure you want to reset all custom categories? This will remove ${customCategories.length} categories and any budgeted money will become available.`;
        
        if (!confirm(confirmMessage)) {
            return;
        }

        // Reset custom categories to default
        this.data.categories = [
            { id: 1, name: 'Housing', budgeted: 0, spent: 0 },
            { id: 2, name: 'Food', budgeted: 0, spent: 0 },
            { id: 3, name: 'Transportation', budgeted: 0, spent: 0 },
            { id: 4, name: 'Savings', budgeted: 0, spent: 0 },
            { id: 5, name: 'Entertainment', budgeted: 0, spent: 0 }
        ];

        this.saveData();
        this.updateDashboard();
        this.updateBudgetTable();
        this.updateCategorySelects();

        this.showMessage('All custom categories have been reset to defaults.', 'success');
    }

    resetExpenses() {
        if (this.data.expenses.length === 0) {
            this.showMessage('No expenses to reset.', 'error');
            return;
        }

        const totalExpenses = this.data.expenses.reduce((sum, expense) => sum + expense.amount, 0);
        const confirmMessage = `Are you sure you want to reset all expenses? This will remove $${totalExpenses.toFixed(2)} in expense records.`;
        
        if (!confirm(confirmMessage)) {
            return;
        }

        // Clear all expenses
        this.data.expenses = [];
        
        // Reset spent amounts in categories
        this.data.categories.forEach(category => {
            category.spent = 0;
        });
        
        // Remove expense transactions
        this.data.transactions = this.data.transactions.filter(transaction => transaction.type !== 'expense');
        
        this.saveData();
        this.updateDashboard();
        this.updateBudgetTable();
        this.updateTransactions();

        this.showMessage('All expenses have been reset.', 'success');
    }

    resetEverything() {
        const confirmMessage = `🚨 WARNING: This will delete ALL data including income, categories, expenses, and transactions. This action cannot be undone. Are you absolutely sure?`;
        
        if (!confirm(confirmMessage)) {
            return;
        }

        // Double confirmation for safety
        const doubleConfirm = confirm('This is your final warning. Click OK to permanently delete ALL data.');
        
        if (!doubleConfirm) {
            return;
        }

        // Reset to initial state
        this.data = {
            income: [],
            categories: [
                { id: 1, name: 'Housing', budgeted: 0, spent: 0 },
                { id: 2, name: 'Food', budgeted: 0, spent: 0 },
                { id: 3, name: 'Transportation', budgeted: 0, spent: 0 },
                { id: 4, name: 'Savings', budgeted: 0, spent: 0 },
                { id: 5, name: 'Entertainment', budgeted: 0, spent: 0 }
            ],
            expenses: [],
            transactions: []
        };

        this.saveData();
        this.updateDashboard();
        this.updateBudgetTable();
        this.updateAgedMoney();
        this.updateTransactions();
        this.updateCategorySelects();

        this.showMessage('Everything has been reset to initial state.', 'success');
    }

    // Category Management
    addCategory() {
        const name = document.getElementById('categoryName').value.trim();

        if (!name) {
            this.showMessage('Please enter a category name.', 'error');
            return;
        }

        // Check if category already exists
        if (this.data.categories.some(cat => cat.name.toLowerCase() === name.toLowerCase())) {
            this.showMessage('Category already exists.', 'error');
            return;
        }

        const category = {
            id: Date.now(),
            name: name,
            budgeted: 0,
            spent: 0
        };

        this.data.categories.push(category);
        this.saveData();
        this.updateBudgetTable();
        this.updateCategorySelects();

        // Clear form
        document.getElementById('categoryName').value = '';

        this.showMessage(`Added category: ${name}`, 'success');
    }

    removeCategory(categoryId) {
        const category = this.data.categories.find(cat => cat.id === categoryId);
        if (!category) {
            this.showMessage('Category not found.', 'error');
            return;
        }

        // Check if category has any budgeted amount or expenses
        if (category.budgeted > 0 || category.spent > 0) {
            const confirmMessage = `Category "${category.name}" has $${category.budgeted.toFixed(2)} budgeted and $${category.spent.toFixed(2)} spent. Are you sure you want to delete it? This will move any budgeted money to "Available to Budget".`;
            
            if (!confirm(confirmMessage)) {
                return;
            }

            // Move budgeted money to available (we'll handle this in the dashboard)
            // Remove expenses from this category
            this.data.expenses = this.data.expenses.filter(expense => expense.categoryId !== categoryId);
        }

        // Remove the category
        this.data.categories = this.data.categories.filter(cat => cat.id !== categoryId);
        this.saveData();
        this.updateDashboard();
        this.updateBudgetTable();
        this.updateCategorySelects();
        this.updateTransactions();

        this.showMessage(`Removed category: ${category.name}`, 'success');
    }

    // Expense Management
    addExpense() {
        const categoryId = parseInt(document.getElementById('expenseCategory').value);
        const amount = parseFloat(document.getElementById('expenseAmount').value);
        const description = document.getElementById('expenseDescription').value.trim();

        if (!categoryId) {
            this.showMessage('Please select a category.', 'error');
            return;
        }

        if (!amount || amount <= 0) {
            this.showMessage('Please enter a valid expense amount.', 'error');
            return;
        }

        if (!description) {
            this.showMessage('Please enter an expense description.', 'error');
            return;
        }

        const category = this.data.categories.find(cat => cat.id === categoryId);
        if (!category) {
            this.showMessage('Category not found.', 'error');
            return;
        }

        const expense = {
            id: Date.now(),
            categoryId: categoryId,
            amount: amount,
            description: description,
            date: new Date().toISOString()
        };

        this.data.expenses.push(expense);
        category.spent += amount;
        this.addTransaction('expense', amount, description, category.name);
        this.saveData();
        this.updateDashboard();
        this.updateBudgetTable();
        this.updateTransactions();

        // Clear form
        document.getElementById('expenseCategory').value = '';
        document.getElementById('expenseAmount').value = '';
        document.getElementById('expenseDescription').value = '';

        this.showMessage(`Added expense: ${description}`, 'success');
    }

    // Money Movement
    moveMoney() {
        const fromCategoryId = parseInt(document.getElementById('fromCategory').value);
        const toCategoryId = parseInt(document.getElementById('toCategory').value);
        const amount = parseFloat(document.getElementById('moveAmount').value);

        if (!fromCategoryId || !toCategoryId) {
            this.showMessage('Please select both categories.', 'error');
            return;
        }

        if (fromCategoryId === toCategoryId) {
            this.showMessage('Cannot move money to the same category.', 'error');
            return;
        }

        if (!amount || amount <= 0) {
            this.showMessage('Please enter a valid amount.', 'error');
            return;
        }

        const fromCategory = this.data.categories.find(cat => cat.id === fromCategoryId);
        const toCategory = this.data.categories.find(cat => cat.id === toCategoryId);

        if (!fromCategory || !toCategory) {
            this.showMessage('Category not found.', 'error');
            return;
        }

        if (fromCategory.budgeted < amount) {
            this.showMessage('Insufficient budgeted amount in source category.', 'error');
            return;
        }

        fromCategory.budgeted -= amount;
        toCategory.budgeted += amount;

        this.addTransaction('move', amount, 
            `Moved from ${fromCategory.name} to ${toCategory.name}`, 
            'Money Movement');

        this.saveData();
        this.updateDashboard();
        this.updateBudgetTable();
        this.updateTransactions();

        // Clear form
        document.getElementById('fromCategory').value = '';
        document.getElementById('toCategory').value = '';
        document.getElementById('moveAmount').value = '';

        this.showMessage(`Moved $${amount.toFixed(2)} from ${fromCategory.name} to ${toCategory.name}`, 'success');
    }

    // Budget Assignment
    assignBudget(categoryId, amount) {
        const category = this.data.categories.find(cat => cat.id === categoryId);
        if (!category) return;

        category.budgeted = amount;
        this.saveData();
        this.updateDashboard();
        this.updateBudgetTable();
    }

    // Transaction Management
    addTransaction(type, amount, description, category) {
        const transaction = {
            id: Date.now(),
            type: type,
            amount: amount,
            description: description,
            category: category,
            date: new Date().toISOString()
        };

        this.data.transactions.unshift(transaction);
        
        // Keep only last 50 transactions
        if (this.data.transactions.length > 50) {
            this.data.transactions = this.data.transactions.slice(0, 50);
        }
    }

    // Dashboard Updates
    updateDashboard() {
        const totalIncome = this.data.income.reduce((sum, income) => sum + income.amount, 0);
        const totalBudgeted = this.data.categories.reduce((sum, cat) => sum + cat.budgeted, 0);
        const totalSpent = this.data.categories.reduce((sum, cat) => sum + cat.spent, 0);
        const totalAvailable = totalIncome - totalBudgeted;

        document.getElementById('totalIncome').textContent = this.formatCurrency(totalIncome);
        document.getElementById('totalBudgeted').textContent = this.formatCurrency(totalBudgeted);
        document.getElementById('totalSpent').textContent = this.formatCurrency(totalSpent);
        document.getElementById('totalAvailable').textContent = this.formatCurrency(totalAvailable);
    }

    updateBudgetTable() {
        const tbody = document.getElementById('budgetTableBody');
        tbody.innerHTML = '';

        this.data.categories.forEach(category => {
            const available = category.budgeted - category.spent;
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td class="category-name">${category.name}</td>
                <td class="amount neutral">${this.formatCurrency(category.budgeted)}</td>
                <td class="amount neutral">${this.formatCurrency(category.spent)}</td>
                <td class="amount ${available >= 0 ? 'positive' : 'negative'}">${this.formatCurrency(available)}</td>
                <td>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <input type="number" 
                               value="${category.budgeted}" 
                               step="0.01" 
                               min="0" 
                               onchange="budgetApp.assignBudget(${category.id}, parseFloat(this.value))"
                               style="width: 80px; padding: 4px; border: 1px solid #ced4da; border-radius: 4px;">
                        <button class="btn btn-danger" 
                                onclick="budgetApp.removeCategory(${category.id})"
                                title="Delete Category"
                                style="padding: 4px 8px; font-size: 0.8rem;">
                            🗑️
                        </button>
                    </div>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    }

    updateAgedMoney() {
        const now = new Date();
        const thisMonth = now.getMonth();
        const thisYear = now.getFullYear();
        const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
        const lastYear = thisMonth === 0 ? thisYear - 1 : thisYear;

        const thisMonthIncome = this.data.income
            .filter(income => {
                const incomeDate = new Date(income.date);
                return incomeDate.getMonth() === thisMonth && incomeDate.getFullYear() === thisYear;
            })
            .reduce((sum, income) => sum + income.amount, 0);

        const lastMonthIncome = this.data.income
            .filter(income => {
                const incomeDate = new Date(income.date);
                return incomeDate.getMonth() === lastMonth && incomeDate.getFullYear() === lastYear;
            })
            .reduce((sum, income) => sum + income.amount, 0);

        // Calculate average age of money (simplified)
        const totalIncome = this.data.income.reduce((sum, income) => sum + income.amount, 0);
        const totalSpent = this.data.categories.reduce((sum, cat) => sum + cat.spent, 0);
        const averageAge = totalIncome > 0 ? Math.round((totalIncome - totalSpent) / totalIncome * 30) : 0;

        document.getElementById('averageAge').textContent = `${averageAge} days`;
        document.getElementById('thisMonthIncome').textContent = this.formatCurrency(thisMonthIncome);
        document.getElementById('lastMonthIncome').textContent = this.formatCurrency(lastMonthIncome);
    }

    updateTransactions() {
        const container = document.getElementById('transactionsContainer');
        
        if (this.data.transactions.length === 0) {
            container.innerHTML = '<p class="no-transactions">No transactions yet. Add some income or expenses to get started!</p>';
            return;
        }

        container.innerHTML = '';
        
        this.data.transactions.slice(0, 20).forEach(transaction => {
            const transactionDiv = document.createElement('div');
            transactionDiv.className = 'transaction-item';
            
            const date = new Date(transaction.date).toLocaleDateString();
            const amountClass = transaction.type === 'income' ? 'income' : 'expense';
            const amountPrefix = transaction.type === 'income' ? '+' : '-';
            
            transactionDiv.innerHTML = `
                <div class="transaction-details">
                    <div class="transaction-description">${transaction.description}</div>
                    <div class="transaction-category">${transaction.category} • ${date}</div>
                </div>
                <div class="transaction-amount ${amountClass}">
                    ${amountPrefix}${this.formatCurrency(transaction.amount)}
                </div>
            `;
            
            container.appendChild(transactionDiv);
        });
    }

    updateCategorySelects() {
        const selects = ['expenseCategory', 'fromCategory', 'toCategory'];
        
        selects.forEach(selectId => {
            const select = document.getElementById(selectId);
            const currentValue = select.value;
            
            // Clear existing options except the first one
            select.innerHTML = selectId === 'expenseCategory' ? 
                '<option value="">Select Category</option>' : 
                '<option value="">From Category</option>';
            
            this.data.categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category.id;
                option.textContent = category.name;
                select.appendChild(option);
            });
            
            // Restore previous selection if it still exists
            if (currentValue && this.data.categories.some(cat => cat.id == currentValue)) {
                select.value = currentValue;
            }
        });
    }

    // Utility Functions
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }

    showMessage(message, type) {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.message');
        existingMessages.forEach(msg => msg.remove());

        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;

        // Insert at the top of the container
        const container = document.querySelector('.container');
        container.insertBefore(messageDiv, container.firstChild);

        // Auto-remove after 3 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
}

// Global functions for HTML onclick events
function addIncome() {
    budgetApp.addIncome();
}

function resetIncome() {
    budgetApp.resetIncome();
}

function resetCategories() {
    budgetApp.resetCategories();
}

function resetExpenses() {
    budgetApp.resetExpenses();
}

function resetEverything() {
    budgetApp.resetEverything();
}

function addCategory() {
    budgetApp.addCategory();
}

function addExpense() {
    budgetApp.addExpense();
}

function moveMoney() {
    budgetApp.moveMoney();
}

function removeCategory(categoryId) {
    budgetApp.removeCategory(categoryId);
}

// Initialize the app
let budgetApp;
document.addEventListener('DOMContentLoaded', function() {
    budgetApp = new BudgetDesk();
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'Enter':
                e.preventDefault();
                // Focus on the first input in the focused card
                const focusedCard = document.activeElement.closest('.input-card');
                if (focusedCard) {
                    const button = focusedCard.querySelector('.btn');
                    if (button) button.click();
                }
                break;
        }
    }
});

// Add form validation
document.addEventListener('input', function(e) {
    if (e.target.type === 'number') {
        // Ensure positive numbers
        if (e.target.value < 0) {
            e.target.value = 0;
        }
    }
});

// Add enter key support for forms
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const input = e.target;
        const card = input.closest('.input-card');
        if (card) {
            const button = card.querySelector('.btn');
            if (button) {
                button.click();
            }
        }
    }
});





