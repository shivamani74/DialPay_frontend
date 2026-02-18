import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";

function Register() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    pin: "",
  });

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.password || !form.pin) {
      toast.error("Fill all required fields");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "https://dialpay-backend.onrender.com/auth/register",
        form
      );

      toast.success("OTP Sent 📲");

      if (res.data.otp) {
        toast.info(`Dev OTP: ${res.data.otp}`);
      }

      setStep(2);

    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    if (!otp) {
      toast.error("Enter OTP");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "https://dialpay-backend.onrender.com/api/auth/verifyotp",
        {
          phone: form.phone,
          otp,
        }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success("Account Created Successfully 🎉");

      navigate("/dashboard");

    } catch (err) {
      toast.error(err.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <div className="min-h-screen bg-gradient-to-br from-purple-700 to-indigo-700 flex items-center justify-center">

        <div className="bg-white w-[400px] rounded-3xl shadow-2xl p-8">

          <h2 className="text-2xl font-bold text-center text-purple-700 mb-6">
            {step === 1 ? "Create Account" : "Verify OTP"}
          </h2>

          {step === 1 ? (
            <form onSubmit={handleRegister} className="space-y-4">

              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl"
              />

              <input
                name="email"
                placeholder="Email (optional)"
                value={form.email}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl"
              />

              <input
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl"
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl"
              />

              <input
                type="password"
                name="pin"
                placeholder="4-digit PIN"
                value={form.pin}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl"
              />

              <button
                disabled={loading}
                className="w-full bg-purple-700 text-white py-3 rounded-xl"
              >
                {loading ? "Sending OTP..." : "Register"}
              </button>

            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-4">

              <input
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full p-3 border rounded-xl text-center text-lg tracking-widest"
              />

              <button
                disabled={loading}
                className="w-full bg-purple-700 text-white py-3 rounded-xl"
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>

            </form>
          )}

        </div>
      </div>
    </PageWrapper>
  );
}

export default Register;
