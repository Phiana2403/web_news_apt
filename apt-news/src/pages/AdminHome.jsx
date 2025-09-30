import BarSampingLayout from "../layouts/BarSampingLayout";
import { useState } from "react";
import { useNews } from "../hooks/useNews";
import { useAuth } from "../hooks/useAuth";

// data dummy
const dummyNews = [
  {
    id: 1,
    title: "Kerjasama Jurusan APT dengan Balai Penelitian Tanaman Pangan",
    category: "Achievement",
    date: "13 September 2025",
    author: "Penulis A",
    image: "/images/1.jpg",
    status: "Published",
  },
  {
    id: 2,
    title: "Kegiatan Seminar Nasional Agribisnis",
    category: "Event",
    date: "10 September 2025",
    author: "Penulis B",
    image: "/images/2.jpg",
    status: "Published",
  },
  {
    id: 3,
    title: "Mahasiswa APT Raih Prestasi Internasional",
    category: "Achievement",
    date: "8 September 2025",
    author: "Penulis C",
    image: "/images/3.jpg",
    status: "Published",
  },
  {
    id: 4,
    title: "APT Sukses Panen Raya Hasil Selada Hidroponik",
    img: "/images/4.jpg",
    category: "Business",
    date: "18 September 2025",
    author: "Penulis D",
    status: "Published",
  },
  {
    id: 5,
    title: "Siswa APT Berhasil Ekspor Produk Benih ke Pasar Asia Tenggara",
    img: "/images/5.jpg",
    category: "Business",
    date: "20 September 2025",
    author: "Penulis E",
    status: "Published",
  },
  {
    id: 6,
    title:
      "Kolaborasi APT dengan Perguruan Tinggi untuk Riset Pertanian Modern",
    status: "Published",
    date: "10 September 2025",
    author: "Reporter 1",
    image: "/images/6.jpg",
    category: "Bussiness",
  },
];

const AdminHome = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const { news } = useNews();
  const { user } = useAuth();

  // filter berdasarkan search dan kategori
  const filteredNews = dummyNews.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = category ? item.category === category : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <BarSampingLayout>
      <div className="flex-1 p-6  bg-gray-50 min-h-screen">
        <h1 className="text-2xl font-bold mb-6">
          Selamat Datang, {user && user.name ? user.name : "Admin"}{" "}
        </h1>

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
            <option value="Bussiness">Bussiness</option>
          </select>
        </div>

        {/* Daftar Berita */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h2 className="text-sm font-semibold text-gray-800 mb-2">
                  {item.title}
                </h2>
                <p className="text-xs text-gray-500 mb-2">
                  {item.author.name} | {item.created_at}
                </p>
                <span
                  className={`text-xs font-semibold ${
                    item.status === "Published"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BarSampingLayout>
  );
};

export default AdminHome;
