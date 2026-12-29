import { useState, useEffect, useMemo } from 'react';
import TransactionList from "./components/TransactionList";
import TransactionForm from "./components/TransactionForm";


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

            <TransactionForm
                onSubmit={handleSubmit}
                merchant={merchant}
                setMerchant={setMerchant}
                amount={amount}
                setAmount={setAmount}
                date={date}
                setDate={setDate}
                category={category}
                setCategory={setCategory}
                editingId={editingId}
                setSuccess={setSuccess}
                setError={setError}
            />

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
            <TransactionList
                transactions={filteredTransactions}
                onEdit={startEditing}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default App;