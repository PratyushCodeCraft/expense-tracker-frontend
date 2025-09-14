import { useState } from "react";

const AddTransaction = ({ addTransaction }) => {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!desc || !amount) return;

    // ✅ App.jsx se aane wala addTransaction call hoga
    addTransaction({
      desc,
      amount: parseFloat(amount),
    });

    setDesc("");
    setAmount("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ marginBottom: "20px", textAlign: "center" }}
    >
      <input
        type="text"
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        style={{ padding: "10px", marginRight: "10px", width: "40%" }}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: "10px", marginRight: "10px", width: "20%" }}
      />
      <button type="submit" style={{ padding: "10px 20px" }}>
        Add
      </button>
    </form>
  );
};

export default AddTransaction;
