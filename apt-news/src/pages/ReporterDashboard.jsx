import { useState } from "react";
import SidebarLayout from "../layouts/SidebarLayout";
import data from "../data/data";
import { Link } from "react-router-dom";

const ReporterDashboard = () => {
  // nanti ambil dari backend
  const [berita, setBerita] = useState(data);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // helper untuk warna kategori
  const getCategoryStyle = (cat) => {
    switch (cat) {
      case "Achievement":
        return "bg-green-100 text-green-700";
      case "Business":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // filter berita
  const filteredBerita = berita.filter((item) => {
    return (
      (search === "" || item.title.toLowerCase().includes(search.toLowerCase())) &&
      (category === "" || item.category === category)
    );
  });

  return (
    <SidebarLayout>
      <div className="flex">
        {/* Main Content */}
        <main className="flex-1 p-8">
          <h1 className="text-2xl font-bold mb-6">Ayo menulis berita !</h1>

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Cari berita..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Semua Kategori</option>
              <option value="Achievement">Achievement</option>
              <option value="Event">Event</option>
              <option value="Business">Business</option>
            </select>
          </div>

          {filteredBerita.length === 0 ? (
            <p className="text-center text-gray-600">
              Kamu belum pernah menulis berita. Yuk buat berita pertamamu!
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {filteredBerita.map((item) => (
                <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-40 w-full object-cover"
                  />
                  <div className="p-4">
                    <h2 className="font-semibold text-lg mb-1">{item.title}</h2>

                    {/* kategori + author */}
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${getCategoryStyle(
                          item.category
                        )}`}
                      >
                        {item.category}
                      </span>
                      <span className="text-gray-500">{item.author}</span>
                    </div>

                    {/* tanggal */}
                    <p className="text-sm text-gray-400">{item.date}</p>

                    {/* status */}
                    <span
                      className={`mt-2 inline-block text-sm font-medium ${
                        item.status === "Published"
                          ? "text-green-600"
                          : "text-gray-500"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </SidebarLayout>
  );
};

export default ReporterDashboard;
