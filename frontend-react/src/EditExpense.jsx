import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getExpense, updateExpense } from "./Services";

function EditExpense() {
  const { expenseId } = useParams();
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

  const [error, setError] = useState("");

  useEffect(() => {
    const loadExpense = async () => {
      try {
        const response = await getExpense(expenseId);
        const data = response.data;

        setExpense({
          amount: data.amount ?? "",
          description: data.description ?? "",
          title: data.title ?? data.tital ?? "",
          category: data.category ?? "",
          paymentMode: data.paymentMode ?? "",
          expenseDate: data.expenseDate
            ? data.expenseDate.substring(0, 10)
            : "",
          merchantName: data.merchantName ?? "",
          location: data.location ?? "",
        });
      } catch (err) {
        console.error("Failed to load expense:", err);
        setError("Could not load this expense.");
      }
    };

    loadExpense();
  }, [expenseId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExpense((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await updateExpense(expenseId, {
        ...expense,
        amount: Number(expense.amount),
      });
      navigate("/get");
    } catch (err) {
      console.error("Failed to update expense:", err);
      setError("Could not update the expense.");
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Edit Expense</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="amount" className="form-label">Amount</label>
          <input id="amount" name="amount" type="number" className="form-control"
            value={expense.amount} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description</label>
          <input id="description" name="description" type="text" className="form-control"
            value={expense.description} onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label htmlFor="title" className="form-label">Title</label>
          <input id="title" name="title" type="text" className="form-control"
            value={expense.title} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label htmlFor="category" className="form-label">Category</label>
          <input id="category" name="category" type="text" className="form-control"
            value={expense.category} onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label htmlFor="paymentMode" className="form-label">Payment Mode</label>
          <input id="paymentMode" name="paymentMode" type="text" className="form-control"
            value={expense.paymentMode} onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label htmlFor="expenseDate" className="form-label">Expense Date</label>
          <input id="expenseDate" name="expenseDate" type="date" className="form-control"
            value={expense.expenseDate} onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label htmlFor="merchantName" className="form-label">Merchant</label>
          <input id="merchantName" name="merchantName" type="text" className="form-control"
            value={expense.merchantName} onChange={handleChange} />
        </div>

        <div className="mb-4">
          <label htmlFor="location" className="form-label">Location</label>
          <input id="location" name="location" type="text" className="form-control"
            value={expense.location} onChange={handleChange} />
        </div>

        <button type="submit" className="btn btn-primary">Update Expense</button>
        <button type="button" className="btn btn-secondary ms-2" onClick={() => navigate("/get")}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditExpense;