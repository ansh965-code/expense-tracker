import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const categories = ["Food", "Travel", "Bills", "Other"];

export default function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [filter, setFilter] = useState("All");
  const [expenses, setExpenses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("expenses")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || Number(amount) <= 0) return;

    const newExpense = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category,
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter((item) => item.id !== id));
  }

  const visibleExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((item) => (item.category || "Other") === filter);

  const total = visibleExpenses.reduce((sum, item) => sum + item.amount, 0);
  const chartData = categories.map((c) => ({
    name: c,
    amount: expenses
      .filter((item) => (item.category || "Other") === c)
      .reduce((sum, item) => sum + item.amount, 0),
  }));

  return (
    <main>
      <h1>Expense Tracker</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button>Add</button>
      </form>

      <label>
        Filter:{" "}
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>

      <h2>Total: ₹{total.toFixed(2)}</h2>

      <ResponsiveContainer width="100%" height={250}>
  <BarChart data={chartData}>
    <XAxis dataKey="name" stroke="#e2e8f0" />
    <YAxis stroke="#e2e8f0" />
    <Tooltip contentStyle={{ background: "#0f172a" }} />
    <Bar dataKey="amount" fill="#3b82f6" />
  </BarChart>
</ResponsiveContainer>
      <ul>
        {visibleExpenses.map((item) => (
          <li key={item.id}>
            {item.title} ({item.category || "Other"}): ₹{item.amount}{" "}
            <button onClick={() => deleteExpense(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}