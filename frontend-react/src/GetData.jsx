import { useEffect, useState } from "react";
import { delExpense, getExpenses } from "./Services";
import { useNavigate } from "react-router-dom";

function GetData() {
  const navigate = useNavigate();
  const [expense, setExpense] = useState([]);

  const loadData = async () => {
    try {
      const result = await getExpenses();
      setExpense(result.data);
    } catch (error) {
      console.error("Failed to load expenses:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (expenseId) => {
    try {
      await delExpense(expenseId);
      await loadData();
    } catch (error) {
      console.error("Failed to delete expense:", error);
    }
  };

  return (
    <main className="container py-5">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h1 className="h3 fw-bold text-dark mb-1">Expenses</h1>
          <p className="text-secondary mb-0">View and manage your expenses</p>
        </div>

        <button
          type="button"
          className="btn btn-primary px-4"
          onClick={() => navigate("/")}
        >
          Add expense
        </button>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-bottom py-3">
          <h2 className="h5 mb-0 text-dark">Expense records</h2>
        </div>

        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="px-3 py-3">ID</th>
                  <th className="py-3">Title</th>
                  <th className="py-3">Description</th>
                  <th className="py-3">Category</th>
                  <th className="py-3 text-end">Amount</th>
                  <th className="py-3">Payment mode</th>
                  <th className="py-3">Date</th>
                  <th className="py-3">Merchant</th>
                  <th className="py-3">Location</th>
                  <th className="py-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {expense.length > 0 ? (
                  expense.map((e) => (
                    <tr key={e.expenseId}>
                      <td className="px-3 text-secondary">{e.expenseId}</td>
                      <td className="fw-semibold text-dark">{e.title ?? e.tital}</td>
                      <td className="text-secondary">{e.description}</td>
                      <td>
                        <span className="badge rounded-pill text-bg-light border">
                          {e.category}
                        </span>
                      </td>
                      <td className="text-end fw-semibold">
                        {e.amount}
                      </td>
                      <td>{e.paymentMode}</td>
                      <td>{e.expenseDate}</td>
                      <td>{e.merchantName}</td>
                      <td>{e.location}</td>
                      <td className="text-center text-nowrap">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => navigate(`/edit/${e.expenseId}`)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(e.expenseId)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" className="text-center text-secondary py-5">
                      No expenses found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}

export default GetData;