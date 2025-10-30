import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { invokeApi } from "../api/apiInvoke";
import swal from "sweetalert";

function ResetPass() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await invokeApi("/api/forgetPass", "POST", { email });

      if (res?.success || res?.status === 200) {
        swal("Success", res.message || "OTP sent to your email!", "success").then(
          () => navigate("/otp", { state: { email } })
        );
      } else {
        swal("Failed", res.message || "Unable to send OTP. Try again.", "error");
      }
    } catch (err) {
      console.error("Forgot Password Error:", err);
      swal(
        "Error",
        err.response?.data?.message || "Something went wrong.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-600">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-4 text-gray-800">
          Forgot Password
        </h2>
        <p className="text-gray-500 text-center mb-6">
          Enter your registered email to receive an OTP for password reset.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-gray-400 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition ${
              loading && "opacity-60 cursor-not-allowed"
            }`}
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>

          <p className="text-center text-sm mt-3">
            Remembered your password?{" "}
            <span
              onClick={() => navigate("/signIn")}
              className="text-blue-500 hover:underline cursor-pointer"
            >
              Sign In
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default ResetPass;
