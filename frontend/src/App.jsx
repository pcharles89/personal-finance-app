import { useState, useEffect, useMemo } from 'react';


function App() {
    const [transactions, setTransactions] = useState([]);
    const [merchant, setMerchant] = useState("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");
    const [category, setCategory] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState("All");

    async function loadTransactions() {
        const response = await fetch("http://localhost:8080/api/transactions");
        const data = await response.json();

        setTransactions(data);
    }

    async function handleDelete(id) {
        const response = await fetch(
            `http://localhost:8080/api/transactions/${id}`,
            {
                method: "DELETE"
            }
        );

        if (response.ok) {
            await loadTransactions();
        }
    }

    function startEditing(transaction) {
        setEditingId(transaction.id);
        setMerchant(transaction.merchant);
        setAmount(String(transaction.amount));
        setDate(transaction.date);
        setCategory(transaction.category);
    }
    
    async function handleSubmit(event) {
        event.preventDefault();

        const transaction = {
            merchant: merchant,
            amount: Number(amount),
            date: date,
            category: category
        };

        try {
            const method = editingId === null ? "POST" : "PUT";

            const url = editingId === null
                ? "http://localhost:8080/api/transactions"
                : `http://localhost:8080/api/transactions/${editingId}`;

            const response = await fetch(url, {
                method: method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(transaction)
            });

            if (response.ok) {
                await loadTransactions();

                setMerchant("");
                setAmount("");
                setDate("");
                setCategory("");
                setError("");
                setEditingId(null);

                setSuccess("Transaction saved successfully.");
            }
            else {
                setError("Failed to save transaction");
                setSuccess("");
            }

        }
        catch (error) {
            console.error(error);
            setError("Could not complete the request. Check the server connection.");
            setSuccess("");
        }
    }

    useEffect(() => {
        loadTransactions();
    }, []);

    const filteredTransactions = useMemo(() => {
        return transactions.filter((transaction) => {
            return selectedCategory === "All" ||
                transaction.category === selectedCategory;
        });
    }, [transactions, selectedCategory]);

    const total = filteredTransactions.reduce((sum, transaction) => {
            return sum + transaction.amount;
        }, 0);

    return (
        <div>
            <h1>Personal Finance App</h1>

            {error && <p>{error}</p>}
            {success && <p>{success}</p>}

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter merchant"
                    value={merchant}
                    onChange={(event) => {
                        setMerchant(event.target.value);
                        setSuccess("");
                        setError("");
                    }}
                    required
                />

                <input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(event) => {
                        setAmount(event.target.value);
                        setSuccess("");
                        setError("");
                    }}
                    required
                    min ="0.01"
                    step="0.01"
                />

                <input
                    type="date"
                    value={date}
                    onChange={(event) => {
                        setDate(event.target.value);
                        setSuccess("");
                        setError("");
                    }}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter category"
                    value={category}
                    onChange={(event) => {
                        setCategory(event.target.value);
                        setSuccess("");
                        setError("");
                    }}
                    required
                />

                <button type="submit">
                    {editingId === null ? "Save Transaction" : "Update Transaction"}
                </button>
            </form>

            <label htmlFor="categoryFilter">Filter by category: </label>

            <select
                id="categoryFilter"
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
            >
                <option value="All">All</option>
                <option value="Groceries">Groceries</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Transportation">Transportation</option>
            </select>

            <h2>Total Spending: ${total.toFixed(2)}</h2>
            <h2>Transactions</h2>

            {filteredTransactions.length === 0 && (
                <p>No transactions found for this category.</p>
            )}

            {filteredTransactions.map(transaction => (
                <div key={transaction.id}>
                    <p>{transaction.merchant}</p>
                    <p>${transaction.amount.toFixed(2)}</p>
                    <p>{transaction.category}</p>
                    <p>{transaction.date}</p>

                    <button onClick={() => startEditing(transaction)}>
                        Edit
                    </button>

                    <button onClick={() => handleDelete(transaction.id)}>
                        Delete
                    </button>
                </div>
            ))}

        </div>
    );
}

export default App;