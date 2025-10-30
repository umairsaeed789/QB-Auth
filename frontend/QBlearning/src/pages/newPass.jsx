import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import swal from "sweetalert";
import { invokeApi } from "../api/apiInvoke";

function NewPass() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || !confirm)
      return swal("Required", "Please fill all fields.", "warning");

    if (password !== confirm)
      return swal("Mismatch", "Passwords do not match.", "error");

    setLoading(true);
    try {
      const res = await invokeApi("/api/resetPass", "POST", {
        email,
        password,
        confirm,
      });

      if (res?.success || res?.status === 200) {
        swal("Success", res.message || "Password updated!", "success").then(() => {
          navigate("/signIn");
        });
      } else {
        swal("Failed", res.message || "Failed to update password.", "error");
      }
    } catch (err) {
      swal("Error", "Something went wrong. Try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-600 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm text-center">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Set New Password</h2>
        <p className="text-gray-500 mb-6">
          Enter your new password for <br />
          <span className="font-medium text-gray-800">{email}</span>
        </p>

        <form onSubmit={handleSubmit}>
          <div className="text-left pl-3">Password</div>
          <input
            type="password"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-600 rounded-lg mb-3"
          />
          <div className="text-left pl-3">Confirm Password</div>
          <input
            type="password"
            placeholder="Confirm password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="w-full p-3 border border-gray-600 rounded-lg mb-4"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition ${
              loading && "opacity-60 cursor-not-allowed"
            }`}
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default NewPass;
