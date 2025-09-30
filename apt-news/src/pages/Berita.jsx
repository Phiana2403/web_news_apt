// src/pages/Berita.jsx
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import CardBerita from "../components/CardBerita"; // pakai komponen baru
import articles from "../data/articles";

const Berita = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");

  // kategori dinamis dari data + "Semua"
  const categories = ["Semua", ...new Set(articles.map((item) => item.category))];

  // helper warna label kategori
  const getCategoryStyle = (category) => {
    switch ((category || "").toLowerCase()) {
      case "achievement":
        return "bg-green-100 text-green-700";
      case "business":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // filter dengan useMemo biar efisien
  const filteredArticles = useMemo(() => {
    return articles.filter((item) => {
      const matchCategory =
        category === "Semua" ||
        (item.category ?? "").toLowerCase() === category.toLowerCase();

      const matchSearch =
        (item.title ?? "").toLowerCase().includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [search, category]);

  return (
    <MainLayout>
      <div className="px-4 md:px-10 py-6 mt-16">
        {/* Search + Filter */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center justify-between mb-6">
          {/* Search */}
          <div className="relative w-full md:w-1/2">
            <input
              type="text"
              placeholder="Cari Berita Disini"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          </div>

          {/* Dropdown Kategori */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full md:w-48 border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Grid Berita */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 mb-10">
          {filteredArticles.length === 0 ? (
            <p className="text-center text-gray-500 col-span-full">
              Tidak ada berita ditemukan.
            </p>
          ) : (
            filteredArticles.map((news, index) => (
              <CardBerita
                key={news.id}
                news={news}
                index={index}
                getCategoryStyle={getCategoryStyle}
              />
            ))
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default Berita;
