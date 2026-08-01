import { useState, useEffect } from "react";
import Login from "./Login";
import {
  Wallet,
  Utensils,
  Plane,
  ShoppingBag,
  Pencil,
  Trash2,
  X,
  Moon,
  Sun,
  Calendar,
  AlertTriangle,
  Settings,
} from "lucide-react";

const API_URL = "https://expense-tracker-backend-dh28.onrender.com";

const categoryConfig = {
  food: {
    icon: Utensils,
    color:
      "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
  },
  travel: {
    icon: Plane,
    color: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
  },
  shopping: {
    icon: ShoppingBag,
    color:
      "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
  },
};

function formatDate(dateString) {
  const date = new Date(dateString);
  return (
    date.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) +
    " · " +
    date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
  );
}

function App() {
  const [amount, setAmount] = useState(""); // form ka amount input
  const [category, setCategory] = useState(""); // form ka category input
  const [expenses, setExpenses] = useState([]); // saari expenses ki list
  const [editingId, setEditingId] = useState(null); // kaunsi expense edit ho rahi
  const [filter, setFilter] = useState("all"); // konsa category filter active hai
  const [deleteConfirmId, setDeleteConfirmId] = useState(null); // delete confirm popup kis pe hai
  const [error, setError] = useState(""); // error message
  const [darkMode, setDarkMode] = useState(false); // dark mode on/off
  const [budget, setBudget] = useState(0); // current month ka budget
  const [budgetInput, setBudgetInput] = useState(""); // budget form ka temporary input
  const [showBudgetForm, setShowBudgetForm] = useState(false); // budget edit form dikh raha ya nahi
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    fetchExpenses();
    fetchBudget();
  }, []);

  async function fetchExpenses() {
    const res = await fetch(`${API_URL}/api/expenses`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    const data = await res.json();

    if (Array.isArray(data)) {
      setExpenses(data);
    } else {
      console.log("Error fetching expenses:", data);
      setExpenses([]);
    }
  }

  async function fetchBudget() {
    const now = new Date();
    const res = await fetch(
      `${API_URL}/api/budget/${now.getMonth()}/${now.getFullYear()}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}`}
      },
    );
    const data = await res.json();
    setBudget(data.amount);
  }

  async function handleSetBudget(e) {
    e.preventDefault();
    const now = new Date();
    await fetch(`${API_URL}/api/budget`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        month: now.getMonth(),
        year: now.getFullYear(),
        amount: budgetInput,
      }),
    });
    setBudget(Number(budgetInput));
    setBudgetInput("");
    setShowBudgetForm(false);
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  }

  function handleLoginSuccess() {
    setIsLoggedIn(true)
    fetchExpenses()
    fetchBudget()
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!amount || !category) {
      setError("Please fill both fields");
      return;
    }
    if (Number(amount) <= 0) {
      setError("Amount must be greater than 0");
      return;
    }

    const url = editingId
      ? `${API_URL}/api/expenses/${editingId}`
      : `${API_URL}/api/expenses`;
    const method = editingId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ amount, category }),
    });
    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong");
      return;
    }

    setEditingId(null);
    setAmount("");
    setCategory("");
    fetchExpenses();
  }

  function handleEditClick(exp) {
    setAmount(exp.amount);
    setCategory(exp.category);
    setEditingId(exp._id);
    setError("");
  }

  function cancelEdit() {
    setEditingId(null);
    setAmount("");
    setCategory("");
    setError("");
  }

  async function confirmDelete(id) {
    await fetch(`${API_URL}/api/expenses/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    setDeleteConfirmId(null);
    fetchExpenses();
  }

  const now = new Date();
  const thisMonthExpenses = expenses.filter((exp) => {
    const d = new Date(exp.createdAt);
    return (
      d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    );
  });

  const total = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
  const monthTotal = thisMonthExpenses.reduce(
    (sum, exp) => sum + Number(exp.amount),
    0,
  );
  const remaining = budget - monthTotal;
  const isLowBudget = budget > 0 && remaining <= 100 && remaining >= 0;
  const isOverBudget = budget > 0 && remaining < 0;
  const budgetPercent =
    budget > 0 ? Math.min((monthTotal / budget) * 100, 100) : 0;

  const filteredExpenses =
    filter === "all"
      ? expenses
      : expenses.filter((exp) => exp.category === filter);
  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + Number(exp.amount);
    return acc;
  }, {});

  if (!isLoggedIn) {
    return <Login onLogin={handleLoginSuccess} />
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 transition-colors">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-xl">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                Expense Tracker
              </h1>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-300"
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
            <button
              onClick={handleLogout}
              className="p-2 rounded-full bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-300 text-sm px-3"
            >
              Logout
            </button>
          </div>
          <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm">
            Track your daily spending
          </p>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-indigo-600 text-white rounded-2xl p-5 shadow-lg shadow-indigo-600/20">
              <p className="text-indigo-100 text-xs font-medium">Total Spent</p>
              <p className="text-2xl font-bold mt-1">₹{total}</p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800">
              <p className="text-slate-400 dark:text-slate-500 text-xs font-medium">
                This Month
              </p>
              <p className="text-2xl font-bold mt-1 text-slate-800 dark:text-slate-100">
                ₹{monthTotal}
              </p>
            </div>
          </div>

          {total > 0 && (
            <div className="mb-6">
              <div className="flex rounded-full overflow-hidden h-2 mb-2 bg-slate-100 dark:bg-slate-800">
                {Object.entries(categoryTotals).map(([cat, amt]) => (
                  <div
                    key={cat}
                    style={{ width: `${(amt / total) * 100}%` }}
                    className={
                      cat === "food"
                        ? "bg-orange-400"
                        : cat === "travel"
                          ? "bg-sky-400"
                          : "bg-violet-400"
                    }
                  />
                ))}
              </div>
              <div className="flex gap-4 text-xs text-slate-500 dark:text-slate-400">
                {Object.entries(categoryTotals).map(([cat, amt]) => (
                  <span key={cat} className="capitalize">
                    {cat}: ₹{amt}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm mb-6 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Monthly Budget
              </p>
              <button
                onClick={() => setShowBudgetForm(!showBudgetForm)}
                className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>

            {showBudgetForm ? (
              <form onSubmit={handleSetBudget} className="flex gap-2 mt-2">
                <input
                  type="number"
                  placeholder="Set budget amount"
                  value={budgetInput}
                  onChange={(e) => setBudgetInput(e.target.value)}
                  className="flex-1 border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 text-sm font-medium transition"
                >
                  Save
                </button>
              </form>
            ) : budget > 0 ? (
              <>
                <div className="flex justify-between items-baseline mb-2">
                  <span
                    className={`text-xl font-bold ${isOverBudget ? "text-rose-500" : "text-slate-800 dark:text-slate-100"}`}
                  >
                    ₹{remaining < 0 ? 0 : remaining}
                  </span>
                  <span className="text-xs text-slate-400">
                    left of ₹{budget}
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full transition-all ${isOverBudget ? "bg-rose-500" : isLowBudget ? "bg-amber-400" : "bg-emerald-400"}`}
                    style={{ width: `${budgetPercent}%` }}
                  />
                </div>
                {isOverBudget && (
                  <div className="flex items-center gap-2 mt-3 text-sm text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 px-3 py-2 rounded-lg">
                    <AlertTriangle className="w-4 h-4" /> You've exceeded your
                    budget by ₹{Math.abs(remaining)}!
                  </div>
                )}
                {isLowBudget && (
                  <div className="flex items-center gap-2 mt-3 text-sm text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-3 py-2 rounded-lg">
                    <AlertTriangle className="w-4 h-4" /> Only ₹{remaining} left
                    this month!
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-slate-400">
                No budget set. Click the gear icon to set one.
              </p>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm mb-6 border border-slate-100 dark:border-slate-800">
            {editingId && (
              <div className="flex items-center justify-between mb-3 text-sm text-amber-700 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-400 px-3 py-2 rounded-lg">
                <span>Editing expense</span>
                <button onClick={cancelEdit}>
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            {error && (
              <div className="mb-3 text-sm text-rose-600 bg-rose-50 dark:bg-rose-500/10 dark:text-rose-400 px-3 py-2 rounded-lg">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Select Category</option>
                <option value="food">Food</option>
                <option value="travel">Travel</option>
                <option value="shopping">Shopping</option>
              </select>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-3 font-medium transition"
              >
                {editingId ? "Update Expense" : "Add Expense"}
              </button>
            </form>
          </div>

          <div className="flex gap-2 mb-4">
            {["all", "food", "travel", "shopping"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-sm px-3 py-1.5 rounded-full capitalize transition ${
                  filter === f
                    ? "bg-indigo-600 text-white"
                    : "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {filteredExpenses.length === 0 && (
              <p className="text-center text-slate-400 dark:text-slate-500 py-6">
                No expenses found.
              </p>
            )}
            {filteredExpenses.map((exp) => {
              const config = categoryConfig[exp.category] || {};
              const Icon = config.icon || Wallet;
              return (
                <div
                  key={exp._id}
                  className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-between transition hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`p-2 rounded-full ${config.color || "bg-slate-100 text-slate-700"}`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-100">
                        ₹{exp.amount}
                      </p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />{" "}
                        {formatDate(exp.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1 items-center">
                    {deleteConfirmId === exp._id ? (
                      <>
                        <span className="text-xs text-slate-400 mr-1">
                          Sure?
                        </span>
                        <button
                          onClick={() => confirmDelete(exp._id)}
                          className="text-xs bg-rose-500 text-white px-2 py-1 rounded"
                        >
                          Yes
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(null)}
                          className="text-xs bg-slate-100 dark:bg-slate-700 dark:text-slate-200 px-2 py-1 rounded"
                        >
                          No
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEditClick(exp)}
                          className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 p-1.5"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(exp._id)}
                          className="text-slate-400 hover:text-rose-500 p-1.5"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
