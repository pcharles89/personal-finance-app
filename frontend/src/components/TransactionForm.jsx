function TransactionForm(props) {
    return (
        <form onSubmit={props.onSubmit}>
            <h2>Transaction Form</h2>

            <input
                type="text"
                placeholder="Enter merchant"
                value={props.merchant}
                onChange={(event) => {
                    props.setMerchant(event.target.value);
                    props.setSuccess("");
                    props.setError("");
                }}
                required
            />

            <input
                type="number"
                placeholder="Enter amount"
                value={props.amount}
                onChange={(event) => {
                    props.setAmount(event.target.value);
                    props.setSuccess("");
                    props.setError("");
                }}
                required
                min ="0.01"
                step="0.01"
            />

            <input
                type="date"
                value={props.date}
                onChange={(event) => {
                    props.setDate(event.target.value);
                    props.setSuccess("");
                    props.setError("");
                }}
                required
            />

            <input
                type="text"
                placeholder="Enter category"
                value={props.category}
                onChange={(event) => {
                    props.setCategory(event.target.value);
                    props.setSuccess("");
                    props.setError("");
                }}
                required
            />

            <button type="submit">
                {props.editingId === null
                    ? "Save Transaction"
                    : "Update Transaction"}
            </button>


        </form>
    );
}

export default TransactionForm;