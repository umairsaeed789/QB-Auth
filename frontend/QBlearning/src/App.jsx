import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import SignUp from "./pages/signUp";
import SignIn from "./pages/signIn";
import Otp from "./pages/Otp";
import ResetPass from "./pages/resetPass";
import NewPass from "./pages/newPass";
import ProtectedRoute from "./pages/ProtectedRoute";
import { invokeApi } from "./api/apiInvoke";
import qblogo from "./image/QB.png";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);

    const handleStorageChange = () => {
      const updatedToken = localStorage.getItem("token");
      setIsLoggedIn(!!updatedToken);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogin = (token) => {
    localStorage.setItem("token", token);
    setIsLoggedIn(true);
    navigate("/");
  };

  const handleLogout = async () => {
    try {
      await invokeApi("/api/signOut", "POST");
      localStorage.removeItem("token");
      sessionStorage.removeItem("token");
      setIsLoggedIn(false);
      navigate("/signIn");
    } catch (error) {
      console.log("Logout error", error);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-gradient-to-r from-indigo-900 via-purple-800 to-indigo-900 text-white px-6 py-3 flex items-center justify-between shadow-lg relative">
        {/* Logo */}
        <div className="flex items-center h-12">
          <img
            src={qblogo}
            alt="QB Logo"
            className="h-20 w-auto object-contain"
          />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            to="/"
            className="hover:text-cyan-300 transition-all duration-300"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="hover:text-cyan-300 transition-all duration-300"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="hover:text-cyan-300 transition-all duration-300"
          >
            Contact
          </Link>

          {!isLoggedIn ? (
            <>
              <Link
                to="/signUp"
                className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-md font-medium hover:opacity-90 transition-all duration-300"
              >
                Signup
              </Link>
              <Link
                to="/signIn"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-2 rounded-md font-medium hover:opacity-90 transition-all duration-300"
              >
                Signin
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-red-500 to-pink-500 px-4 py-2 rounded-md font-medium hover:opacity-90 transition-all duration-300"
            >
              Signout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-16 left-0 w-full bg-indigo-950/95 flex flex-col items-center space-y-4 py-6 md:hidden border-t border-purple-500/20 shadow-lg z-50">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="hover:text-cyan-300"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
              className="hover:text-cyan-300"
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="hover:text-cyan-300"
            >
              Contact
            </Link>

            {!isLoggedIn ? (
              <>
                <Link
                  to="/signUp"
                  onClick={() => setMenuOpen(false)}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-md font-medium hover:opacity-90 transition-all duration-300"
                >
                  Signup
                </Link>
                <Link
                  to="/signIn"
                  onClick={() => setMenuOpen(false)}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-2 rounded-md font-medium hover:opacity-90 transition-all duration-300"
                >
                  Signin
                </Link>
              </>
            ) : (
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="bg-gradient-to-r from-red-500 to-pink-500 px-4 py-2 rounded-md font-medium hover:opacity-90 transition-all duration-300"
              >
                Signout
              </button>
            )}
          </div>
        )}
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/signIn" element={<SignIn onLogin={handleLogin} />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/resetPass" element={<ResetPass />} />
        <Route path="/newPass" element={<NewPass />} />
      </Routes>
    </>
  );
}

export default App;
