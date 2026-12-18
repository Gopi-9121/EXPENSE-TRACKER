import { useState } from "react";
import { createExpense } from "./Services";
import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();
  const [expense, setExpense] = useState({
    amount: "",
    description: "",
    title: "",
    category: "",
    paymentMode: "",
    expenseDate: "",
    merchantName: "",
    location: "",
  });

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  const save = async (e) => {
    e.preventDefault();
    navigate("/get");

    try {
      const res = await createExpense(expense);
      console.log(res);
    } catch (error) {
      console.error("Failed to save expense:", error);
    }
  };

  return (
    <div className="container py-4">
      <h2>Expense Tracker - Insert</h2>

      <form onSubmit={save}>
        <div className="mb-3">
          <label htmlFor="amount" className="form-label">Amount</label>
          <input id="amount" name="amount" type="number" className="form-control"
            value={expense.amount} onChange={handleChange} placeholder="Enter amount" />
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description</label>
          <input id="description" name="description" type="text" className="form-control"
            value={expense.description} onChange={handleChange} placeholder="Enter description" />
        </div>

        <div className="mb-3">
          <label htmlFor="title" className="form-label">Title</label>
          <input id="title" name="title" type="text" className="form-control"
            value={expense.title} onChange={handleChange} placeholder="Enter title" />
        </div>

        <div className="mb-3">
          <label htmlFor="category" className="form-label">Category</label>
          <input id="category" name="category" type="text" className="form-control"
            value={expense.category} onChange={handleChange} placeholder="Enter category" />
        </div>

        <div className="mb-3">
          <label htmlFor="paymentMode" className="form-label">Payment Mode</label>
          <input id="paymentMode" name="paymentMode" type="text" className="form-control"
            value={expense.paymentMode} onChange={handleChange} placeholder="Enter payment mode" />
        </div>

        <div className="mb-3">
          <label htmlFor="expenseDate" className="form-label">Expense Date</label>
          <input id="expenseDate" name="expenseDate" type="date" className="form-control"
            value={expense.expenseDate} onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label htmlFor="merchantName" className="form-label">Merchant</label>
          <input id="merchantName" name="merchantName" type="text" className="form-control"
            value={expense.merchantName} onChange={handleChange} placeholder="Enter merchant" />
        </div>

        <div className="mb-4">
          <label htmlFor="location" className="form-label">Location</label>
          <input id="location" name="location" type="text" className="form-control"
            value={expense.location} onChange={handleChange} placeholder="Enter location" />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit Expense
        </button>
      </form>
    </div>
  );
}

export default Home;