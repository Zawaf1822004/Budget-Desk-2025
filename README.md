# 💰 Budget Desk - Personal Finance Manager

A YNAB-inspired budgeting web application that helps you manage your personal finances with the "Give Every Dollar a Job" philosophy.

## Features

### Core Budgeting Functions
- **Add Income** - Track money received from various sources
- **Reset Income** - Clear all income data when needed
- **Budget Categories** - Create and manage spending categories
- **Delete Categories** - Remove unwanted categories with safety confirmations
- **Assign Money** - Allocate income to specific categories
- **Track Spending** - Record expenses under each category
- **Move Money** - Transfer funds between categories when needed
- **Aged Money Simulation** - Visualize how "old" your money is to encourage better spending habits
- **Transaction History** - View all recent income and expense transactions

### Dashboard
- Total Income tracking
- Budgeted amount overview
- Total spent monitoring
- Available balance calculation

### Reset & Settings
- **Reset Income Only** - Clear income while keeping categories and expenses
- **Reset Categories Only** - Remove custom categories, keep defaults
- **Reset Expenses Only** - Clear expense records, reset spending
- **Reset Everything** - Complete fresh start with double confirmation

### Design Features
- Clean, minimal interface inspired by Careerflow AI
- Responsive design for desktop and mobile
- Professional color scheme with blue accents
- Intuitive user experience

## Getting Started

1. **Open the Application**
   - Simply open `index.html` in your web browser
   - No installation or server setup required

2. **Initial Setup**
   - The app comes with default categories: Housing, Food, Transportation, Savings, Entertainment
   - You can add more categories as needed

3. **Start Budgeting**
   - Add your income sources
   - Assign money to different categories
   - Track your expenses
   - Move money between categories when needed

## How to Use

### Adding Income
1. Enter the amount received
2. Specify the source (e.g., "Salary", "Freelance")
3. Click "Add Income"

### Managing Categories
1. Add new categories using the "Add Category" section
2. Assign budget amounts by editing the values in the budget table
3. Delete categories using the 🗑️ button (with safety confirmation)
4. Categories automatically calculate available balance

### Tracking Expenses
1. Select a category from the dropdown
2. Enter the expense amount
3. Add a description
4. Click "Add Expense"

### Moving Money
1. Select source and destination categories
2. Enter the amount to move
3. Click "Move Money"

### Reset Options
1. **Reset Income**: Click "Reset Income" button in Add Income section
2. **Reset Categories**: Use "Reset Categories Only" in Settings section
3. **Reset Expenses**: Use "Reset Expenses Only" in Settings section
4. **Reset Everything**: Use "Reset Everything" in Settings section (requires double confirmation)

## Key Concepts

### Give Every Dollar a Job
Every dollar of income should be assigned to a specific category, ensuring you know exactly where your money is going.

### Roll With the Punches
When you overspend in one category, you can move money from another category to cover the shortfall.

### Aged Money
The app tracks how "old" your money is, encouraging you to spend last month's income rather than this month's.

## Data Storage

- All data is stored locally in your browser using localStorage
- Your data persists between sessions
- No data is sent to external servers

## Browser Compatibility

- Works on all modern browsers
- Optimized for Chrome, Firefox, Safari, and Edge
- Mobile-responsive design

## Color Scheme

- Primary Blue: #007BFF
- Dark Blue (hover): #0056b3
- Light Gray (background): #f8f9fa
- Text Dark: #333333
- Text Light: #6c757d
- White: #ffffff

## Keyboard Shortcuts

- **Ctrl/Cmd + Enter**: Submit the current form
- **Enter**: Submit forms when focused on input fields

## Tips for Success

1. **Start Simple**: Begin with 5-7 main categories
2. **Be Consistent**: Enter transactions regularly
3. **Review Regularly**: Check your budget weekly
4. **Adjust as Needed**: Don't be afraid to move money between categories
5. **Use Aged Money**: Try to spend last month's income
6. **Use Reset Options**: Clean up data when starting fresh
7. **Add Descriptions**: Always describe your expenses for better tracking

## Future Enhancements

Potential features for future versions:
- Monthly budget templates
- Financial goal tracking
- Expense categorization suggestions
- Data export/import
- Charts and visualizations
- Recurring transaction support

## Safety Features

- **Confirmation Dialogs**: All destructive actions require confirmation
- **Double Confirmation**: "Reset Everything" requires two confirmations
- **Data Validation**: Input validation prevents invalid entries
- **Local Storage**: All data stays on your device
- **No External Servers**: Complete privacy and security

## License

This is a prototype application created for demonstration purposes.

---

**Budget Desk** - Making personal finance simple and effective! 💰

*Built by Abrar Zawaf Khan*



