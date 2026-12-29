function TransactionList(props) {
    return (
        <div>
            <h2>Transactions</h2>

            {props.transactions.length === 0 && (
                <p>No transactions found for this category.</p>
            )}

            {props.transactions.map(transaction => (
                <div key={transaction.id}>
                    <p>{transaction.merchant}</p>
                    <p>${transaction.amount.toFixed(2)}</p>
                    <p>{transaction.category}</p>
                    <p>{transaction.date}</p>

                    <button onClick={() => props.onDelete(transaction.id)}>
                        Delete
                    </button>

                    <button onClick={() => props.onEdit(transaction)}>
                        Edit
                    </button>
                </div>
            ))}
        </div>
    );
}

export default TransactionList;