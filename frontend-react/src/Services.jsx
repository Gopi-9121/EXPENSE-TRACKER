import axios from "axios";

const BASE_URL = "http://localhost:9121"


export const createExpense = (expense) =>
  axios.post(`${BASE_URL}/expense/create`, expense);


export const getExpenses = () => 
  axios.get("http://localhost:9121/expense/getExpenses");

export const delExpense = (expenseId) => 
  axios.delete(`http://localhost:9121/expense/del/${expenseId}`);

export const getExpense = (expenseId) => 
  axios.get(`http://localhost:9121/expense/getExpense/${expenseId}`);



export const updateExpense = (expenseId, expense) =>
  axios.put(`${BASE_URL}/expense/update/${expenseId}`, expense);