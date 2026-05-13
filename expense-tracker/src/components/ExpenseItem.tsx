type Expense = {

    title: string;
    amount: number;
}

type ExpenseItemProps = {
    expense: Expense;
}

export function ExpenseItem({expense}: ExpenseItemProps){

    return(

        <>
        <div className="expense-item">
        <h3>{expense.title}</h3>
        <p>{expense.amount} RON</p>
        </div>
        </>
    )
}