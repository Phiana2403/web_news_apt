import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Apakah kamu yakin ingin logout? 🚪")) {
      alert("Logout berhasil 🚪");
      navigate("/reporter");
    }
  };

  return (
    <div className="fixed top-0 left-0 h-screen w-64 bg-gray-800 text-white flex flex-col">
      {/* Profil Reporter */}
      <div
        className="p-4 cursor-pointer hover:bg-gray-700"
        onClick={() => setShowProfile(!showProfile)}
      >
        <h2 className="font-bold">👤 Reporter</h2>
        {showProfile && (
          <div className="mt-2 bg-gray-700 p-2 rounded text-sm">
            <p>Username: Reporter 1</p>
            <p>Email: Reporter@example.com</p>
            <p>Password: ************</p>
          </div>
        )}
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto">
        <ul>
          <li>
            <NavLink
              to="/reporter/dashboard"
              className={({ isActive }) =>
                `block p-4 cursor-pointer ${
                  isActive ? "bg-gray-700 font-bold" : "hover:bg-gray-700"
                }`
              }
            >
              🏠 Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/reporter/create"
              className={({ isActive }) =>
                `block p-4 cursor-pointer ${
                  isActive ? "bg-gray-700 font-bold" : "hover:bg-gray-700"
                }`
              }
            >
              ➕ Create
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/reporter/draft"
              className={({ isActive }) =>
                `block p-4 cursor-pointer ${
                  isActive ? "bg-gray-700 font-bold" : "hover:bg-gray-700"
                }`
              }
            >
              📂 Draft
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* Logout */}
      <button
        className="p-4 bg-red-600 hover:bg-red-700 text-center"
        onClick={handleLogout}
      >
        🚪 Logout
      </button>
    </div>
  );
};

export default Sidebar;
