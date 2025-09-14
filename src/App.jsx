import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import Header from "./components/Header";
import Balance from "./components/Balance";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  //  Check if user already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  //  Fetch transactions only when authenticated
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          const res = await axios.get("http://localhost:5000/api/expenses", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          setTransactions(res.data);
        }
      } catch (error) {
        console.error("Error fetching transactions:", error);
      }
    };
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  //  Add transaction
  const addTransaction = async (transaction) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/expenses",
        {
          text: transaction.desc,
          amount: transaction.amount,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setTransactions([res.data, ...transactions]);
    } catch (error) {
      console.error("Error adding transaction:", error);
    }
  };

  //  Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setTransactions([]);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  //  Expense Dashboard (protected)
  const ExpenseDashboard = () => (
    <div style={{ padding: "20px" }}>
      <Header />
      <button
        onClick={handleLogout}
        style={{ position: "absolute", top: "20px", right: "20px" }}
      >
        Logout
      </button>
      <Balance transactions={transactions} />
      <AddTransaction addTransaction={addTransaction} />
      <TransactionList transactions={transactions} />
    </div>
  );

  return (
    <Router>
      <Routes>
        {/* Register Page */}
        <Route
          path="/register"
          element={
            isAuthenticated ? (
              <Navigate to="/" />
            ) : (
              <Register setIsAuthenticated={setIsAuthenticated} />
            )
          }
        />

        {/* Login Page */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/" />
            ) : (
              <Login 
              setIsAuthenticated={setIsAuthenticated} 
              setTransactions={setTransactions}
              />
            )
          }
        />

        {/* Expense Dashboard */}
        <Route
          path="/"
          element={
            isAuthenticated ? <ExpenseDashboard /> : <Navigate to="/login" />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
