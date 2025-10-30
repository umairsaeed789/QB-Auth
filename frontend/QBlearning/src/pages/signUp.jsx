import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { invokeApi } from "../api/apiInvoke";

function SignUp() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await invokeApi("/api/signUp", "POST", form);

      if (res?.message === "Email already exist.") {
        swal("Warning", res.message, "warning").then(() => {
          navigate("/signIn");
        });
        return;
      }

      if (res?.success || res?.status === 200) {
        swal(
          "Success",
          res.message || "OTP sent to your email!",
          "success"
        ).then(() => {
          navigate("/otp", { state: { email: form.email } });
        });
      } else {
        swal(
          "Error",
          res?.message || "Sign up failed, please try again.",
          "error"
        );
      }
    } catch (error) {
      console.error("Sign up error:", error);
      swal("Error", "Something went wrong. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-600">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-4 text-gray-800">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="date"
            name="dateOfBirth"
            value={form.dateOfBirth}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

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

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition ${
              loading && "opacity-60 cursor-not-allowed"
            }`}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;

//backend api all user pagination
//redux for frontend, context API listing to show on dashboard with five users
