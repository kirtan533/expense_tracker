import "./App.css";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [data, setData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("expenses")) || [];
    } catch {
      return [];
    }
  });
  const [title, setTitle] = useState("");
  const [expense, setExpense] = useState("");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(data));
  }, [data]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!title.trim() || !expense.trim()) return;
    if (Number(expense) <= 0) return;
    setData([...data, { id: uuidv4(), title, price: expense }]);
    setTitle("");
    setExpense("");
  };

  const handleDelete = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  const total = data.reduce((acc, obj) => {
    acc = acc + Number(obj.price);
    return acc;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-200 flex justify-center items-start px-4 py-8">
      <div className="bg-gray-100 w-full max-w-lg shadow-xl rounded-xl p-5">
        <h1 className="text-2xl sm:text-3xl text-center font-bold mb-5">
          💸 Expense Tracker
        </h1>
        <form
          onSubmit={submitHandler}
          className="flex flex-col sm:flex-row gap-3 mb-5"
        >
          <input
            type="text"
            placeholder="Expense Title..."
            className="border rounded p-2 pl-3 w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount ₹"
            value={expense}
            onChange={(e) => setExpense(e.target.value)}
            onWheel={(e) => e.target.blur()}
            className="border rounded p-2 pl-3 w-full"
          />
          <button
            className="bg-black text-white rounded p-2 px-4 cursor-pointer w-full sm:w-auto whitespace-nowrap"
            type="submit"
          >
            Add +
          </button>
        </form>
        <div className="bg-white rounded-lg p-3 mb-4 flex justify-start items-center shadow-sm">
          <span className="font-semibold text-gray-600">Total :&nbsp;</span>
          <span className="font-semibold text-lg text-black">₹{total}</span>
        </div>
        {data.length === 0 && (
          <p className="text-center text-gray-400 mt-6 text-sm">
            No expenses yet! 🎉
          </p>
        )}
        <div className="space-y-2">
          {data.map((obj) => (
            <div
              key={obj.id}
              className="w-full bg-white rounded-lg flex justify-between items-center p-3 shadow-sm"
            >
              <p className="text-sm sm:text-base font-medium text-gray-700 truncate w-1/2">
                {obj.title}
              </p>
              <span className="text-sm sm:text-base font-semibold text-gray-800">
                ₹{Number(obj.price)}
              </span>
              <button
                onClick={() => handleDelete(obj.id)}
                className="text-lg cursor-pointer hover:scale-110 transition-transform"
              >
                ❌
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
