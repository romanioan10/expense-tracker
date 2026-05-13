import { useState } from "react";

type ExpenseFormProps = {
    onAddExpense: (title:string, amount: number) => void;
};

export function ExpenseForm({onAddExpense}: ExpenseFormProps){


    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");

    function handleSubmit(e: React.FormEvent)
    {
        e.preventDefault();
        onAddExpense(title, Number(amount));
        setTitle("");
        setAmount("");
    }

    return(
    <>
        <form onSubmit={handleSubmit}>
            <div>
            <label id="expense">title</label>
            <input 
            type="text"
            value={title} 
            onChange={(e) => setTitle(e.target.value)}/>
            <label id="amount">amount</label>
            <input
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)}/>
            <button type="submit">submit</button>
            </div>
        </form>
    </>
    );
}