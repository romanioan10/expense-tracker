import type { Expense } from "../App";
import { ExpenseItem } from "./ExpenseItem";

type ExpenseListProps =
{
    expenses: Expense[];
};

export function ExpenseList({expenses}: ExpenseListProps){
    
    return(
    <>
        <h2>Expenses</h2>
        {
            expenses.map((expense) => <ExpenseItem key={expense.id} expense={expense} />)
        }
    </>
    );
}