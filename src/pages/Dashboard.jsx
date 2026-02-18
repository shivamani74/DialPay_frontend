import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import PageWrapper from "../components/PageWrapper";
import { motion } from "framer-motion";

function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }
    fetchBalance();
    fetchTransactions();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const fetchBalance = async () => {
    try {
      const res = await axios.get(
        "https://dialpay-backend.onrender.com/api/auth/balance",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBalance(res.data.balance);
    } catch {
      toast.error("Failed to fetch balance");
    }
  };

  const fetchTransactions = async () => {
    try {
      const res = await axios.get(
        "https://dialpay-backend.onrender.com/api/transactions/history",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTransactions(res.data.transactions || []);
    } catch {
      toast.error("Failed to fetch transactions");
      setTransactions([]);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <PageWrapper>
      <div className="min-h-screen bg-gray-100 p-6">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-purple-700">
            Welcome, {user?.name}
          </h1>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 rounded-2xl shadow-lg mb-6"
        >
          <h2 className="text-lg">Your Balance</h2>
          <p className="text-3xl font-bold mt-2">₹ {balance}</p>
        </motion.div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => navigate("/send")}
            className="bg-purple-700 hover:scale-105 active:scale-95 transition text-white px-6 py-3 rounded-xl"
          >
            Send Money
          </button>

          <button
            onClick={() => navigate("/ussd")}
            className="bg-indigo-600 hover:scale-105 active:scale-95 transition text-white px-6 py-3 rounded-xl"
          >
            USSD Simulator
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>

          {!transactions || transactions.length === 0 ? (
            <p className="text-gray-500">No transactions yet</p>
          ) : (
            transactions.map((tx) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="border-b py-4 flex justify-between"
              >
                <div>
                  <p className="font-semibold">
                    {tx.direction === "sent" ? "Sent to" : "Received from"} {tx.person}
                  </p>
                  <p className="text-xs text-gray-500">📱 {tx.phone}</p>
                  <p className="text-xs text-gray-400">🕒 {formatDate(tx.date)}</p>
                  <p className="text-xs text-gray-400">Txn ID: {tx.id?.slice(-6)}</p>
                </div>

                <p
                  className={`font-bold text-lg ${
                    tx.direction === "sent" ? "text-red-500" : "text-green-600"
                  }`}
                >
                  {tx.direction === "sent" ? "-" : "+"} ₹{tx.amount}
                </p>
              </motion.div>
            ))
          )}
        </div>

      </div>
    </PageWrapper>
  );
}

export default Dashboard;
