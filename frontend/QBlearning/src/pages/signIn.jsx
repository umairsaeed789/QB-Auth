import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { invokeApi } from "../api/apiInvoke";

function SignIn({ onLogin }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await invokeApi("/api/signIn", "POST", form);

      if (
        res?.success === true ||
        res?.success === 200 ||
        res?.status === 200
      ) {
        swal("Success", res?.message || "Login successful.", "success");

        const token = res.accessToken || res.token;
        if (token) {
          if (form.rememberMe) {
            localStorage.setItem("token", token);
          } else {
            sessionStorage.setItem("token", token);
          }
        }

        if (onLogin) onLogin(token);
        navigate("/");
      } else {
        swal("Error", res?.message || "Invalid email or password.", "error");
      }
    } catch (err) {
      console.error("Error:", err);
      swal("Error", err.response?.data?.message || "Invalid email or password.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-600">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-4 text-gray-800">
          Welcome Back
        </h2>
        <p className="text-gray-500 text-center mb-6">
          Please sign in to your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="rememberMe"
              checked={form.rememberMe}
              onChange={handleChange}
            />
            <span>Remember Me</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition ${
              loading && "opacity-60 cursor-not-allowed"
            }`}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

          <p className="text-center text-sm mt-3">
            Forget your password?{" "}
            <span
              onClick={() => navigate("/resetPass")}
              className="text-blue-500 hover:underline cursor-pointer"
            >
              Forget Password
            </span>
          </p>

          <p className="text-center text-sm mt-3">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-blue-500 hover:underline cursor-pointer"
            >
              Sign Up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignIn;
