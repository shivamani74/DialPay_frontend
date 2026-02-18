import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import PageWrapper from "../components/PageWrapper";

function Login() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
  e.preventDefault();

  if (phone.trim() === "" || password.trim() === "") {
    toast.error("Please fill in all fields!");
    return; 
  }

  setLoading(true);

  try {
    const res = await axios.post(
      "https://dialpay-backend.onrender.com/api/auth/login",
      { phone, password }
    );

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    toast.success("Login Successful 🎉");

    // Delay navigation slightly so toast shows
    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);

  } catch (err) {
    toast.error(err.response?.data?.message || "Login failed");
  } finally {
    setLoading(false);
  }
};


  return (
      <PageWrapper>

    <div className="min-h-screen bg-gradient-to-br from-purple-700 to-indigo-700 flex items-center justify-center">
 <div className="bg-white w-[380px] rounded-3xl shadow-2xl p-8">

        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-purple-700">DialPay</h1>
          <p className="text-gray-500 text-sm">Secure Payments Simplified</p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">

          <div>
            <label className="text-sm text-gray-500">Phone Number</label>
            <input
              type="text"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mt-1 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-500">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          <button
            className="w-full bg-purple-700 hover:bg-purple-800 text-white py-3 rounded-xl font-semibold transition"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-sm mt-6">
          New to DialPay?{" "}
          <Link to="/register" className="text-purple-700 font-semibold">
            Create account
          </Link>
        </p>

      </div>
    </div>
      </PageWrapper>

  );
}

export default Login;
