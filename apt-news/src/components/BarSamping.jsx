import { User } from "lucide-react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const BarSamping = () => {
  const [showProfile, setShowProfile] = useState(false);
  const [messages] = useState([
    { id: 1, title: "Lomba Sains Tingkat Nasional", reporter: "Rina" },
    { id: 2, title: "Seminar Kewirausahaan 2025", reporter: "Budi" },
  ]);

  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Apakah kamu yakin ingin logout? 🚪")) {
      alert("Logout berhasil 🚪");
      navigate("/Admin");
    }
  };

  return (
    <div className="w-64 bg-gray-800 text-white flex flex-col min-h-screen">
      {/* Profil Admin */}
      <div
        className="p-4 cursor-pointer hover:bg-gray-700"
        onClick={() => setShowProfile(!showProfile)}
      >
        <h2 className="font-bold">👤 Admin</h2>
        {showProfile && (
          <div className="mt-2 bg-gray-700 p-2 rounded text-sm">
            <p>Username: {User.name || "Admin"} </p>
            <p>Password: {User.email || "admin@example.com"}</p>
          </div>
        )}
      </div>

      {/* Menu */}
      <nav className="flex-1">
        <ul>
          <li>
            <NavLink
              to="/admin/AdminHome"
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
              to="/admin/create"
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
              to="/admin/news"
              className={({ isActive }) =>
                `block p-4 cursor-pointer ${
                  isActive ? "bg-gray-700 font-bold" : "hover:bg-gray-700"
                }`
              }
            >
              📰 News
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin/ReporterPage"
              className={({ isActive }) =>
                `block p-4 cursor-pointer ${
                  isActive ? "bg-gray-700 font-bold" : "hover:bg-gray-700"
                }`
              }
            >
              👥 Reporter
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin/Messages"
              className={({ isActive }) =>
                `block p-4 cursor-pointer ${
                  isActive ? "bg-gray-700 font-bold" : "hover:bg-gray-700"
                }`
              }
            >
              📩 Messages{" "}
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

export default BarSamping;
