import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5000/api/expenses';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState('');

  // Load expenses from backend when page opens
  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(API_URL);
      setExpenses(res.data);
    } catch (error) {
      console.error('Failed to fetch expenses:', error);
    }
  };

  // Send new expense to backend
  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    try {
      const res = await axios.post(API_URL, {
        title,
        amount: Number(amount),
        category,
        date: date || undefined,
      });

      setExpenses([res.data, ...expenses]);
      setTitle('');
      setAmount('');
      setDate('');
    } catch (error) {
      console.error('Failed to add expense:', error);
    }
  };

  // Delete expense from backend
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setExpenses(expenses.filter((expense) => expense._id !== id));
    } catch (error) {
      console.error('Failed to delete expense:', error);
    }
  };

  const totalSpent = expenses.reduce((total, item) => total + item.amount, 0);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="total-card">
        <p>Total Spent</p>
        <h2>₹{totalSpent.toLocaleString('en-IN')}</h2>
      </div>

      <form className="expense-form" onSubmit={handleAddExpense}>
        <input
          type="text"
          placeholder="What did you spend on? (e.g., Groceries)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Bills">Bills</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button type="submit">Add Expense</button>
      </form>

      <ul className="expense-list">
        {expenses.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#64748b' }}>No expenses added yet.</p>
        ) : (
          expenses.map((expense) => (
            <li key={expense._id} className="expense-item">
              <div className="expense-info">
                <strong>{expense.title}</strong>
                <span>
                  {expense.category} • {new Date(expense.date).toLocaleDateString('en-IN')}
                </span>
              </div>
              <div className="expense-actions">
                <span className="amount">₹{expense.amount}</span>
                <button className="delete-btn" onClick={() => handleDelete(expense._id)}>
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
