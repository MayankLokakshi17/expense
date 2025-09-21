const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // make sure public folder exists

const DATA_FILE = './expenses.json';

const readExpenses = () => fs.existsSync(DATA_FILE) ? JSON.parse(fs.readFileSync(DATA_FILE)) : [];
const saveExpenses = (expenses) => fs.writeFileSync(DATA_FILE, JSON.stringify(expenses,null,2));

app.get('/api/expenses', (req,res) => res.json(readExpenses()));
app.post('/api/expenses', (req,res) => {
    const expenses = readExpenses();
    expenses.push(req.body);
    saveExpenses(expenses);
    res.json({ message: 'Expense added' });
});
app.delete('/api/expenses/:index', (req,res) => {
    const expenses = readExpenses();
    expenses.splice(req.params.index,1);
    saveExpenses(expenses);
    res.json({ message: 'Expense deleted' });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
