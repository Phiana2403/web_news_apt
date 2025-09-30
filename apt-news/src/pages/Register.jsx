import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    // nanti request ke backend
    if (username && email && password) {
      localStorage.setItem("reporter", JSON.stringify({ username, email }));
      navigate("/reporter/dashboard");
    } else {
      alert("Semua field wajib diisi!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-gray-200 p-8 rounded-xl shadow-md w-96 text-center">
        <h2 className="text-xl font-bold mb-4">Register Reporter</h2>
        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full mb-4 px-4 py-2 rounded-full border border-gray-300 focus:outline-none"
          />
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-4 px-4 py-2 rounded-full border border-gray-300 focus:outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-4 px-4 py-2 rounded-full border border-gray-300 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition"
          >
            REGISTER
          </button>
          <p className="mt-4 text-sm">
          Sudah punya akun?{" "}
          <Link to="/reporter" className="text-blue-600 hover:underline">
            Login disini
          </Link>
        </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
