// import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Home, User, Settings, LogOut } from "lucide-react";
import Pagination from "./pagination.jsx";

function Dashboard() {
  // const navigate = useNavigate();
  const [active, setActive] = useState("pagination");

  const menuItems = [
    { name: "Pagination", icon: Home, key: "pagination" },
    { name: "Profile", icon: User, key: "profile" },
    { name: "Settings", icon: Settings, key: "settings" },
  ];


  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-indigo-900 to-purple-800 text-white flex flex-col p-4">
        {/* <h2 className="text-2xl font-bold mb-6 text-center">QB Dashboard</h2> */}
        <nav className="space-y-2">
          {menuItems.map(({ name, icon: Icon, key }) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`flex items-center w-full px-4 py-2 rounded-lg text-left transition-all duration-300 ${
                active === key
                  ? "bg-indigo-700 text-white"
                  : "hover:bg-indigo-800 text-gray-300"
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              {name}
            </button>
          ))}
        </nav>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {active === "pagination" && (
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Welcome to Your Dashboard 🎉
            </h1>
            <Pagination />
          </div>
        )}

        {active === "profile" && (
          <div>
            <h1 className="text-2xl font-semibold text-gray-800 mb-4">
              Your Profile
            </h1>
            <p className="text-gray-600">Profile details will appear here.</p>
          </div>
        )}

        {active === "settings" && (
          <div>
            <h1 className="text-2xl font-semibold text-gray-800 mb-4">
              Settings
            </h1>
            <p className="text-gray-600">
              Update your preferences and account settings here.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
