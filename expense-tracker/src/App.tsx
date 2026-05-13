import { useEffect, useState } from "react";
import { ExpenseList } from './components/ExpenseList';
import { ExpenseForm } from './components/ExpenseForm';
import "./App.css";

export type Expense = {
  id: number;
  title: string;
  amount: number;
}

export function App() {

  const [expenses, setExpenses] = useState< Expense[]>(() =>
  {
    const savedExpenses = localStorage.getItem("expenses");

    if(savedExpenses)
    {
      return JSON.parse(savedExpenses);
    }

    return [];
  });
  
  function addExpense(title: string, amount: number) {
  const newExpense: Expense = {
    id: Date.now(),
    title: title,
    amount: amount,
  };


  setExpenses([...expenses, newExpense]);
}

function resetLocalStorage(){
  localStorage.removeItem("expenses");
  setExpenses([]);
}

useEffect(() => {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}, [expenses]);

  
  return (
    <>
    <div>
      <ExpenseForm onAddExpense={addExpense} />
      <ExpenseList expenses={expenses} />
      </div>

      <div><button onClick={resetLocalStorage}>Reset</button></div>
    </>
  )
}


