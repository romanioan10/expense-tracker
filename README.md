# Expense Tracker

## Project Overview

Expense Tracker is a simple React application built as a Proof of Concept for using the React framework and React Hooks.

The application allows the user to add personal expenses, display them in a list, store them in the browser using `localStorage`, and reset the saved data.

The main goal of this project is to demonstrate the use of React components, props, state management, event handling, controlled forms, list rendering, and side effects.

## Technologies Used

- React
- TypeScript
- Vite
- CSS
- Browser Local Storage

## Main Features

- Add a new expense with a title and an amount
- Display all added expenses
- Automatically save expenses in `localStorage`
- Load saved expenses after page refresh
- Reset all saved expenses
- Simple and clean user interface

## React Concepts Demonstrated

### Components

The application is split into multiple reusable components:

- `App` - main component that stores the application state
- `ExpenseForm` - form component used to add a new expense
- `ExpenseList` - component used to render the list of expenses
- `ExpenseItem` - component used to display a single expense

### useState

The `useState` hook is used to manage data that changes during the application lifecycle.

In this project, it is used for:

- storing the list of expenses
- storing the form input values

### useEffect

The `useEffect` hook is used to perform side effects.

In this project, it is used to save the expenses list into `localStorage` every time the list changes.

### Props

Props are used to send data and functions between components.

Examples:

- `ExpenseForm` receives the `onAddExpense` function from `App`
- `ExpenseList` receives the `expenses` array from `App`
- `ExpenseItem` receives a single `expense` object from `ExpenseList`

### Controlled Inputs

The form inputs are controlled using React state.

This means that the value of each input is stored in state and updated with `onChange`.

### List Rendering

The application uses the `map()` method to render all expenses dynamically.

Each expense is displayed using the `ExpenseItem` component.

### Local Storage

The browser `localStorage` is used to persist expenses.

When the page is refreshed, the saved expenses are loaded from `localStorage`.

## Project Structure

```txt
src
 ├── components
 │    ├── ExpenseForm.tsx
 │    ├── ExpenseList.tsx
 │    ├── ExpenseItem.tsx
 │    └── Summary.tsx
 │
 ├── App.tsx
 ├── App.css
 ├── index.css
 └── main.tsx

 ## Application Flow

 User enters expense data
        ↓
ExpenseForm stores input values using useState
        ↓
User submits the form
        ↓
ExpenseForm calls the onAddExpense function
        ↓
App creates a new expense object
        ↓
App updates the expenses state
        ↓
ExpenseList receives the updated list
        ↓
ExpenseItem displays each expense
        ↓
useEffect saves the updated list in localStorage

How to Run the Project

Install dependencies:

pnpm install

Start the development server:

pnpm dev

Then open the local URL displayed in the terminal.

Conclusion

This project demonstrates the basic but important concepts of React development.

It shows how React can be used to build an interactive application with reusable components, state management, controlled forms, props, side effects, and browser persistence using localStorage.
