import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";

function SendMoney() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [receiverPhone, setReceiverPhone] = useState("");
  const [pin, setPin] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendMoney = async (e) => {
    e.preventDefault();

    if (!receiverPhone || !amount || !pin) {
      toast.error("Enter all fields");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        "https://dialpay-backend.onrender.com/api/transactions/send",
        { receiverPhone, pin, amount },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Money Sent Successfully 💸");
      navigate("/dashboard");

    } catch (error) {
      toast.error(error.response?.data?.message || "Transaction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
      <PageWrapper>

    <div className="min-h-screen bg-gradient-to-br from-purple-700 to-indigo-700 flex items-center justify-center">

      <div className="bg-white w-[400px] rounded-3xl shadow-2xl p-8">

        <h2 className="text-2xl font-bold text-center text-purple-700 mb-6">
          Send Money 💸
        </h2>

        <form onSubmit={handleSendMoney} className="space-y-4">

          <div>
            <label className="text-sm text-gray-500">Receiver Phone</label>
            <input
              type="text"
              placeholder="Enter phone number"
              value={receiverPhone}
              onChange={(e) => setReceiverPhone(e.target.value)}
              className="w-full mt-1 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500">Amount</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full mt-1 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500">Enter PIN</label>
            <input
              type="password"
              placeholder="••••"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full mt-1 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            disabled={loading}
            className="w-full bg-purple-700 hover:bg-purple-800 text-white py-3 rounded-xl font-semibold transition"
          >
            {loading ? "Processing..." : "Send Money"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="w-full text-gray-500 mt-2"
          >
            Cancel
          </button>

        </form>
      </div>
    </div>
      </PageWrapper>

  );
}

export default SendMoney;
