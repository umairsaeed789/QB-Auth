import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { invokeApi } from "../api/apiInvoke";
import swal from "sweetalert";

function Otp() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setIsResendDisabled(false);
    }
  }, [timer]);

  const handleChange = (value, index) => {
    if (/^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`).focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index] === "" && index > 0) {
        document.getElementById(`otp-${index - 1}`).focus();
      }
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);
    }
  };

  const handleVerify = async () => {
    const otpValue = otp.join("");
    if (otpValue.length < 6)
      return swal("Incomplete", "Please enter all 6 digits", "warning");

    setLoading(true);
    try {
      const res = await invokeApi("/api/verifyOTP", "POST", {
        email,
        otp: otpValue,
      });

      if (res?.success || res?.status === 200) {
        if (res.data.type === "reset") {
          navigate("/newPass", { state: { email } });
        } else if (res.data.type === "signUp") {
          swal("Success", "OTP verified successfully!", "success").then(() => {
            navigate("/signIn");
          });
        }
      }
    } catch (err) {
      console.error("Verify OTP Error:", err);
      swal("Error", "Failed to verify OTP. Try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setLoading(true);
    try {
      const res = await invokeApi("/resendOTP", "POST", { email });
      if (res?.success || res?.status === 200) {
        swal("Sent", res.message || "OTP sent again!", "success");
        setTimer(30);
        setIsResendDisabled(true);
      } else {
        swal("Failed", res?.message || "Failed to resend OTP.", "error");
      }
    } catch (err) {
      console.error("Resend OTP Error:", err);
      swal("Error", "Failed to resend OTP.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-600 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm text-center">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Verify OTP
        </h2>
        <p className="text-gray-500 mb-6">
          Enter the 6-digit code sent to <br />
          <span className="font-medium text-gray-800">{email}</span>
        </p>

        <div className="flex justify-between mb-6">
          {otp.map((digit, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className="w-12 h-12 text-center text-xl border border-gray-600 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
            />
          ))}
        </div>

        <button
          onClick={handleVerify}
          disabled={loading}
          className={`w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition ${
            loading && "opacity-60 cursor-not-allowed"
          }`}
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        <div className="mt-6 text-sm text-gray-600">
          {isResendDisabled ? (
            <p>
              Resend OTP in{" "}
              <span className="font-semibold text-blue-600">{timer}s</span>
            </p>
          ) : (
            <button
              onClick={handleResend}
              disabled={loading}
              className="text-blue-600 hover:underline font-semibold"
            >
              Resend OTP
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Otp;
